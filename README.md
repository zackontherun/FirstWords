# First words

A sticker album of a toddler's first words. Type a word, tap how well the child knows it, and it becomes a sticker.

- **Find or add a word**: one field, always in reach. It looks through spellings, other names ("Mama / Mummy") and how the child says a word, so typing "wawa" finds Water. A word that isn't there can be added at any stage, first heard today or on an earlier day.
- **Words**: every word collected so far, newest first, with a filter for each stage. **Uses**: says it for a reason, without hearing it first. **Repeats**: says it only right after hearing it. **Understands**: reacts to it but doesn't say it. **Working on**: not yet. Words shown with a gesture, like waving for bye-bye, sit in their own group. A sticker's colour is the kind of word it is (people, animals, food and so on); **Colour key** lists them. The first twelve words always show, however long the album gets. Tap a sticker to open that word's own page. **Mark several as repeats**, at the bottom, moves many at once.
- **A word's page**: how the child says it, when it reached each stage and at what age, and a short memory of up to 360 characters. Words with a memory carry a heart, and a heart button beside the first heading shows only those.
- **Fun stats**: what's new, a word to try today with a button to record it, a prompt to fill in how she says a word, a guess-the-word game, her growth so far, and comparisons with other children for those who want them.

One number is used everywhere: the spoken words she **uses on her own**. The headline, the next milestone, the growth chart and the comparisons all count those and nothing else.

It won't add the same word twice. Every change can be undone, marking many words included, and a change that fails to save is kept until you try again or discard it.

## Who can see and change it

- **Anyone with the link can see the album.** There is no sign-in to look.
- **Changing a word needs the 4-digit PIN**, once per visit. With a Google Sheet, the sheet checks it. Otherwise the page does, which stops stray taps and casual edits only.

Don't put a real child's words in this repository. It is public, and so is its history.

## Where the words live

The page picks the first of these that is set up:

1. **A Google Sheet**, shared by everyone who opens the page. `google-sheet/Code.gs` runs inside the sheet, serves the words, and checks the PIN on every change. Its Words tab has the columns Word, How she says it, How well, Since and Memory. The dates a word reached earlier stages are kept at the end of Memory, like `[Earlier: Gesture 2026-08-31 waves; Repeats 2026-10-02]`; the page shows them on the word's own page and not as part of the memory. How well is Uses, Repeats, Understands, Gesture or Working on. A word marked Uses whose How she says it reads like a gesture ("waves", "shakes head") is shown as a gesture; "Uses, spoken" says she speaks it too. Put its web app address in `config.json`: `{"sheet": "https://script.google.com/macros/s/.../exec", "since": "2026-12-07"}`, where `since` is the day the list was started.
2. **Each person's own browser**, starting from `words.json` if there is one.

As a Claude artifact it uses the artifact's own database instead.

Memories, corrected dates and earlier stages need the current `Code.gs` in the sheet. After pasting it, use Deploy, Manage deployments, Edit, New version, so the address stays the same. With an older script the page still works and simply leaves those fields out.

There is no build step. Serve the folder with any web server.

## Where the comparisons come from

`typical.json` is worked out from [Wordbank](https://wordbank.stanford.edu) (Frank et al., Stanford; American English parent checklists, CC BY). The percentiles are smoothed curves over 3,023 records of girls aged 11 to 30 months. The share of children saying each word is a smoothed curve per word, both sexes. The checklists hold a fixed set of words and this list counts any word, so read the percentile as a guide, not a test. A child counted as 16 months old is somewhere from 16.0 to 16.9, so each month's figures sit at its middle; the chart, its table and the sentence above them all read that same curve.
