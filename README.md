# First words

A sticker album of a toddler's first words. Type a word, tap how well the child knows it, and it becomes a sticker.

- **Words**: every word collected so far, newest first, in four groups. **Uses**: says it for a reason, without hearing it first. **Repeats**: says it only right after hearing it. **Understands**: reacts to it but doesn't say it. **Working on**: not yet. Only the first group counts in the headline; stars count the first two. Tap a sticker to change it, or **Mark repeats** to move many at once.
- **Fun stats**: where she is for her age, a word to try today, words children often say next, longer ways to say a word back, unusual words, a guess-the-word game, and a picture to share.

It won't add the same word twice, and every change can be undone.

A 4-digit PIN is needed once per visit to add, change or remove a word. With a Google Sheet, the sheet checks it. Otherwise the page does, which stops stray taps and casual edits only.

## Where the words live

The page picks the first of these that is set up:

1. **A Google Sheet**, shared by everyone who opens the page. `google-sheet/Code.gs` runs inside the sheet, serves the words, and checks the PIN on every change. Its Words tab has the columns Word, How she says it, How well and Since. Put its web app address in `config.json`: `{"sheet": "https://script.google.com/macros/s/.../exec", "since": "2026-12-07"}`, where `since` is the day the list was started.
2. **`words.json`**, a starting album. Changes stay in each person's browser.

As a Claude artifact it uses the artifact's own database instead.

There is no build step. Serve the folder with any web server. 
## Where the comparisons come from

`typical.json` is worked out from [Wordbank](https://wordbank.stanford.edu) (Frank et al., Stanford; American English parent checklists, CC BY). The percentiles are smoothed curves over 3,023 records of girls aged 11 to 30 months. The share of children saying each word is a smoothed curve per word, both sexes. The checklists hold a fixed set of words and this list counts any word, so read the percentile as a guide, not a test.
