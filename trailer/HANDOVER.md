# OnlyFlakes trailer: handover for shot generation

**Goal:** a 50-second "Top Creators This Winter" sizzle reel for OnlyFlakes. It's a parody of an influencer platform where every creator is a snowman or snowwoman, each with their own niche. It's cut to our song `video/assets/audio/song.m4a`, with lyric subtitles and a profile card per creator.

**Tone:** cheeky, glossy, funny. It looks like a perfume or fashion ad, but the models are made of snow. Costumes and innuendo only, nothing explicit.

**Status:** 3 of 9 shots are done. HeyGen's free plan ran out ("You have used up your free videos for this month"). **Your job is to generate the remaining 6 shots.** After that, one command builds the final video.

Current teaser built from the 3 done shots: `trailer/out/onlyflakes-teaser.mp4` (20 s).

## Shots

| # | File to deliver | Creator | Status | Length needed* |
|---|---|---|---|---|
| 01 | `shots/01-coco.mp4` | Coco, Geneva, perfume ad | ✅ done | 5.2 s |
| 02 | `shots/02-mistress-frost.mp4` | Mistress Frost, Oslo, leather and riding crop | ✅ done | 6.4 s |
| 03 | `shots/03-frosty-abs.mp4` | Frosty Abs, Zürich, gym bro bulking on snowball tips | ✅ done | 4.75 s |
| 04 | `shots/04-naked-nils.mp4` | Naked Nils, Tromsø, shy snowman with no accessories | ⬜ to do | 3.2 s |
| 05 | `shots/05-sheikh-slush.mp4` | Sheikh Slush, Dubai, sunbathing and melting | ⬜ to do | 2.75 s |
| 06 | `shots/06-asmr-annika.mp4` | ASMR Annika, Lapland, whispering and crunching snow | ⬜ to do | ~5 s (cut into the chorus montage) |
| 07 | `shots/07-bikini-bella.mp4` | Bikini Bella, Sydney, melts before reaching the water | ⬜ to do | 6.2 s |
| 08 | `shots/08-couple.mp4` | Snow & Tell, Montreal, couple melting together in a hot tub | ⬜ to do | 7.1 s |
| 09 | `shots/09-graveyard.mp4` | Graveyard: a row of puddles with their accessories, then snow starts again | ⬜ to do | 8.1 s |

*Generate at least 1 s longer than the length needed. The edit trims from about 0.5–1 s into each clip.

**The prompt for each shot is ready** in `shots/<name>.json` (the `prompt` field). Use it as is, or tweak it.

**Format:** 16:9, at least 768p (1080p is better), any frame rate (the script converts to 30 fps). The shots' own audio is dropped and the song replaces it. **No text or logos in the shots**: the script adds the captions.

## How to generate

### Option A: HeyGen (same model as the 3 done shots, so they will match)
Needs a paid plan or API credits: https://app.heygen.com/settings?nav=API

```bash
heygen auth login                 # your own account
cd trailer/shots
heygen model videos create --idempotency-key onlyflakes-05-sheikh-slush-v3 -d 05-sheikh-slush.json
heygen model videos get <video_id>     # poll until "completed", then download data.video_url
curl -L -o 05-sheikh-slush.mp4 "<video_url>"
```

Things we learned:
- **At most 2 jobs at a time.** The rest fail with `generation_failed`. Submit one or two, wait, then submit the next.
- Any job that failed was never refused for content. Mistress Frost (corset, collar, riding crop) went through fine.
- Use a new `--idempotency-key` for every retry (`-v3`, `-v4` and so on).
- If a prompt is refused, describe a costume rather than an act. For example: "bare, no hat, no scarf, no buttons, blushing, covering with twig arms" instead of "naked".

### Option B: any other generator (Veo, Runway, Kling, Sora…)
Paste the same prompts, export 16:9 MP4s, and save them with the exact file names from the table into `trailer/shots/`. Keep the style "stylised 3D animated snow character, glossy commercial look" so the new shots match the 3 done ones.

## Build the final video

```bash
cd trailer
python3 -I build.py          # full 50 s trailer → out/onlyflakes-trailer.mp4
TEASER=1 python3 -I build.py # 20 s teaser from shots 01–03 → out/onlyflakes-teaser.mp4
```

You need `ffmpeg` and Python with Pillow (`pip install pillow`). The caption font is macOS Avenir Next, so on another OS change `FONT` at the top of `build.py`.

### Where things live in `build.py`
- `TIMELINE` sets the order, in-point and length of each shot. The chorus montage, with a cut every 0.8 s, re-uses shots 01–06. If a new clip's best moment is somewhere else, change its in-point (the 2nd number).
- `LYRICS` holds the subtitles. They're timed from the lyric track embedded in the song; don't change them.
- `CREATORS` holds the profile cards: name, city, temperature, niche and time on screen.
- The "Melted. Gone but not forgotten." line runs over the graveyard shot (42–46 s). The OnlyFlakes end card runs 46.4–50 s.

### Song map (150 BPM, 1 beat = 0.4 s)
| Time | Lyric | Shot |
|---|---|---|
| 0–5.2 | intro | 01 Coco |
| 5.2–11.6 | "Carrot's not for my nose tonight" | 02 Mistress Frost |
| 11.6–16.35 | "Grab my snowballs, tip me right" | 03 Frosty Abs |
| 16.35–19.55 | "Come in from the cold, baby, I'm already wet" | 04 Naked Nils |
| 19.55–22.3 | "Melting from the bottom…" | 05 Sheikh Slush |
| 22.3–28.6 | "Only Flakes, baby, oh so cold" | Chorus montage (06 ASMR Annika and the others) |
| 28.6–34.8 | "Lick the frost off, nice and slow" | 07 Bikini Bella |
| 34.8–41.9 | "Only Flakes… make it snow" | 08 Couple |
| 41.9–50 | outro | 09 Graveyard, then the end card |

## Checklist
- [ ] 6 clips in `trailer/shots/`, named exactly as in the table
- [ ] `python3 -I build.py` runs without errors
- [ ] Watch `out/onlyflakes-trailer.mp4`: cuts land on the lyric changes, and no shot freezes (a frozen frame means the clip is too short; regenerate it longer or move its in-point)
- [ ] Commit the new clips and the final MP4 to `main`

## Related
- `video/`: the animated HyperFrames version of the music video (Coco in a phone "story reel"). It's a separate, finished project.
- `video/STORYLINES.md`: the storylines we considered.
