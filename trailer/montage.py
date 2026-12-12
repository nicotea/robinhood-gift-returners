"""Cut every OnlyFlakes video into one 40 s montage on the song's beat (150 BPM, 0.4 s).

Sources: the nine trailer shots plus the two app clips. The trailer and teaser are
left out because they are edits of the same shots.

    python3 trailer/montage.py   ->  trailer/out/onlyflakes-montage-40s.mp4
"""
import os
import subprocess
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
SONG = os.path.join(ROOT, "video", "assets", "audio", "song.m4a")
FONT = "/System/Library/Fonts/Avenir Next.ttc"
OUT = os.path.join(HERE, "out", "onlyflakes-montage-40s.mp4")
LEN = 40.0


def shot(name):
    return os.path.join(HERE, "shots", f"{name}.mp4")


def clip(name):
    return os.path.join(ROOT, "app", "assets", "video", f"{name}.mp4")


# (source, in-point, length). Lengths are whole beats and add up to 40 s.
TIMELINE = [
    (shot("01-coco"), 0.4, 3.6),
    (shot("02-mistress-frost"), 0.0, 3.6),
    (shot("03-frosty-abs"), 0.6, 3.2),
    (clip("lakeshore"), 0.0, 1.6),
    (shot("04-naked-nils"), 0.8, 3.2),
    (shot("05-sheikh-slush"), 1.0, 3.2),
    (shot("06-asmr-annika"), 0.5, 3.2),
    # quick cuts, two beats each
    (shot("02-mistress-frost"), 3.0, 0.8),
    (shot("03-frosty-abs"), 3.4, 0.8),
    (shot("01-coco"), 4.0, 0.8),
    (shot("06-asmr-annika"), 4.0, 0.8),
    (shot("07-bikini-bella"), 0.5, 4.0),
    (shot("08-couple"), 0.6, 4.4),
    (clip("drips"), 0.0, 1.6),
    (shot("09-graveyard"), 0.0, 5.2),
]
assert abs(sum(length for _, _, length in TIMELINE) - LEN) < 1e-6

# Fill 1920x1080 whatever the source size, at a constant 30 fps.
FIT = "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30,setsar=1,format=yuv420p"


def run(cmd):
    subprocess.run(cmd, check=True)


with tempfile.TemporaryDirectory() as tmp:
    parts = []
    for index, (source, start, length) in enumerate(TIMELINE):
        part = os.path.join(tmp, f"{index:02d}.mp4")
        frames = round(length * 30)
        run(["ffmpeg", "-v", "error", "-y", "-ss", str(start), "-i", source, "-vf", FIT,
             "-frames:v", str(frames), "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18", part])
        parts.append(part)

    listing = os.path.join(tmp, "parts.txt")
    with open(listing, "w") as f:
        f.writelines(f"file '{part}'\n" for part in parts)
    picture = os.path.join(tmp, "picture.mp4")
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", listing, "-c", "copy", picture])

    # End title as a transparent PNG (this ffmpeg build has no drawtext).
    from PIL import Image, ImageDraw, ImageFilter, ImageFont
    card = Image.new("RGBA", (1920, 1080), (0, 0, 0, 0))
    lines = [("OnlyFlakes", ImageFont.truetype(FONT, 120, index=0), -40),
             ("Tip them before they melt", ImageFont.truetype(FONT, 48, index=0), 75)]
    shadow = Image.new("RGBA", card.size, (0, 0, 0, 0))
    for layer, colour, offset in ((shadow, (0, 0, 0, 170), 4), (card, (255, 255, 255, 255), 0)):
        draw = ImageDraw.Draw(layer)
        for text, font, dy in lines:
            draw.text((960 + offset, 540 + dy + offset), text, font=font, fill=colour, anchor="mm")
    card = Image.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(6)), card)
    title = os.path.join(tmp, "title.png")
    card.save(title)

    end = LEN - 2.8
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    run(["ffmpeg", "-v", "error", "-y", "-i", picture, "-i", SONG, "-loop", "1", "-t", str(LEN), "-i", title,
         "-filter_complex",
         f"[2:v]format=rgba,fade=t=in:st={end}:d=0.5:alpha=1[t];"
         f"[0:v][t]overlay=0:0,fade=t=out:st={LEN - 0.6}:d=0.6,format=yuv420p[v];"
         f"[1:a]atrim=0:{LEN},afade=t=out:st={LEN - 2}:d=2[a]",
         "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "medium", "-crf", "21",
         "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-t", str(LEN), OUT])

print(OUT)
