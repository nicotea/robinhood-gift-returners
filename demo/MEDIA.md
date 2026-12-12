# Creator media

## Who edits what

| File | Role | Responsibility |
| --- | --- | --- |
| draw.js | Art | SVG snowpeople, landscape and melt poses |
| anim.js, assets/ | Art | Snowfall, tip effects and media files |
| weather.js, melt.js, store.js | Brains | City temperatures, overrides, survival time, tips and saved wallets |
| data/creators.json, copy.js | Copy | Personas, posts, per-mood backup quotes and the generatePost hook |
| app.js, styles.css, index.html | Deck | Feed, profiles, post display, unlocks, leaderboard and layout |

Team rule: main must always run; small PRs; merge often.

## Creator and post data

Serve this folder over HTTP and open index.html. The page reads data/creators.json on each load. An embedded starter roster keeps the feed available if the catalog request fails.

Each creator has an id, name, handle, city, lat, lon, temp (estimated °C), kind, hat, scarf, buttons, persona, bio, sky and ridge colors, and moods containing flirty, desperate and melting text. The posts array appears in order on the creator card and profile.

Drop a clip in assets/video/ and append an entry to the creator’s posts array:

```json
{"type":"video","src":"assets/video/lakeshore.mp4","poster":"assets/img/lakeshore.jpg","text":"Snowfall on the lakeshore"}
```

Drop an animation JSON in assets/anim/ and append its entry:

```json
{"type":"animation","src":"assets/anim/snowball.json","text":"A bouncing snowball"}
```

| Field | Meaning |
| --- | --- |
| type | text, image, video or animation |
| text | Caption and animation fallback |
| src | Path relative to index.html for media posts |
| poster | Optional video still |
| alt | Optional image description, defaults to text |
| subscribersOnly | Optional boolean, defaults to false |

An optional creator-level intro object accepts src, poster and text like a video post. It plays beneath the portrait on the profile. For a text post use type and text alone. A subscription reveals all of that creator’s subscriber posts. The blur is a visual demo effect on public static files.

Use silent, looping clips and self-contained animation JSON with embedded artwork. Reduced-motion mode displays still frames. Animation playback needs the pinned external player on the first visit. The starter videos, posters and snowball animation can all be replaced at their existing paths.
