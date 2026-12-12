# Only Flakes

Open `index.html` in a browser, or run this command from the repository root and open <http://localhost:8000/>:

```sh
python3 -m http.server 8000 --directory app
```

The feed has seven snowmen and seven snowwomen, each with a public portrait and a members-only accessory reveal. Use **After Dark** to find Birch Vice and Madame Rime. Open a profile and choose **Subscribe (demo)** to see the second portrait.

![Only Flakes After Dark feed preview](after-dark-preview.webp)

- `index.html` contains the app shell and navigation.
- `app.css` handles the desktop and mobile layouts.
- `app.js` handles the feed, tipping, the Melt-o-Meter and subscriptions.
- `creators.js` contains the roster, demo weather and post copy.
- `portraits/` holds the ImageGen contact sheets. Public looks are on the top row and reveals are on the bottom.

Subscriptions and snowballs are saved in the browser. The demo serves all artwork as static files and simulates members-only access.
