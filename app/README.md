# OnlyFlakes

From the repository root run `python3 -m http.server 4192 --bind 127.0.0.1` and open [the feed](http://127.0.0.1:4192/app/). Tips, balance and passes persist in the same browser. City estimates appear immediately and update when Open-Meteo responds.

Design context (audience, tone, palette, fonts) lives in [`../.impeccable.md`](../.impeccable.md).

## Team files

| Role | Edit |
| --- | --- |
| Art | `portraits/`, `assets/`, `app.css` and `anim.js` for portraits, clips, layout and effects. |
| Brains | `app.js` for routes and saved state, `weather.js` for readings, `melt.js` for melt calculations and `media.js` for playback. |
| Copy | `creators.js` for names, captions, members-only reveals and media entries. |
| Deck | Keep the presentation walkthrough below current as screens and assets change. |

## Creators and portraits

Fourteen creators: seven snowmen and seven snowwomen. **Creators** in the navigation shows them all. On Home, the **After Dark** filter finds Birch Vice and Madame Rime. Subscribing unlocks each creator’s accessory reveal and four chalet photos posted one by one. Coco Flurry has melted, so her photos are public.

Each profile has a snow globe. **Shake globe** is free, and tipping shakes it too. The motion respects reduced-motion settings.

Portraits live in `portraits/`. Each sheet puts public looks on the top row and reveals on the bottom. A creator’s `sheet` and `column` in `creators.js` choose the tile. The sheets in `portraits/albums/` each hold four photos in a 2×2 grid.

[See all 14 creators](all-creators-preview.webp) · [Preview the After Dark feed](after-dark-preview.webp) · [Preview a snow globe profile](snow-globe-preview.webp) · [Preview Coco’s archive](coco-archive-preview.webp) · [See Big Drift’s chalet set](portraits/albums/drift.webp)

## Add a media post

Drop a looping MP4 in `app/assets/video/` or a self-contained animation JSON in `app/assets/anim/`. Add one object to `mediaPosts` in `app/creators.js`. Use an existing creator ID. The post appears in the feed and on their profile.

```js
{ creator: 'drift', type: 'video', src: 'assets/video/drips.mp4', poster: 'assets/img/drips.jpg', text: 'The first drip of spring.' }
```

For an animation use `type: 'animation'` and a path such as `assets/anim/snowball.json`. The poster is optional. Playback follows visibility and reduced-motion preferences. Captions remain available if a file or the animation player fails.

## Presentation walkthrough

Open Big Drift’s profile, tip a snowball and unlock his members-only post. Open My passes to find him again. On the leaderboard, use the +35°C control to preview the snow remaining after ten seconds of heat. End the preview to restore city temperatures.

## Deploy on Vercel

Import the repository, select the **Other** framework preset, leave the build command empty and deploy. The root configuration publishes `app/` as the site root. Relative asset paths work at both `/` in production and `/app/` on the local server. Alternatively, set the project Root Directory to `app` and publish that directory directly with no build command.
