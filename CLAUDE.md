# Instructions for Claude

## Git
- **Always ask the owner before pushing anything to GitHub.** Make and test changes, commit locally if useful, then ask "Push to GitHub?" and wait for an explicit yes. No exceptions, including small fixes and this file.

## Project notes
- Plain HTML/CSS/JS web app (PWA) hosted on GitHub Pages: https://dan-e-l.github.io/candice.ch/
- Question IDs are array positions in `questions.js` (and `questions-en.js`, aligned by index). Only ever append new questions.
- After changing cached files, bump `CACHE` in `sw.js`. If the icons change, also bump the `?v=` query on the icon links (index.html, manifest, sw.js).
- Videos: add entries to `videos.js` as `[link, deTitle, enTitle, badge]`.

## Structure (4 tabs)
- **Start**: "continue" card (next lesson / review mistakes / cards / mock exam) and "Dein Stand" (progress rows). No topic list here.
- **Lernen**: the 5 exam topics as rows, plus "Mehr" (Weg zum Pass, Eselsbrücken, Notruf). A topic opens a topic page: lesson, the related short reads, and "Karten lernen" / "Fragen üben".
  - Which short reads belong to which topic: `TOPIC_PAGES` in `app.js`; their titles/subtitles: `PAGES`. The page content is in `index.html` (`<article class="pg" id="p-…">`).
- **Üben**: one mode list – Karteikarten, Fragen üben, Blitz, Probeprüfung (+ Meine Fehler). Flashcards are a sub-view (`v-cards`) of this tab.
- **Suchen**: starts empty; toggle "Fragen | Begriffe" (glossary).
- Lessons run full screen (tab bar hidden, one bottom bar).

## Design rules
- Palette: blue & white. Zurich blue `#248bcc`, darker `#1a6fa6` for text and buttons, background `#f6f9fc`, ink `#0f2233`. Swiss cross red `#da291c` is used only for the logo/icons. Colours are CSS tokens in `:root` (with a dark mode).
- Keep screens calm and light on text. Use list rows (`.rows` / `.rw`) for navigation, not big tile grids.
- No decorative pills/chips. Facts go in plain lists: comma lists (`.ilist`), ranked lists (`.rk`), key–value rows (`.kv`), bullets (`.bl`). Category labels are small grey text (`.tag`). Pill shapes only for things you can tap.
- English (`<span class="en">`, toggled in settings) only on content: questions, answers, lesson text, glossary, facts. Not on headings, buttons, labels or messages.
