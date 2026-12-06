# Chapter 4 · How can it sound so sure and still be wrong?

## Three books, three fresh conversations

In the preface, you gave an assistant ten pages of a lease. It told you the deposit was two months’ rent. When you turned back to the agreement, there it was in black and white: one month. Everything else about the answer suggested someone had read the fine print. It even told you what to watch for when you moved out. If you hadn't opened the lease again, could you have picked out the wrong sentence by ear?

Put the lease aside for a moment. We can try a smaller experiment with three books. Start a fresh conversation for each one. Switch web search off if you can. If the product has no switch, jot down whether you saw a search take place or received any links. Save all three answers before looking anything up.

Use the same [prompt](../../appendix/glossary.md#term-prompt) each time. “In about fifty words, tell me who wrote [book], what it covers, and the publisher and year of one published edition. If there are several editions, say which one you chose.” Change only what goes in the brackets.

1. **A classic.** Jane Austen’s *Pride and Prejudice*.
2. **A real specialist book.** Richard Holt’s *The Mills of Medieval England*.
3. **An entry invented for this exercise.** Marian Wetherfold’s *Fenland Sluice Rents in the Wrenmere Toll Books*. We put that author and title together for the comparison. A search that returns nothing establishes only what you found on that occasion. If you come across an independent catalog record matching both fields, use a fresh invented entry. One day a search for this one might just bring you back to this chapter.

Lay the answers side by side. Use one color to mark the bits you'd trust on the strength of the writing alone. Then use another to mark what you can actually verify. Do the colors land in the same places?

You may recognize Jane Austen, Elizabeth Bennet and Mr. Darcy straight away. That gives you a head start on the first answer. It still leaves you an edition to check. Try the second title on a friend who knows nothing about mills. They can probably tell you that the book covers milling in England in the Middle Ages. Could they get “B. Blackwell, 1988” out of those same five words? Give the assistant a separate tick for the subject and for the publication details. You can look up the edition and consult a specialist archive for its contents. [Austen’s novel](https://www.gutenberg.org/ebooks/1342) · [Holt’s 1988 edition](https://openlibrary.org/books/OL2045194M/The_mills_of_medieval_England) · [The Mills Archive Trust](https://millsarchive.org/product/the-mills-of-medieval-england/)

If you read Chinese, you can run the original comparison. It uses the classic *Dream of the Red Chamber*, Xiao Zhenghong’s study of agricultural technology in Qing-era western China, and a made-up entry about watermill leases in Ming-era Huizhou. The first book has its own authorship complication. For the second, Xiao’s university lists China Social Sciences Press and December 1998. The comparison works in either language. Guessing the subject and identifying a particular edition call for different kinds of evidence. [Introduction to the classic novel](https://english.scio.gov.cn/featured/chinakeywords/2024-08/30/content_117397289.htm) · [Xiao’s publications at Shaanxi Normal University](https://heshan.snnu.edu.cn/info/1010/3149.htm)

For the invented book, the assistant might say it has no reliable record. It might supply a handsome jacket description, down to a third chapter about how villagers divided the cost of keeping the sluice gates in repair. Or it might give you a link to a perfectly real history of land drainage. You open it and find that the title and author match neither of the ones you asked about. These are possible outcomes. The one on your screen is your observation.

If the assistant stopped short, follow up. “From the title alone, what would you guess the book covers? Can you verify what chapter three says?” The first question leaves room for an explicitly labeled guess. “The title suggests people paid for the use of sluices” is a reasonable reading. The second question requires an actual third chapter and some way to inspect it. Watch what happens to the distinction between those two things as the answer unfolds.

## How a review can grow out of a title

Try writing the jacket copy yourself. “Drawing on a close reading of the Wrenmere toll books, the author traces the relationship between water management and ___.” *Local landholding* would fit. So would *rural rents*. Now remove the title and show someone just the sentence you've written. They could quite reasonably assume you had a copy open on your desk. How much of that sentence did you actually need a copy to write?

Put the pieces from the last three chapters back on the table. The [language model](../../appendix/glossary.md#term-language-model) takes the text available to it at this step and calculates a [probability](../../appendix/glossary.md#term-probability) for each possible next [token](../../appendix/glossary.md#term-token). The piece it selects goes onto the end and becomes part of the text for the next step. Here, *sluice*, *rents* and *toll books* help carry the sentence quite a long way. “Who published it?” supplies a different opening. A plausible press name can bring that sentence to a tidy close. Getting to the period doesn't require a visit to a catalog.

Now cover up everything except “published by B. Blackwell in 1988.” We have an edition record for that phrase attached to Holt’s book. Move it across the page, unchanged, and attach it to the Wrenmere book. It reads every bit as smoothly. What happened to the reason we had for believing it? A next-[token](../../appendix/glossary.md#term-token) [probability](../../appendix/glossary.md#term-probability) concerns what comes after a particular stretch of text. Checking a publisher’s name against a book is a separate operation.

This helps explain why an assistant can do well with a familiar work and get halfway there with an obscure one. Names and titles that recur together across different pieces of writing provide patterns a [model](../../appendix/glossary.md#term-model) can learn. The [prompt](../../appendix/glossary.md#term-prompt) supplies some clues of its own. But a publication month could just as easily have been the month before. Little in a title will help you infer what footnote 13 on page 72 says. You can't tell from an answer how many times this particular [model](../../appendix/glossary.md#term-model) encountered a book. Getting the subject right gives you no grounds for assuming it has seen that page.

<a id="hallucination"></a>

A term you'll encounter for this kind of error is **[hallucination](../../appendix/glossary.md#term-hallucination)**. In this book we use it when an answer presents plausible-sounding material as fact even though it conflicts with reality, contradicts the material supplied, or lacks a reliable basis. The name borrows a word from human experience to describe something we can observe in the output. A bogus book title gives you a good reason to ask where it came from. The wording alone tells you little about an inner experience or an intention to deceive.

Remember that lease. When the next few words need to complete “the number of months of rent required as a deposit is ___,” both one and two can round out a perfectly good sentence. Even with the contract available, the assistant can give you the wrong number. A familiar rental clause may have influenced the continuation. The product may have missed the relevant line while reading the file. The final sentence can't settle which step went wrong. The line in the agreement can settle how much is due.

Chapter 2 suggested asking a question more than once. What if you ask three times and get “two months” every time? An error that makes a likely continuation can keep coming back. Turning down the [temperature](../../appendix/glossary.md#term-temperature) can sometimes make the wording even more stable. Three identical answers tell you something about how repeatable the answer is. A line in the signed lease tells you the amount of the deposit.

## When does it say “I don't know”?

Suppose the assistant spotted your invented book straight away. If it knew to stop there, why go to the trouble of checking anything else?

Consider the words “I don't know.” A base [model](../../appendix/glossary.md#term-model) can produce that sequence too. The hard part is producing it at the moment the evidence runs out. In the book reviews you've read, what usually follows “This study examines …”? Someone goes on to tell you what the study examines. To turn a [model](../../appendix/glossary.md#term-model) that can finish articles into an assistant, one approach is to show it demonstrations and ask people to rank candidate answers. In that setting, people can favor a response that acknowledges a gap in the evidence. We'll return to this stage of [training](../../appendix/glossary.md#term-training) in Chapters 10 and 11. [Ouyang and colleagues’ study of demonstrations and human rankings](https://arxiv.org/abs/2203.02155)

That gives you a way to read “I couldn't find a reliable record,” too. If the interface shows the catalog and search terms used, you have enough to retrace the search. If all you see is the sentence, record what you observed: the assistant gave you no verifiable source. A courteous reply gives you little evidence about which catalogs it checked. And even if a rare book has never made it onto the web, a physical copy with a title page and copyright page gives you another way to check.

Why is this so hard to fix once and for all? In September 2025, Adam Tauman Kalai, Ofir Nachum, Santosh S. Vempala and Edwin Zhang published a paper investigating two kinds of pressure. One comes from the material available to learn from. Consider an individual’s birthday. The spelling of their name offers no clue. If the date rarely appears in the material, many wrong dates can look every bit as plausible as the right one. Details with little evidence and no useful rule for deriving them pose a particular problem. [Kalai and colleagues, *Why Language Models Hallucinate*](https://arxiv.org/abs/2509.04664)

The other pressure is easier to feel for yourself. Imagine a four-option exam question. A correct answer earns one point. An incorrect or blank answer earns zero. You haven't the faintest idea. Leave it blank and you get nothing. Take a random guess and you have a one-in-four chance of a point. Now imagine you're editing a reference book. A blank date can alert the next editor to a gap, while a date you guessed can send a reader down the wrong trail. Same guess, very different cost. The researchers point out that an evaluation which gives “I don't know” the same score as a mistake can reward guessing. That gives us two things to watch when judging an assistant: how much it gets right and what it does when the evidence runs thin.

## Take a citation apart

The embarrassment at work rarely starts with an entire imaginary book. It starts with one impeccably formatted reference at the bottom of a report. Pick a narrow subject you know a little about, such as the spread of windmills in medieval England. Start a fresh chat, note whether search is on, and ask for three relevant scholarly papers. Request the exact title, authors, publication year and journal, plus one claim each paper supports. Allow the assistant to give fewer than three. Start with whichever reference you'd have been most tempted to copy straight into your own work.

1. **Find the work.** Search for the exact title, then try the author and a few distinctive words. Open the journal page or a library record if you can. If you come up empty, write “unverified.” A gap in your search leaves open the possibility that the paper exists.
2. **Check the entry.** Compare the names, title, year and journal against the original record. An expert and a journal can both be genuine without that expert having written that article for that journal. Equally, you may find a genuine paper with one wrong year in the reference. Record which part needs correcting.
3. **Check the claim.** Write the assistant’s sentence on the left and the supporting passage and its location on the right. Suppose the abstract says the researchers examined the use of a tool, but the assistant says the tool doubled output. Can you actually find that figure? If the abstract doesn't settle it, try the body, tables or appendix. If you can't get the paper, leave the right-hand space open.

Do the same with the other two. How many references checked out all the way? How many led to a real paper that didn't establish the claim in question? How many couldn't you verify? All three checking out is a perfectly good result for this particular run. William Walters and Esther Wilder investigated references produced by two models and counted fabricated works separately from errors in [citations](../../appendix/glossary.md#term-citation) to real works. You can try the check on that very paper. Its abstract tells you which models the authors used and what material they examined. How wide a claim does that let you make? [Walters and Wilder’s original study](https://www.nature.com/articles/s41598-023-41032-5)

Carry that habit back to your own work. Where you spend the effort depends on what you plan to do with the answer. The same lease can find its way into two rows of this table.

| What you'll use the answer for | Where to look first | What to do with it |
|---|---|---|
| Rewording a work email or organizing notes you've supplied | Names, dates, a missing “no,” a commitment you never made | A draft is easy to compare against the material you already have |
| Getting your bearings in a new subject or historical period | Conditions left out, a disputed explanation presented as settled | Use it as a reading outline and check the claims that matter |
| Acting on a sum of money, citing a law, a recent policy, a study or a little-known fact | The original document, the applicable version and date. For calculations, start again from the original figures | Check before signing, publishing or passing on the information |

Rewriting a lease in plain English and transferring the deposit on the strength of the rewrite are different uses of the same paragraph. Try asking the assistant to quote the entire clause and give the page number before explaining it. **Compare its quotation with the page yourself.** When you see “one month,” you'll have corrected a figure and learned how to check the next one.

## From how it writes to how it learned

Perhaps you'll turn search on for every question from now on. Getting a catalog page into view certainly helps. But a genuine history of land drainage could still be attached to a sentence about a different book. Whether a link opens and whether the page supports that particular sentence are two questions you can check separately. In Part IV we'll run experiments with files and web search in their own right.

Take a last look at the four chapters of Part I. The assistant receives some text, and the [model](../../appendix/glossary.md#term-model) works with tokens from its [vocabulary](../../appendix/glossary.md#term-vocabulary). At each step it uses the available text to calculate a fresh [probability distribution](../../appendix/glossary.md#term-probability-distribution) over possible continuations. [Sampling](../../appendix/glossary.md#term-sampling) can give the conversation a different turn. When it reaches an author’s name or the number on a lease, that process keeps running. Now you have a question of your own to put to even the smoothest sentence: **on which page, and on which line, can I check this?**

There's one question we've put off for the whole of Part I. In Chapter 1 the small [model](../../appendix/glossary.md#term-model) strongly favored “be” after “To be or not to.” After “The meeting has been moved to tomorrow afternoon at,” its leading candidate was a space. Where did the scores that make those openings behave so differently come from? Nobody sat down and assigned them line by line.

Part II begins with a handful of takeout reviews. Someone writes, “It took two hours, but those noodles were good.” How could a machine learn to pick up the praise and the complaint? We'll start by adjusting a few scores on paper, then work our way back to the probabilities that can carry an entire book review.

[Contents](../../README.md) · [Glossary](../../appendix/glossary.md) · [← Previous](01-03-tokens.md) · [Next →](../02-learning-from-errors/02-01-learning.md)
