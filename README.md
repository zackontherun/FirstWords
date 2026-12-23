# First words

A sticker album of a toddler's first words. Type a word, tap Add, and it becomes a sticker.

- **Words**: every word collected so far, newest first. Tap a sticker to fix it or add how the child says it.
- **Fun stats**: new words lately, a guess-the-word game, favourite letters, two-word mixes to try, and the count next to a typical child's.

It won't add the same word twice, and every change can be undone.

A 4-digit PIN is needed once per visit to add, change or remove a word. It is checked in the page and stored as a salted hash, so it stops stray taps and casual edits, not someone determined who can already write to the album.

## Where the words live

No one's name, birth date or words are in this repository. The app asks for a name and birth date the first time it opens.

- **As a Claude artifact**, the album is shared: everyone invited as an Editor can add words.
- **Opened anywhere else**, it keeps the album in that one browser and shares nothing.

It is one file with no build step: open `index.html` in a browser. "Typical" is the median from Wordbank's US English parent checklists, which start at 16 months.
