"""Cut the OnlyFlakes trailer shots into one 40 s montage on the song's beat (150 BPM, 0.4 s),
with the lyrics burned in as subtitles and an end title.

The trailer and teaser are left out because they are edits of the same shots. The hot-tub
couple and the two drawn app clips are left out on purpose.

    python3 trailer/montage.py
    ->  trailer/out/onlyflakes-montage-40s.mp4  (subtitles burned in)
    ->  trailer/out/onlyflakes-montage-40s.srt  (same subtitles as a sidecar)
"""
import os
import subprocess
import tempfile

from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
SONG = os.path.join(HERE, "..", "video", "assets", "audio", "song.m4a")
FONT = "/System/Library/Fonts/Avenir Next.ttc"  # index 0 = Bold
OUT = os.path.join(HERE, "out", "onlyflakes-montage-40s.mp4")
SRT = OUT.replace(".mp4", ".srt")
LEN = 40.0
W, H = 1920, 1080
INK = (20, 28, 48)
TITLE_AT = LEN - 2.8


def shot(name):
    return os.path.join(HERE, "shots", f"{name}.mp4")


# (source, in-point, length). Lengths are whole beats and add up to 40 s.
TIMELINE = [
    (shot("01-coco"), 0.4, 4.0),
    (shot("02-mistress-frost"), 0.0, 4.0),
    (shot("03-frosty-abs"), 0.6, 4.0),
    (shot("04-naked-nils"), 0.8, 4.0),
    (shot("05-sheikh-slush"), 1.0, 4.0),
    (shot("06-asmr-annika"), 0.5, 4.0),
    # quick cuts, two beats each
    (shot("02-mistress-frost"), 4.4, 0.8),
    (shot("03-frosty-abs"), 4.8, 0.8),
    (shot("01-coco"), 5.0, 0.8),
    (shot("06-asmr-annika"), 5.0, 0.8),
    (shot("07-bikini-bella"), 0.5, 5.6),
    (shot("09-graveyard"), 0.0, 7.2),
]
assert abs(sum(length for _, _, length in TIMELINE) - LEN) < 1e-6

# Song lyrics on the song's own clock (the montage starts the song at 0). Same as build.py.
LYRICS = [
    (5.225, 11.607, "Carrot's not for my nose tonight"),
    (11.607, 16.352, "Grab my snowballs, tip me right"),
    (16.352, 19.548, "Come in from the cold, baby, I'm already wet"),
    (19.548, 22.311, "Melting from the bottom and we haven't started yet"),
    (22.311, 28.635, "Only Flakes, baby, oh so cold"),
    (28.635, 34.774, "Lick the frost off, nice and slow"),
    (34.774, TITLE_AT, "Only Flakes… make it snow"),
]

# Fill 1920x1080 whatever the source size, at a constant 30 fps.
FIT = "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30,setsar=1,format=yuv420p"


def run(cmd):
    subprocess.run(cmd, check=True)


def font(size):
    return ImageFont.truetype(FONT, size, index=0)


def wrap(draw, text, face, width):
    lines, line = [], ""
    for word in text.split():
        trial = f"{line} {word}".strip()
        if draw.textlength(trial, font=face) <= width or not line:
            line = trial
        else:
            lines.append(line)
            line = word
    return lines + [line]


def subtitle_png(text, path):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    face = font(62)
    lines = wrap(draw, text, face, 1500)
    y = H - 110 - 76 * len(lines)
    for line in lines:
        draw.text((W / 2, y), line, font=face, fill="white", stroke_width=6, stroke_fill=INK, anchor="mt")
        y += 76
    img.save(path)


def title_png(path):
    card = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    lines = [("OnlyFlakes", font(120), -40), ("Tip them before they melt", font(48), 75)]
    for layer, colour, offset in ((shadow, (0, 0, 0, 170), 4), (card, (255, 255, 255, 255), 0)):
        draw = ImageDraw.Draw(layer)
        for text, face, dy in lines:
            draw.text((W / 2 + offset, H / 2 + dy + offset), text, font=face, fill=colour, anchor="mm")
    Image.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(6)), card).save(path)


def stamp(seconds):
    ms = round(seconds * 1000)
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


with tempfile.TemporaryDirectory() as tmp:
    # 1. cut each segment, no audio
    parts = []
    for index, (source, start, length) in enumerate(TIMELINE):
        part = os.path.join(tmp, f"{index:02d}.mp4")
        run(["ffmpeg", "-v", "error", "-y", "-ss", str(start), "-i", source, "-vf", FIT,
             "-frames:v", str(round(length * 30)), "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18", part])
        parts.append(part)
    listing = os.path.join(tmp, "parts.txt")
    with open(listing, "w") as f:
        f.writelines(f"file '{part}'\n" for part in parts)
    picture = os.path.join(tmp, "picture.mp4")
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", listing, "-c", "copy", picture])

    # 2. subtitle and title overlays (this ffmpeg build has no drawtext)
    overlays = []
    for index, (start, end, text) in enumerate(LYRICS):
        path = os.path.join(tmp, f"sub{index}.png")
        subtitle_png(text, path)
        overlays.append((path, f"enable='between(t,{start},{end})'"))
    title = os.path.join(tmp, "title.png")
    title_png(title)

    cmd = ["ffmpeg", "-v", "error", "-y", "-i", picture, "-i", SONG]
    for path, _ in overlays:
        cmd += ["-loop", "1", "-t", str(LEN), "-i", path]
    cmd += ["-loop", "1", "-t", str(LEN), "-i", title]
    chain, last = [], "0:v"
    for k, (_, enable) in enumerate(overlays):
        chain.append(f"[{last}][{k + 2}:v]overlay=0:0:{enable}[v{k}]")
        last = f"v{k}"
    t = len(overlays) + 2
    chain.append(f"[{t}:v]format=rgba,fade=t=in:st={TITLE_AT}:d=0.5:alpha=1[title]")
    chain.append(f"[{last}][title]overlay=0:0,fade=t=out:st={LEN - 0.6}:d=0.6,format=yuv420p[v]")
    chain.append(f"[1:a]atrim=0:{LEN},afade=t=out:st={LEN - 2}:d=2[a]")
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    run(cmd + ["-filter_complex", ";".join(chain), "-map", "[v]", "-map", "[a]",
               "-c:v", "libx264", "-preset", "medium", "-crf", "21", "-c:a", "aac", "-b:a", "192k",
               "-movflags", "+faststart", "-t", str(LEN), OUT])

with open(SRT, "w") as f:
    for index, (start, end, text) in enumerate(LYRICS, 1):
        f.write(f"{index}\n{stamp(start)} --> {stamp(end)}\n{text}\n\n")

print(OUT)
print(SRT)
