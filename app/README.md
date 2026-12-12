# Only Flakes app skeleton

Open `index.html` in a browser, or run this command from the repository root and open http://localhost:8000/:

```sh
python3 -m http.server 8000 --directory app
```

The demo includes a feed, creator profiles, members-only posts, snowball tipping, the Melt-o-Meter and a leaderboard. Subscriptions and the snowball balance are saved in your browser.

- `index.html` contains the app shell and navigation.
- `app.css` handles the desktop and mobile layouts.
- `app.js` contains the demo creator data, screen rendering and interactions.
- `creators.png` is the current creator art sheet.

The skeleton uses sample weather and posts. The weather readings, creator art and post text are the integration points for the rest of the team.
