# OnlyFlakes: one-hour build plan

A cut-down version of the plan in [README.md](README.md). The thresholds and numbers below are suggestions.

## Must have

1. **Feed:** 6 creators as cards with All, Snowmen and Snowwomen tabs.
2. **Drawing:** one SVG snowperson built from parameters, with a melt level.
3. **Weather:** live temperature per city sets the mood and melting.
4. **Posts:** 3 pre-written posts per mood, with no AI yet.
5. **Tip:** spend snowballs to add mass.
6. **Subscribe:** unblurs the "spicy" post and accessory change.
7. **Melted state:** puddle, carrot and "Gone but not forgotten."

**Only if time is left, in this order:** AI-written posts, leaderboard, profile pages.

**Cut:** collab posts, DMs, photo upload and snowball fights.

## Shared definitions (agree first)

```js
creator = { id, name, kind: "man" | "woman", city, lat, lon, persona,
            look: { hat, scarfColor, buttons }, mass: 100 }   // 0 = melted
post    = { creatorId, mood: "flirty" | "desperate" | "melted", text, premium }
state   = { snowballs: 50, subscriptions: [] }                // localStorage
```

## Rules

- **Mood:** below -1°C is flirty, -1 to 2°C is desperate, above 2°C is melting.
- **Melting:** above 2°C, mass drops a few points every second, so it shows in a demo.
- **Tipping:** 10 snowballs add 15 mass.
- **Weather:** `https://api.open-meteo.com/v1/forecast?latitude=46.2&longitude=6.14&current=temperature_2m`

## The hour

| Minutes | Do |
|---|---|
| 0–5 | Agree on the definitions above and set up the project |
| 5–30 | Art: drawing. Brains: weather, melt, tipping. Copy: posts. Deck: feed and paywall |
| 30–40 | First merge and deploy to Vercel |
| 40–50 | Fix problems, then add one extra |
| 50–60 | Freeze the code and rehearse, opening Dubai or Sydney first |
