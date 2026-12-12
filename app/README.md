# Only Flakes

Open `index.html` in a browser, or run this command from the repository root and open <http://localhost:8000/>:

```sh
python3 -m http.server 8000 --directory app
```

The app opens on **Feed**. **Creators**, the fourth tab, shows all seven snowmen and seven snowwomen in one gallery. In Feed, use **After Dark** to find Birch Vice and Madame Rime. Open a profile and choose **Subscribe (demo)** to see the accessory reveal and, for snowwomen, four chalet photos. Coco Flurry is melted and her photo set is available in the public archive.

[See all 14 creators](all-creators-preview.webp) · [Preview the After Dark feed](after-dark-preview.webp) · [Preview a snow globe profile](snow-globe-preview.webp) · [Preview Coco’s archive](coco-archive-preview.webp)

Each creator profile has a snow globe. **Shake globe** is free. Tipping shakes the globe and adds snow to the creator’s Melt-o-Meter. The motion respects the device’s reduced-motion setting.

- `index.html` contains the app shell and navigation.
- `app.css` handles the desktop and mobile layouts.
- `app.js` handles the feed, tipping, the Melt-o-Meter and subscriptions.
- `creators.js` contains the roster, demo weather and post copy.
- `portraits/` holds the ImageGen contact sheets. The original contact sheets put public looks on the top row and reveals on the bottom. The sheets in `portraits/albums/` each contain four chalet photos.

Subscriptions and snowballs are saved in the browser. The demo serves all artwork as static files and simulates members-only access.
