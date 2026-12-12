"""Assemble the OnlyFlakes trailer from HeyGen shots, cut to the song, with lyric and creator captions.

Run from the trailer/ folder:  python3 -I build.py
Needs ffmpeg and Pillow. Writes out/onlyflakes-trailer.mp4.
"""
import os
import subprocess
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1920, 1080, 30
HERE = os.path.dirname(os.path.abspath(__file__))
SHOTS = os.path.join(HERE, "shots")
TMP = os.path.join(HERE, "build")
OUT = os.path.join(HERE, "out")
SONG = os.path.join(HERE, "..", "video", "assets", "audio", "song.m4a")
FONT = "/System/Library/Fonts/Avenir Next.ttc"  # index 0 = Bold
NAME = "onlyflakes-teaser.mp4" if os.environ.get("TEASER") == "1" else "onlyflakes-trailer.mp4"
TEASER = os.environ.get("TEASER") == "1"  # only the shots generated so far, cut at 20 s
LEN = 20.0 if TEASER else 50.0
os.makedirs(TMP, exist_ok=True)
os.makedirs(OUT, exist_ok=True)

# (shot, source in-point, length) — cut on the song's lyric lines; 150 BPM, beat 0.4 s
TIMELINE = [
    ("01-coco", 0.4, 5.2),
    ("02-mistress-frost", 0.0, 6.4),
    ("03-frosty-abs", 0.6, 4.75),
    ("04-naked-nils", 0.8, 3.2),
    ("05-sheikh-slush", 1.0, 2.75),
    # chorus montage: a cut every two beats
    ("06-asmr-annika", 0.5, 0.8),
    ("02-mistress-frost", 3.0, 0.8),
    ("03-frosty-abs", 3.4, 0.8),
    ("06-asmr-annika", 2.0, 0.8),
    ("04-naked-nils", 2.6, 0.8),
    ("01-coco", 3.6, 0.8),
    ("05-sheikh-slush", 3.2, 0.8),
    ("06-asmr-annika", 4.0, 0.7),
    ("07-bikini-bella", 0.5, 6.2),
    ("08-couple", 0.6, 7.1),
    ("09-graveyard", 0.0, 8.1),
]

LYRICS = [
    (5.225, 11.607, "Carrot's not for my nose tonight"),
    (11.607, 16.352, "Grab my snowballs, tip me right"),
    (16.352, 19.548, "Come in from the cold, baby, I'm already wet"),
    (19.548, 22.311, "Melting from the bottom and we haven't started yet"),
    (22.311, 28.635, "Only Flakes, baby, oh so cold"),
    (28.635, 34.774, "Lick the frost off, nice and slow"),
    (34.774, 41.908, "Only Flakes… make it snow"),
]

# Creator profile badges: (start, end, name, line 2)
CREATORS = [
    (0.4, 5.0, "Coco", "Geneva  ·  −3°C  ·  perfume & mystery"),
    (5.4, 11.4, "Mistress Frost", "Oslo  ·  −8°C  ·  strict. very cold."),
    (11.8, 16.2, "Frosty Abs", "Zürich  ·  −2°C  ·  bulking on tips"),
    (16.5, 19.4, "Naked Nils", "Tromsø  ·  −1°C  ·  no accessories"),
    (19.7, 22.2, "Sheikh Slush", "Dubai  ·  +31°C  ·  melting fast"),
    (22.4, 28.5, "ASMR Annika", "Lapland  ·  −12°C  ·  whispers & crunch"),
    (28.8, 34.6, "Bikini Bella", "Sydney  ·  +27°C  ·  gone by lunch"),
    (34.9, 41.8, "Snow & Tell", "Montreal  ·  −4°C  ·  couples content"),
]

ICE, INK, CARROT = (215, 233, 230), (21, 59, 67), (233, 133, 63)


def font(size):
    return ImageFont.truetype(FONT, size, index=0)


def wrap(draw, text, f, max_w):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if draw.textlength(t, font=f) <= max_w:
            cur = t
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    return lines


def lyric_png(text, path):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    f = font(62)
    lines = wrap(d, text, f, 1500)
    lh = 76
    y = H - 110 - lh * len(lines)
    for ln in lines:
        tw = d.textlength(ln, font=f)
        x = (W - tw) / 2
        d.text((x, y), ln, font=f, fill="white", stroke_width=6, stroke_fill=INK)
        y += lh
    img.save(path)


