# Chapter 29 · Which card tells us where to collect the book?

[Contents](../../README.md) · [← Chapter 28 · After four shift changes, what does the library request still remember?](04-06-recurrent.md)

**Difficulty ⭐⭐⭐☆☆ · About 8 minutes.** Get three slips of paper and five coins. By the end you can point to the field you'd change to alter how the coins are divided and the one you'd change to alter what you take away.

A reader asks, “Where do I collect my book?” This time the library has kept its records. The first card is labelled “collection branch” and contains “East.” The second is labelled “backup branch” and contains “West.” The third is labelled “collection time” and contains “Friday.” You would naturally pay most attention to the first. Which card deserves a closer look if the reader asks, “What if East is closed?” The cards haven't moved, but their order of relevance has changed.

## Break the lookup into three parts

First write the question on a separate sheet. Each record card on the table has a label outside and content you can see only when you open it. Compare the question with each label, decide how much of the answer should come from each card, then combine the contents in those proportions. This [mechanism](../../appendix/glossary.md#term-attention), called **[attention](../../appendix/glossary.md#term-attention)**, lets the current question retrieve information from different positions in different proportions.

In a network, the question, label and content are each represented by a list of numbers. “What am I looking for?” is the [query vector](../../appendix/glossary.md#term-query-vector), Q. “Which questions can I match?” is the [key vector](../../appendix/glossary.md#term-key-vector), K. What actually gets sent is the [value vector](../../appendix/glossary.md#term-value-vector), V. A record has both a K and a V. What gets compared can differ from what gets taken away. If the reader asks about the time instead, the query changes. All the records on the cards can stay as they were.

```mermaid
flowchart LR
 Q["The current question"] --> S["Compare with the label on each card"]
 S --> W["Calculate each card's share"]
 W --> R["Combine the contents according to those shares"]
 V["Content stored inside each card"] --> R
```

## Who gets the five coins?

Set out just the two location cards. To make the comparison easy to work by hand, suppose four of the five coins go to the first card and one goes to the second. The East card gets four fifths and the West card gets one fifth. Set out two bowls for East and West. Tip each card's coins into the bowl named by its contents. The bowls finish with four and one coins respectively. Write their shares as a pair, East first and West second, to get (0.8, 0.2). With a new question the shares for the two cards could change. What passes to the next step is a mixture giving a strong clue for East and a weaker clue for West. The system still needs later steps to decide whether to actually tell the reader “East.”

Now try two edits, changing one thing each time. First keep the labels and the question, but change the first card's content from “East” to “West.” Four coins still go to the first card, but they now go into the West bowl as well. Second, restore the contents and swap only the labels on the two cards. Keep the earlier rule that rewards the stronger match. The first card now gets one coin and the second gets four. The first edit changed what was retrieved. The second changed how the shares were allocated.

We supplied the coins for this demonstration. In a real calculation nobody assigns coins in advance for every question, and there's no fixed East bowl. One common method multiplies matching entries in the question and the label and adds up the products for a match score. After scaling, the scores are turned into nonnegative shares that add up to one. The contents are then added in those proportions. A score may be negative even though a share cannot be. The highest-scoring card need not receive the entire share.

## Try it · Ask each of two questions

Restore the original three cards. Place five coins for “Where do I go under the original plan?” Then redistribute them for “Where do I go if the original plan falls through?” Write down two different allocations, each adding up to five. For each, say which card matters most and which other cards' contents could still enter the result. The coins make the shares visible. In this exercise a card may receive zero coins.

<details><summary>One way to divide the coins, and what it leaves out</summary>

You could give the three cards four, one and zero coins for the first question, then one, four and zero for the second. The emphasis of the answer reverses with the question. A common allocation method is [softmax](../../appendix/glossary.md#term-softmax). Raise the constant e to each score, then divide each resulting number by the sum of all of them. If two cards both score zero, both exponentials are one and each card gets half. With finite scores every card gets a positive share. Exactly zero coins is a paper simplification. A position that is explicitly forbidden can be masked before shares are allocated.
</details>

## Common misconceptions and a closer look

**Does paying more attention to a card mean its content is true?** If the first card mistakenly says “South” inside, even a perfect match between the question and its label retrieves the wrong location.

**Is it enough to look only at the largest share?** If candidate contents are similar, a mixture can preserve their shared clues. If they conflict, mixing them can blur their differences. To investigate an answer, replace one card's content and observe what changes. A picture of the shares alone rarely reveals everything that caused the system to answer as it did.

When representations have many columns, the sums of matching products can differ greatly, concentrating the shares too heavily. Classic scaled dot-product attention first divides each score by the square root of the key width and then allocates shares with [softmax](../../appendix/glossary.md#term-softmax). With four columns you divide by two. The divisor depends on the width of each key, regardless of how many cards or shares you have. Several different sets of comparisons can retrieve content separately and then combine it. In the next chapter we'll follow the dimensions of the tables to see how that works. [Section 3.2 of the original paper](https://arxiv.org/html/1706.03762#S3.SS2.SSS1) · [Scaled dot-product calculations and examples](https://d2l.ai/chapter_attention-mechanisms-and-transformers/attention-scoring-functions.html)

**Before you turn the page.** If the same question should still find the same card but bring back a new branch, what would you edit? The value inside the card. To see which of the same cards matters more when you change the question, first hold the keys and values fixed and change only the query.

**Chapter terms** · [attention](../../appendix/glossary.md#term-attention) · [query vector](../../appendix/glossary.md#term-query-vector) · [key vector](../../appendix/glossary.md#term-key-vector) · [value vector](../../appendix/glossary.md#term-value-vector)

[← Chapter 28 · After four shift changes, what does the library request still remember?](04-06-recurrent.md) · [Glossary](../../appendix/glossary.md) · [Contents](../../README.md) · [Chapter 30 · How do three word cards pass through a translation model? →](04-08-transformer.md)
