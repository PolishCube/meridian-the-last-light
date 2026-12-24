# Meridian · The Last Light

[Play the game](https://polishcube.github.io/meridian-the-last-light/)

The Meridian stops on the way home. Mike is trapped in the Lookout. When he taps twice on the glass, a light outside blinks twice in reply.

Explore nine rooms, help Mike and Rae, and get six systems running with algebra. Follow the gold marker or tap **Look** for a list of everything in the room. The **Deck map** opens the places you can reach. **Ask Pip** gives hints and **Show me the steps** illustrates the equations.

After the rescue, tap **See how you used algebra**. Captain Vega shows how your clicks freed Mike and why sharing the battery cells equally powered the radio. Tap **Read flight record** to revisit the explanation.

## Play on iPhone

1. Open the game in Safari. Use Share and choose **Add to Home Screen**.
2. Enable **Open as Web App** if shown and tap **Add**.
3. Open Meridian from the Home Screen while connected so it can store its files for offline play.

Progress stays in the current browser or installed app on that device. There is no account or cloud save. Use **Settings** to replay the opening, pause motion or hide object names.

To start over, open **Deck map** or **Settings**, tap **Reset progress**, then **Reset and restart**. This clears only The Last Light's progress here. Your settings and other saves stay the same.

If the previous ending still appears, open [Update The Last Light](https://polishcube.github.io/meridian-the-last-light/update.html) online in the browser where you play. The game reopens with your progress intact. You can also use **Settings → Check for updates**.

## Run locally

Serve this directory over HTTP, for example with `python -m http.server 8000`, then visit `http://localhost:8000/`. The site needs no build step or third-party runtime. Offline support needs HTTPS or localhost.

The game data and art come from the original Meridian Windows game. `mission.js` handles progress and equations, `film.js` runs the opening, and `game.js` handles the interface. `sw.js` caches the app and the files listed in `art.js`. When releasing updates, increment `release` in `sw.js` and match the `?v=` values in `index.html`, `game.js` and `mission.js` to that number.

For GitHub Pages, publish the root of the `main` branch. All paths are relative to the project site.