def creator_png(name, sub, path):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    fn, fs = font(50), font(28)
    bw = int(max(d.textlength(name, font=fn), d.textlength(sub, font=fs))) + 150
    x, y = 96, 80
    d.rounded_rectangle((x, y, x + bw, y + 128), radius=26, fill=ICE + (235,))
    d.ellipse((x + 22, y + 30, x + 90, y + 98), fill="white", outline=CARROT, width=6)
    d.text((x + 108, y + 18), name, font=fn, fill=INK)
    d.text((x + 108, y + 80), sub, font=fs, fill=INK)
    # "Subscribe" pill
    pf = font(26)
    pw = d.textlength("Subscribe · 5 snowballs", font=pf)
    d.rounded_rectangle((x, y + 142, x + pw + 40, y + 190), radius=24, fill=CARROT)
    d.text((x + 20, y + 150), "Subscribe · 5 snowballs", font=pf, fill="white")
    img.save(path)


def endcard_png(path):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, W, H), fill=(21, 59, 67, 150))
    big = font(190)
    a, b = "Only", "Flakes"
    wa, wb = d.textlength(a, font=big), d.textlength(b, font=big)
    x = (W - wa - wb) / 2
    d.text((x, 340), a, font=big, fill="white")
    d.text((x + wa, 340), b, font=big, fill=CARROT)
    t = "Exclusive content from the coldest creators on the internet."
    f2 = font(40)
    d.text(((W - d.textlength(t, font=f2)) / 2, 600), t, font=f2, fill="white")
    t3 = "Subscribe before they melt."
    f3 = font(34)
    d.text(((W - d.textlength(t3, font=f3)) / 2, 670), t3, font=f3, fill=ICE)
    img.save(path)


def run(cmd):
    subprocess.run(cmd, check=True)


if TEASER:
    TIMELINE = TIMELINE[:3] + [("03-frosty-abs", 5.3, 0.0)]
    TIMELINE = [t for t in TIMELINE if t[2] > 0]
    TIMELINE.append(("02-mistress-frost", 4.0, LEN - sum(t[2] for t in TIMELINE)))  # under the end card
    LYRICS = [l for l in LYRICS if l[0] < 16.35]
    CREATORS = [c for c in CREATORS if c[0] < 16.35]

# 1. cut each segment to 1920x1080 @30, no audio
segs = []
for i, (shot, ss, dur) in enumerate(TIMELINE):
    src = os.path.join(SHOTS, shot + ".mp4")
    out = os.path.join(TMP, f"seg{i:02d}.mp4")
    run(["ffmpeg", "-v", "error", "-y", "-ss", str(ss), "-i", src, "-t", str(dur),
         "-vf", f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={FPS},setsar=1,"
                f"tpad=stop_mode=clone:stop_duration=2,trim=duration={dur}",
         "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-pix_fmt", "yuv420p", out])
    segs.append(out)

concat_list = os.path.join(TMP, "list.txt")
with open(concat_list, "w") as fh:
    fh.writelines(f"file '{s}'\n" for s in segs)
picture = os.path.join(TMP, "picture.mp4")
run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", concat_list, "-c", "copy", picture])

# 2. caption overlays
overlays = []
for i, (s, e, text) in enumerate(LYRICS):
    p = os.path.join(TMP, f"ly{i}.png")
    lyric_png(text, p)
    overlays.append((p, s, e))
for i, (s, e, name, sub) in enumerate(CREATORS):
    p = os.path.join(TMP, f"cr{i}.png")
    creator_png(name, sub, p)
    overlays.append((p, s, e))
p = os.path.join(TMP, "melted.png")
lyric_png("Melted. Gone but not forgotten.", p)
if not TEASER:
    overlays.append((p, 42.2, 46.2))
p = os.path.join(TMP, "endcard.png")
endcard_png(p)
overlays.append((p, 16.4, LEN) if TEASER else (p, 46.4, 50.0))

cmd = ["ffmpeg", "-v", "error", "-y", "-i", picture, "-i", SONG]
for p, _, _ in overlays:
    cmd += ["-loop", "1", "-t", str(LEN), "-i", p]
chain, last = [], "0:v"
for k, (p, s, e) in enumerate(overlays):
    lbl = f"v{k}"
    chain.append(f"[{last}][{k + 2}:v]overlay=0:0:enable='between(t,{s},{e})'[{lbl}]")
    last = lbl
chain.append(f"[{last}]fade=t=in:st=0:d=0.4,fade=t=out:st={LEN - 0.6}:d=0.6[vout]")
cmd += ["-filter_complex", ";".join(chain) + f";[1:a]afade=t=out:st={LEN - 1.5}:d=1.5[aout]",
        "-map", "[vout]", "-map", "[aout]", "-t", str(LEN), "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
        os.path.join(OUT, NAME)]
run(cmd)
print("wrote", os.path.join(OUT, NAME))
