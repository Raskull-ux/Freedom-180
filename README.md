# Freedom 180

A private sobriety app. Check in each day, watch your tree grow, keep a journal, and have help one tap away. Life and money tracking lives in a separate app, Guardian Trader Legacy; this one is only for staying sober.

Freedom 180 is a peer support and self-tracking tool. It is not medical care, therapy or a treatment program, and it does not give medical advice.

## What it does (v0.1)

- **Six-step setup:** welcome, what you are staying off of and since when, your reason (optional), where help lives, an optional PIN, then a summary. Nothing is saved until the last step, Back keeps your answers, and a new phone can restore a backup from the first screen.
- **Your reason on Today:** the line you wrote for a hard day shows on the Today screen and again if you log a slip. Edit it in Settings.
- **No account, no cloud.** Everything is stored in the browser on your own phone. Nothing is uploaded.
- **Daily check-in in under a minute:** mood (1 to 5), cravings (0 to 10), how each thing you are staying off of went (stayed off, used less, used), body basics (sleep, food, water, movement), one win and an optional note.
- **A tree that grows when you show up.** Every check-in grows the tree through 10 stages, from Seed to Old growth at 365 days. How the last 7 days went shows in the leaves. A slip thins the leaves for a while. It never cuts the tree down.
- **Slips do not erase progress.** A slip resets the current run, but total sober days never go down. Logging a slip shows a calm note and a link to help lines, including Never Use Alone.
- **Private journal** with 30 peer-voice prompts, one per day, or free write.
- **Progress:** a plain-words weekly recap worked out on the phone, a 30-day mood and cravings chart, current run, longest run and total sober days.
- **Shop:** comfort items and supplements people often want while getting sober, with Amazon affiliate links and a "Look for" tip on every item. No medical claims, the Amazon Associates disclosure on the screen, and a line to talk to a doctor before taking supplements. See [docs/SHOP.md](docs/SHOP.md) to add product picks.
- **Help is always one tap away**, even before setup: 911, 988 (call, text, chat), the SAMHSA National Helpline and Never Use Alone.
- **Privacy screen:** optional 4 to 8 digit PIN that locks again after 2 minutes in the background.
- **Your data is hard to lose.** Backup and restore to a file you keep, a reminder on the Today screen when there is no backup from the last 7 days, journal drafts that save as you type, the journal as plain text and check-ins as a spreadsheet for use in other apps, and an offer to back up before delete-everything.
- **Accessible:** every control has a label, the current screen is announced to screen readers, and text meets WCAG AA contrast.
- **Works offline** and installs to the home screen (Progressive Web App).

## Run it

No build step and no dependencies.

```
npx serve .
```

Then open the address it prints. Any static web host works the same way. Opening `index.html` straight from disk will not work because browsers block ES modules on `file://`.

## Tests

```
npm test
```

Runs the data and stats tests with Node's built-in test runner (Node 20 or newer).

Optional end-to-end tests drive every screen and the PIN lock in a simulated browser:

```
npm install --no-save jsdom
npm run test:ui
```

## Project layout

```
index.html            App shell, strict Content Security Policy
css/styles.css        All styles
js/store.js           Data model, storage, stats, tree stages (pure, tested)
js/content.js         Journal prompts, help lines, disclaimer
js/shop.js            Shop categories, product picks, affiliate links
js/tree.js            Tree drawing (SVG)
js/app.js             Screens and navigation
sw.js                 Offline cache
manifest.webmanifest  Home screen install
docs/                 Privacy, sources for help lines, roadmap
tests/                Node tests
```

## Docs

- [Privacy](docs/PRIVACY.md)
- [Adding shop products](docs/SHOP.md)
- [Sources for help lines](docs/SOURCES.md)
- [Roadmap](docs/ROADMAP.md)
