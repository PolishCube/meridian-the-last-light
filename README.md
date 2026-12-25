# Meridian · The Last Light

[Play the game](https://polishcube.github.io/meridian-the-last-light/)

The Meridian stops on the way home. Mike is trapped in the Lookout. When he taps twice on the glass, a light outside blinks twice in reply.

Explore nine rooms and solve six algebra puzzles. Follow the gold marker or tap **Look** to see what’s in the room. Choose **Deck map** to visit another room. If you get stuck, try **Ask Pip** for a hint or **Show me the steps** for a picture of the puzzle.

After the rescue, tap **See how you used algebra**. Captain Vega explains how you opened Mike’s door and shared the batteries equally. Choose **Read flight record** to see the ending and the explanation again.

## Play on iPhone or iPad

1. Open the game in Safari. Use Share and choose **Add to Home Screen**.
2. Enable **Open as Web App** if shown and tap **Add**.
3. Open Meridian from the Home Screen while connected so it can store its files for offline play.

Your browser or app saves your progress on this device. Use **Settings** to watch the opening again, pause motion or hide object names.

Sound starts after your first tap or key press. Use the speaker button in the opening or **Settings** during play to mute or unmute the ship hum and effects. The game remembers your choice and pauses sound when you switch apps.

To check your speakers, open **Settings**, tap **Unmute sound** if needed, then **Test sound**. Listen for a chime. If you hear nothing, check the volume and whether sound is going to headphones or another device.

To start over, open **Deck map** or **Settings**, tap **Reset progress**, then **Reset and restart**. This clears only The Last Light's progress here. Your settings and other saves stay the same.

To get the latest version, open **Settings** and choose **Check for updates**. You can also open [Update The Last Light](https://polishcube.github.io/meridian-the-last-light/update.html) in the browser where you play. You’ll keep your progress.

## Run locally

Serve this directory over HTTP, for example with `python -m http.server 8000`, then visit `http://localhost:8000/`. The site needs no build step or third-party runtime. Offline support needs HTTPS or localhost.

The game data and art come from the original Meridian Windows game. `mission.js` handles progress and equations, `film.js` runs the opening, `audio.js` plays the ship sounds and `game.js` handles the controls. `sw.js` caches the app and the files listed in `art.js`. When releasing updates, increment `release` in `sw.js` and match the `?v=` values in `index.html`, `game.js` and `mission.js` to that number.

For GitHub Pages, publish the root of the `main` branch. All paths are relative to the project site.
