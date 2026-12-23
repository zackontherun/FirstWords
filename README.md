# First words

A small web app for logging a toddler's first words. Type a word, tap Add, and it is saved with today's date, a suggested type and a Mandarin translation.

- **Says**: a wall of every word, grouped by type, with how the child says it
- **Try next**: words they understand, copy or are working on, each with a tip and a "Says it now" button
- **Growth**: word count by age against the median from Wordbank's US English parent checklists, words by type, latest words and short development notes

It spots words that are already on the list ("mummy" finds "Mama / Mummy"), and every change can be undone. The list downloads as a CSV.

## Where the data lives

No one's name, birth date or words are in this repository. The app asks for a name and birth date the first time it opens.

- **As a Claude artifact**, the list is shared: everyone invited sees the same words, live. It uses the `db`, `user` and `downloads` capabilities.
- **Opened anywhere else**, it keeps the list in that one browser and shares nothing.

## Run it

It is one file with no build step. Open `index.html` in a browser.

## Notes

- Two-word phrases ("mummy go") have their own type and are not counted as words.
- The Wordbank medians start at 16 months, so there is no comparison line before that.
