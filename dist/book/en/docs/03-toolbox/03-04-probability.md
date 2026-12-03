# Chapter 19 · What Does a Probability Table Say About the Next Word Card?

[Contents](../../README.md) | [Previous · How Fast Does the Error Change When You Nudge the Dial?](03-03-derivatives.md)

**Difficulty ⭐⭐☆☆☆ · About 9 minutes.** Have ten identical slips of paper and a pen ready. By the end, you can draw slips to generate a short stretch of text and distinguish what you drew once from the chances before the draw.

You have a fair six-sided die. A friend asks, “What will you roll next?” You say “Six,” and they ask, “So five has no chance?” You write all six numbers in a row and put one-sixth beneath each. Now your friend can see that six has a chance, and the other five faces together have a greater chance. Even if you do roll a six next, the row doesn't need rewriting.

<a id="chance"></a>
Each number answers “Under these conditions, if we do this again, how likely is this outcome?” A number between 0 and 1 expressing that chance is a **[probability](../../appendix/glossary.md#term-probability)**. We're assuming in advance that the six faces are equally likely. Switch to a loaded die and you can still list six outcomes, but you lose the basis for assigning them equal numbers.

## A book club notice with three ways to fill a blank

The host writes, “Please join the discussion and bring ___,” and asks an assistant to continue. Suppose the next choice must be one of three cards. Technically, the unit of text a [language model](../../appendix/glossary.md#term-language-model) selects in one step is called a [token](../../appendix/glossary.md#term-token). One card needn't represent a whole word in Chinese. Each candidate in the original example is deliberately one character, meaning “pen,” “book,” or “water,” so we can focus on the choice. The numbers below were made up for this paper experiment.

<a id="distribution"></a>

| Next word card | Pen | Book | Water |
|---|---:|---:|---:|
| Chance of drawing it after this opening | 0.5 | 0.3 | 0.2 |

First ask which choice the table covers, then whether it lists every candidate. A draw can select only one of the three cards. The numbers are all nonnegative and add to exactly 1. A table that allocates the whole chance this way describes a **[probability distribution](../../appendix/glossary.md#term-probability-distribution)**. Change “book” to 0.4 and leave the rest alone, and the total becomes 1.1, more than the chance available for this round. Each cell looks plausible by itself, but the table as a whole no longer works.

The host sees “pen” at the top and writes it on the board. If the instruction was “read out the most likely option,” the job is done. If it was “draw a continuation with the chances shown,” the draw still needs to happen. The same row of numbers supports two different decisions.

## Draw by hand and see when the decisions differ

Write 0 through 9 on the slips, fold and mix them so each is equally likely. Assign 0, 1, 2, 3, and 4 to pen, 5, 6, and 7 to book, and 8 and 9 to water. Each slip accounts for one-tenth of the chance, so five together account for five-tenths. The numbers identify groups. A 9 is just as likely as a 0.

Close your eyes and draw one. Suppose you open a 6. You write “book.” The person beside you always chooses the highest entry, so they write “pen.” Try again with a 2 and you both write “pen.” Could you tell which method your neighbor used by seeing only that result? Either method can make the same choice on a particular draw. The process of turning the chances into actual text is part of [decoding](../../appendix/glossary.md#term-decoding).

To compare repeated outcomes, return and mix the slips after each round and restore the original opening of the notice. Record ten draws and divide the number of occurrences of “book” by ten. That gives its share in *these* ten draws. Twice gives 0.2, four times gives 0.4. The earlier 0.3 defines the draw procedure without requiring exactly three books every ten draws. Discard each slip as you draw it and after ten draws the groups must have appeared five, three, and two times. Even the final slip is predetermined by then. You've changed the experiment.

Slips show how to choose given the chances. They can't explain where those chances came from. A real [language model](../../appendix/glossary.md#term-language-model) uses the text it already has and the [parameters](../../appendix/glossary.md#term-parameter) it acquired during [training](../../appendix/glossary.md#term-training) to calculate the next distribution. It has no literal bag of ten slips. Let's separate two successive steps to see how this paper experiment can represent continuing a text.

```mermaid
flowchart LR
    A["Read ‘please bring’"] --> B["Look up the first table"]
    B --> C["Draw 6 and write ‘book’"]
    C --> D["The opening now ends with ‘bring a book’"]
    D --> E["Use the table for this new opening and draw again"]
```

## After you add a word, which table comes next?

<a id="conditional"></a>
The host adds “book” to the opening and asks whether a period will follow immediately. Suppose that once “book” has been selected, the chance of a period is 0.8, and all other continuations together get 0.2. You must reach “book” to use that second table. A chance asked about under a specified condition is a **[conditional probability](../../appendix/glossary.md#term-conditional-probability)**.

Imagine a strip of paper ten centimeters wide at the original opening. Allocate three centimeters of width to “book.” In the next step, split just that three-centimeter strip. Eight-tenths of its width goes to “period,” giving 2.4 centimeters. So 24% of the entire strip follows the path “book.” with its period. Multiplication gives 0.3 × 0.8 = 0.24. The width just keeps account of the chances. Even if you repeat the two-step experiment independently a hundred times from the original opening, the number taking this path will fluctuate.

**Try it again.** Return all ten slips. Use the original groups in the first round and continue only if you draw “book.” Write “book” at the end of the notice and leave it there. Replace the slip you drew and mix all ten. For the second round assign 0 through 7 to a period and 8 and 9 to everything else. Drawing 5 then 8 takes the first step along the path but branches away at the second. Drawing 7 then 3 completes “book.” There's no need to invent a second table for “pen” or “water” because the question follows only one specified route.

## Common misconceptions

**“The assistant wrote ‘book,’ so it must have been most likely.”** Sampling with the given chances can produce the second-ranked candidate. Always choosing the highest entry would produce “pen” every time. To explain an output, first find out which rule chose it.

**“A 30% chance of continuing with ‘book’ means there's a 30% chance the event requires a book.”** The table answers how text might continue. To verify the event's actual requirements, check the organizers' original notice. Change the opening to “please don't bring” and “a book” still fits, even though the instruction is reversed.

## Going further · Does the most likely first step give the most likely path?

Start with the same three entries. Add one condition. Once you've written “pen,” the period gets only 0.2 and other continuations share the rest. Compare just the two specified paths “pen.” and “book.” The first has probability 0.5 × 0.2 = 0.10, the second 0.24. “Pen” led on the first step but falls behind in this two-step comparison. We haven't tried every two-step continuation, so we can't declare an overall winner.

In general, given an opening, the [probability](../../appendix/glossary.md#term-probability) of a particular sequence of [tokens](../../appendix/glossary.md#term-token) is the product of each step's [conditional probability](../../appendix/glossary.md#term-conditional-probability) given its preceding text. This is the chain rule of [probability](../../appendix/glossary.md#term-probability). It allows the next step to depend strongly on the previous one. Replacing the slips makes the drawn numbers equally likely again. The preceding text still decides which word a number represents. Reusing the old table on the second round would erase the very dependency we're studying in language. [Language models in *Dive into Deep Learning*](https://d2l.ai/chapter_recurrent-neural-networks/language-model.html)

**Expert perspective.** Always choosing the highest entry with a fixed table and tie-breaking rule makes choices easy to reproduce, but doesn't show other feasible continuations. Sampling can show variety, including rare or unsuitable words. To compare the two, fix the notice opening and [model](../../appendix/glossary.md#term-model), change only the selection rule, and inspect a batch of results. If your goal is to verify the event requirements, either rule needs an outside source of facts. Generation software also lists choosing the highest entry at each step and sampling from the distribution as different strategies. [Transformers documentation on generation strategies](https://huggingface.co/docs/transformers/generation_strategies)

## Before you close this page

The same table lets you report the largest entry or draw an entry according to its share. In repeated experiments, decide whether to restore the opening or continue from the text already written. Restoring it tests the same table. Continuing requires another choice under new conditions.

<details><summary>① What is the combined chance of pen or book?</summary>

In the first table you draw only one card, so the outcomes can't occur together. Add 0.5 and 0.3 to get 0.8. The remaining 0.2 goes to water.
</details>

<details><summary>② Four successive draws all produced “pen.” With the same opening and all slips replaced and mixed, what's the chance of “pen” on draw five?</summary>

Five slips still give pen, so the chance stays 0.5. The first four draws haven't made the fifth draw owe you a different word.
</details>

<details><summary>③ Do both 0.8 and 0.24 refer to the period? Where does each start?</summary>

0.8 is the chance of drawing a period once you've reached “book.” The 0.24 starts from the original opening and requires both reaching “book” and following it with a period.
</details>

**Chapter terms** · [Probability](../../appendix/glossary.md#term-probability) · [Probability distribution](../../appendix/glossary.md#term-probability-distribution) · [Conditional probability](../../appendix/glossary.md#term-conditional-probability)

[← Chapter 18 · How Fast Does the Error Change When You Nudge the Dial?](03-03-derivatives.md) | [Glossary](../../appendix/glossary.md) | [Contents](../../README.md) | [Chapter 20 · Can a Computer Count the Draws Correctly? →](03-05-python.md)
