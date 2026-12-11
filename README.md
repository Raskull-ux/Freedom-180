# Freedom 180

Recovery and fitness app that doubles as a coach. Next level recovery for people who want privacy, or who will be on their own for most of the process.

Freedom 180 is a peer support and self-tracking tool. It is not medical care, therapy or a treatment program, and it does not give medical advice.

## What it does today (v0.1)

- **No account, no cloud.** Everything is stored in the browser on your own phone. Nothing is uploaded.
- **Daily check-in in under a minute:** mood (1 to 5), cravings (0 to 10), how each goal went (on plan, cut back, slipped), body basics (sleep, food, water, movement), one win and an optional note.
- **Stop, cut back or build.** Each goal can be quitting something, using less on your own terms, or building a habit like sleep or exercise. All three count.
- **A tree that grows when you show up.** Every check-in grows the tree through 10 stages, from Seed to Old growth at 365 days. How the last 7 days went shows in the leaves. A slip thins the leaves for a while. It never cuts the tree down.
- **Harm reduction built in.** A slip resets the current run, but total days on plan never go down. Logging a slip shows a calm note and a link to help lines, including Never Use Alone.
- **Goals in small steps.** Set a goal, add steps small enough to do today, and the Today screen shows the next one.
- **Private journal** with 30 peer-voice prompts, one per day, or free write.
- **Progress:** a plain-words weekly recap worked out on the phone, a 30-day mood and cravings chart, current run, longest run and total days per goal.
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
js/tree.js            Tree drawing (SVG)
js/app.js             Screens and navigation
sw.js                 Offline cache
manifest.webmanifest  Home screen install
docs/                 Privacy, sources for help lines, roadmap
tests/                Node tests
```

## Docs

- [Privacy](docs/PRIVACY.md)
- [Sources for help lines](docs/SOURCES.md)
- [Roadmap](docs/ROADMAP.md)
