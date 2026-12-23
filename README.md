# First words

A sticker album of a toddler's first words. Type a word, tap Add, and it becomes a sticker.

- **Words**: every word collected so far, newest first. Tap a sticker to fix it or add how the child says it.
- **Fun stats**: new words lately, a guess-the-word game, favourite letters, two-word mixes to try, and the count next to a typical child's.

It won't add the same word twice, and every change can be undone.

A 4-digit PIN is needed once per visit to add, change or remove a word. With a Google Sheet, the sheet checks it. Otherwise the page does, which stops stray taps and casual edits only.

## Where the words live

The page picks the first of these that is set up:

1. **A Google Sheet**, shared by everyone who opens the page. `google-sheet/Code.gs` runs inside the sheet, serves the words, and checks the PIN on every change. Put its web app address in `config.json`: `{"sheet": "https://script.google.com/macros/s/.../exec"}`.
2. **`words.json`**, a starting album. Changes stay in each person's browser.

As a Claude artifact it uses the artifact's own database instead.

There is no build step. Serve the folder with any web server. "Typical" is the median from Wordbank's US English parent checklists, which start at 16 months.
