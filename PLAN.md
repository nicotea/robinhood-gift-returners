# OnlyFlakes: instructions for the development team

_Last updated: 2026-12-12, after reviewing the code at commit c793ce9_

Based on the two journeys in [JOURNEYS.md](JOURNEYS.md) and the app in [app/](app/). Git workflow, content rules and timeline are in [CONTRIBUTING.md](CONTRIBUTING.md). File ownership is in [app/README.md](app/README.md).

## Where we are

Already in `app/`:

- Feed with All, Snowmen and Snowwomen filters, profiles, My passes and leaderboard
- 14 creators in `creators.js`, with portrait sheets, reveals, chalet photo posts and a puddle for Coco Flurry
- Live temperatures from Open-Meteo, with built-in estimates as backup
- Free subscription that unlocks a blurred members-only post
- Tipping: 30 snowballs, 1 per tip, +5% snow
- Balance, passes, tips and likes saved in the browser
- Video and animation posts
- A button that previews +35°C for 10 seconds
- Vercel configuration

## What to do next, in order

These come from reading the code, not from testing it in a browser.

| # | Task | Why | Role and files |
|---|---|---|---|
| 1 | Make creators melt over time, and save their mass | Mass changes only with tips. `advanceMelt` is used just for the 10-second preview | Brains: `app.js`, `melt.js` |
| 2 | Show the puddle when a creator reaches 0% while the app is open | Only Coco, who starts at 0%, can look melted | Brains: `app.js` |
| 3 | Change the post text with the temperature | Captions are fixed, so Frostina's "one degree above freezing" can contradict the live reading | Copy: `creators.js`. Brains: `app.js` |
| 4 | Say "Freezing in" only below 0°C | Profiles say it even when the city is warm | Brains: `app.js` |
| 5 | Refresh the ring and meter colors when live weather arrives | Only the temperature chips and sidebar refresh | Brains: `app.js` |
| 6 | Deploy and rehearse | The demo runs from Vercel | Deck |

Tasks 1 and 2 matter most: without them the "watch them melt" and "see them saved or melted" steps don't work.

## Rules

- **Weather label:** Frozen below 0°C, Thawing at 0°C and above, Melted at 0% mass.
- **Melting:** above 0°C a creator loses `temperature × 0.055` percent per second. This is already in `melt.js`.
- **Tip:** costs 1 snowball, adds 5% mass, up to 100%. A melted creator can't be tipped.
- **Subscribe:** free. It unlocks the members-only post and adds the creator to My passes.

## Visitor journey

| Step | Done when | Status |
|---|---|---|
| Opens the feed | 14 creators show with temperature, label and mass | Built |
| Picks a creator | Filters work and a profile opens | Built |
| Sees a blurred post | The members-only text is hidden | Built |
| Subscribes | The post shows and the creator appears in My passes | Built |
| Watches them melt | Mass goes down while the city is above 0°C | Preview only (task 1) |
| Tips | Balance drops by 1 and mass rises by 5% | Built |
| Sees the outcome | At 0% the puddle shows | Coco only (task 2) |
| Comes back | Balance, passes and mass survive a reload | Built for tips, melting needs task 1 |

## Creator journey

Creators are ready-made characters. The app runs their life cycle.

| Stage | Done when | Status |
|---|---|---|
| Born | Loads from `creators.js` with a starting mass | Built |
| Debuts | Appears in the feed, profile and leaderboard | Built |
| Frozen or thawing | Label and post text follow the temperature | Label only (task 3) |
| Saved for now | A tip raises mass immediately | Built |
| Melted | Puddle art, no tip or subscribe buttons, still listed | Coco only (task 2) |

"Creator mode" (people adding their own snowperson) is out of scope.

## Backend

There is no backend yet, and the demo doesn't need one. Build it only after the tasks above.

**Setup:** Vercel functions plus a hosted key-value store such as Redis. Functions don't keep data in memory between requests.

**Data**

```js
creator = { id, name, handle, kind, city, lat, lon,
            mass, updatedAt, temp, tempAt,
            caption, locked, reveal }
visitor = { id, balance: 30, passes: [], likes: [] }
```

**Endpoints**

| Request | For | Does |
|---|---|---|
| `GET /api/me` | Visitor | Returns balance, passes and likes, creating the visitor if new |
| `GET /api/creators` | Visitor | Lists creators with temperature and mass, without members-only text |
| `GET /api/creators/:id` | Visitor | Returns one profile, with members-only text only for subscribers |
| `POST /api/creators/:id/subscribe` | Visitor | Adds the pass |
| `POST /api/creators/:id/like` | Visitor | Toggles the like |
| `POST /api/creators/:id/tip` | Both | Takes 1 snowball and adds 5% mass |
| `GET /api/leaderboard` | Both | Creators sorted by mass |

**Rules for the server**

- Seed creators from `app/creators.js`, and remove the members-only text from the files the browser downloads.
- Don't run a timer. On each read or tip, work out mass from `updatedAt` and the temperature, then save it.
- Cache each city's Open-Meteo reading for 10 minutes. Use the last value if the call fails.
- Check and take the balance in one atomic step, so two quick taps can't spend the same snowball.
- Identify visitors with a random ID kept in the browser. This is enough for a demo, not for real accounts or payments.

## Before the demo

The walkthrough is in [app/README.md](app/README.md). Also show Coco Flurry's puddle, and reload to prove that tips and passes are saved.
