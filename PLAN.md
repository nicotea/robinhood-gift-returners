# OnlyFlakes: instructions for the development team

_Last updated: 2026-12-12 11:05 WEST_

Based on the two journeys in [JOURNEYS.md](JOURNEYS.md) and the design in [app/](app/). Git workflow, content rules and timeline are in [CONTRIBUTING.md](CONTRIBUTING.md).

## The approach

**Build in `app/`, the app we ship.** `demo/` is an earlier prototype: copy what you need from it, and start no new work there.

## What `app/` still needs

| Topic | `app/` today | Change to | Take from `demo/` |
|---|---|---|---|
| Code layout | Everything in `app.js` | One file per role (do this first) | Its file split |
| Creator data | Inside `app.js` | `app/data/creators.json` | Mood quotes in `data/creators.json` |
| Weather | Sample values | Live, from Open-Meteo | `weather.js` |
| Melting | Mass changes only with tips | Falls with temperature | `melt.js` |
| Temperature override | None | A demo control | Controls in `index.html` and `app.js` |
| Video and animation | None | Optional, after the journeys work | `app.js`, `anim.js`, `assets/` |

Keep the design's screens, 30 starting snowballs, +5% per snowball and the leaderboard by most snow remaining.

## Creators

| Creator | Kind | City | Starting mass | Art |
|---|---|---|---|---|
| Frostina | Snowwoman | Geneva | 42% | `app/creators.png`, left |
| Big Drift | Snowman | Oslo | 84% | `app/creators.png`, middle |
| Slush Daddy | Snowman | Zürich | 69% | `app/creators.png`, right |
| Coco Flurry | Snowwoman | Dubai | 0%, melted | Puddle with a carrot |

Their captions and members-only text are in `app/app.js`.

## Rules

- **Weather label:** Frozen below 0°C, Thawing at 0°C and above, Melted at 0% mass.
- **Post mood:** flirty below -1°C, desperate from -1 to 1°C, melting above 1°C.
- **Melting:** above 0°C a creator loses `temperature × 0.055` percent per second.
- **Tip:** costs 1 snowball, adds 5% mass, up to 100%. A melted creator can't be tipped.
- **Subscribe:** free in this demo. It unlocks that creator's members-only post and adds them to My passes.

## Visitor journey

| Step | Screen | Done when |
|---|---|---|
| Opens the feed | Feed | 4 creators show with temperature, label and mass |
| Picks a creator | Feed, profile | All, Snowmen and Snowwomen filters work and a profile opens |
| Sees a locked post | Profile | The members-only text is hidden |
| Subscribes | Profile, My passes | The text shows and the creator appears in My passes |
| Watches them melt | Sidebar, profile | Mass goes down while the temperature is above 0°C |
| Tips | Feed, profile | Balance drops by 1 and mass rises by 5% |
| Sees the outcome | Profile | At 0% the puddle shows: "Melted. Gone but not forgotten." |
| Comes back | Any | Balance, passes and mass survive a reload |

## Creator journey

Creators are ready-made characters. The app runs their life cycle.

| Stage | Done when |
|---|---|
| Born | The creator loads from `app/data/creators.json` with a starting mass |
| Debuts | Appears in the feed, profile and leaderboard |
| Thriving, nervous, melting | The post text follows the mood |
| Saved for now | A tip raises mass immediately |
| Melted | Puddle art, no tip or subscribe buttons, still listed |

"Creator mode" (people adding their own snowperson) is out of scope.

## Tasks by role

**Deck goes first:** split `app/app.js` into the files below, merge it, then everyone else starts. List the files in `app/README.md`. The split is a suggestion.

| Role | Suggested files in `app/` | Tasks |
|---|---|---|
| **Deck** | `app.js`, `index.html` | Split the code, keep the four screens working, add the override control, deploy |
| **Brains** | `weather.js`, `melt.js`, `store.js` | Live weather, melting, saved mass and passes |
| **Copy** | `data/creators.json` | Move the 4 creators there, add a quote for each mood |
| **Art** | `assets/`, `app.css` | Add the puddle art, melt effects and styles |

## Backend

The demo works without a backend, so don't let this block it. Build it once the screens work.

**Setup:** Vercel functions plus a hosted key-value store such as Redis. Functions don't keep data in memory between requests.

**Data**

```js
creator = { id, name, handle, kind, city, lat, lon,
            mass, updatedAt, temp, tempAt,
            caption, moods: { flirty, desperate, melting },
            locked: { title, text } }
visitor = { id, balance: 30, passes: [] }
```

**Endpoints**

| Request | For | Does |
|---|---|---|
| `GET /api/me` | Visitor | Returns balance and passes, creating the visitor if new |
| `GET /api/creators` | Visitor | Lists creators with temperature, mood and mass |
| `GET /api/creators/:id` | Visitor | Returns one profile, with locked text only for subscribers |
| `POST /api/creators/:id/subscribe` | Visitor | Adds the pass |
| `POST /api/creators/:id/tip` | Both | Takes 1 snowball and adds 5% mass |
| `GET /api/leaderboard` | Both | Creators sorted by mass |
| `POST /api/demo/temperature` | Presenter | Sets or clears a temperature override |

**Rules for the server**

- Seed creators from `app/data/creators.json`.
- Don't run a timer. On each read or tip, work out mass from `updatedAt` and the temperature, then save it.
- Cache each city's Open-Meteo reading for 10 minutes. Fall back to the last value if the call fails.
- Check and take the balance in one atomic step, so two quick taps can't spend the same snowball.
- Identify visitors with a random ID kept in the browser. This is enough for a demo, not for real accounts or payments.
- Protect the override endpoint with a secret kept in Vercel settings, never in the code.

## Before the demo

1. Turn the temperature up on Big Drift and watch the mass fall.
2. Tip to save them.
3. Subscribe to Frostina and open My passes.
4. Show Coco Flurry's puddle.
5. Reload and check that everything is still there.
