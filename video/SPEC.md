# OnlyFlakes — "Creator Story Reel" (storyline C)

GOAL:    The viewer laughs, remembers "OnlyFlakes: creators who melt with the real weather", and wants to open the app.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps
TIME:    50 s x 30 = 1500 frames. 150 BPM: beat 0.4 s (12 f), bar 1.6 s (48 f). Song "Only Flakes" (Suno) is the only sound.
         Song map: intro 0–5.2 · verse 5.2–22.3 · chorus 22.3–41.9 · outro 41.9–50.

LOOK:    Ground: flat ice tone #d7e9e6 at 0 s, warming to #f1d6c2 by 42 s (temperature is the colour). No gradients beyond a 2-stop floor.
         Ink #153b43 (the app's own ink) for every read word and the phone body. Accent: carrot #e9853f, only on the
         highlighted lyric word, the temperature once it passes 0°C, and the end card's "Flakes". Coco's scarf #a73f49 and
         beret #ae4452 stay on her.
         Display: Outfit 800, lyric lines 64 px, tracking -1%; temperature 180 px Outfit 800. UI: Inter 700/400, 22–28 px inside the phone.
         Medium: the OnlyFlakes app's own flat illustration (draw.js shapes: snow radial #fffefa→#b6cfd0, coal #293e44),
         scaled up and animated. Phone: ink body, 44 px screen radius, 16 px bezel, contact shadow 0 30 60 rgba(21,59,67,.25).
OBJECTS: Phone (bezel, notch, status bar with battery), Coco Corniche (snowwoman: three snow forms, flared skirt base, beret,
         coal eyes with lashes, carrot nose, berry lips, pinecone earrings, scarf), a mercury thermometer (glass tube, bulb,
         degree ticks −5…+5), snowballs (tips), chat bubbles, a puddle with carrot and beret.
MOTION:  Enter: back.out(1.6) 10–14 f. Move: power3.inOut 18 f. Exit: power2.in 8 f. Character: springy squash on beats
         (damping ~0.5), mouth from the song's vocal-band loudness per frame, blink every ~3.2 s (seeded).
         Cuts land on lyric lines; in the chorus a layout change every bar.
SHOTS:   0.0–5.2   LIVE selfie cam: Coco in Geneva, LIVE badge, viewers 0→1.2k, hearts; kiss on 3.6 s onset. Thermometer −3°C.
         5.2–11.6  "Carrot's not for my nose tonight": blurred subscriber post + lock → tap Subscribe → unblurs: carrot moved to her beret.
         11.6–16.35 "Grab my snowballs, tip me right": tip screen, three taps on the beat, snowballs fly out of the phone across the ground; mass bar fills.
         16.35–19.55 "Come in from the cold…": DM thread, fan "u ok? 🥺", Coco "it's 0°C in here 💦". Thermometer crosses 0°C, turns carrot.
         19.55–22.3 "Melting from the bottom…": back on cam, her skirt base sags, puddle grows, drip.
         22.3–28.6 CHORUS 1 "Only Flakes, baby, oh so cold": home stage cam, she sings harder; OnlyFlakes title card punches in on 22.3.
         28.6–34.8 "Lick the frost off, nice and slow": the screen frosts over; a slow wipe clears a path across her face.
         34.8–41.9 "Only Flakes… make it snow": her DMs shrink "subscribe" → "pls" → "…", battery 1%; on 41.14 hit fans' tips burst into snowfall over the whole frame.
         41.9–46.0 Outro: the phone screen fills with water; puddle, carrot, beret. "Melted. Gone but not forgotten."
         46.0–50.0 End card: OnlyFlakes typed in, tagline, holds 2.5 s.
         Lyrics run as subtitles on the right half the whole song (line-timed from the track's own lyric track).
BANNED:  dark void; glow/bloom/neon; purple-blue gradients; glass cards; cream paper + serif; everything centred; fade-and-slide-up for everything;
         titles drifting after they land; corner brackets/HUD as decoration; docked logo; three cards in a row.
QA:      2.0 (live cam reads), 8.5 (unlock mid-reveal), 13.5 (snowballs in flight), 18.0 (DM + thermometer at 0), 25.0 (chorus title),
         31.0 (frost wipe), 38.0 ("pls"), 41.5 (snowfall), 44.0 (puddle + "Melted"), 49.0 (end card).
