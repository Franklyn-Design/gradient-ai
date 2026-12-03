# Chapter 12 · Why can perfect guesses on old cards lead to worse guesses on new ones?

[Contents](../../README.md) · [Previous chapter · When the estimate is off, which way should you turn the knob?](02-04-gradient-descent.md)

**About 8 minutes.** Fold a piece of paper into three columns. Label them “learn the methods,” “choose a method” and “one final check.” Your job is to choose a rule for an appraisal office. The easiest mistake is to treat an exam you've come to know by heart as a set of questions you've never seen.

## Seal three envelopes first

The office has six sales, all invented for this lesson. Prices are in units of 10,000 yuan and areas are in square meters. Agree on a rule first. Record how far a quote is from the sale price, whether it was high or low. When comparing envelopes with different numbers of sales, use the average difference per sale. Decide how you'll use each envelope before opening any of them.

| Envelope | Sales inside | When you may look at the prices |
|---|---|---|
| One, for learning | Three homes of area 50, 60 and 70 | Now. Use them to build candidate methods |
| Two, for choosing | Two homes of area 55 and 65 | After writing both estimates for each method. Choose using the average difference |
| Three, for the final check | One home of area 62 | After choosing the method and writing the final estimate. Use it to check the choice |

<a id="choosing-cards"></a>
The examples in the first envelope make up the **[training set](../../appendix/glossary.md#term-training-set)**, the [examples for learning](../../appendix/glossary.md#term-training-set). The second envelope is the **[validation set](../../appendix/glossary.md#term-validation-set)**, used to [compare or adjust candidates](../../appendix/glossary.md#term-validation-set). The third is the **[test set](../../appendix/glossary.md#term-test-set)**, reserved for the [final check](../../appendix/glossary.md#term-test-set). Their roles depend on what you do with the answers. Once you've changed a method based on the third envelope's score, that envelope has taken part in selection and can no longer serve as an independent final exam.

Picture practice problems, a mock exam and a sealed final exam. There's a catch. If the three sheets are photocopies of the same sale, putting them in different-colored envelopes won't give you three independent questions. Each of the six transactions here has its own record.

## The method that aced the old cards

Envelope one has three homes. The 50-square-meter home sold for 100, the 60-square-meter one for 132 and the 70-square-meter one for 140. The office prepares three candidates. Specify what each will do with an unfamiliar area now, so nobody rewrites the rules on the spot later.

| Method | How it estimates the next price | Estimates on the three old cards | Average miss on the old cards |
|---|---|---|---|
| A, flat price | Quote 120 for every home | 120, 120, 120 | Average of 20, 12 and 20, about 17.3 |
| B, by area | Quote 2 per square meter | 100, 120, 140 | Average of 0, 12 and 0, or 4 |
| C, connect the sale points | Put area on the horizontal axis and price on the vertical axis. Plot the three sales and connect neighboring points with straight lines. Above each new area, read the price on the line | 100, 132, 140 | All three correct, or 0 |

On the old cards alone, C wins hands down. It also makes a specific commitment. An area of 55 is halfway between 50 and 60, so the quote is halfway between 100 and 132, which is 116. An area of 65 is halfway between the last two and gets a quote of 136. Every new area we'll use lies within the range of the old cards. We don't need to guess how to extend the lines beyond either end.

## Hold off on declaring a winner. Open envelope two

Write six numbers on your paper before revealing the answers. What does A quote for 55 and 65? What does B quote? Which two numbers did C just give?

<details><summary>Open the two validation records</summary>

The 55-square-meter home sold for 110, and the 65-square-meter home sold for 130.

| Method | Difference for 55 square meters | Difference for 65 square meters | Average difference |
|---|---:|---:|---:|
| A | Quote 120, off by 10 | Quote 120, off by 10 | 10 |
| B | Quote 110, correct | Quote 130, correct | 0 |
| C | Quote 116, off by 6 | Quote 136, off by 6 | 6 |

Our agreed procedure picks B. In the first envelope, C's average miss was 4 smaller than B's. On the two homes used to choose, its average miss was 6 larger.
</details>

<a id="too-simple"></a>
Why? A didn't even use the area. Its misses were substantial on both the old cards and the new cards in envelope two. This [failure to learn useful variation](../../appendix/glossary.md#term-underfitting) in the data is called **[underfitting](../../appendix/glossary.md#term-underfitting)**. C bent its line to pass through the middle sale at 132. It followed the old cards in detail, then fell behind on new ones. That's a sign of **[overfitting](../../appendix/glossary.md#term-overfitting)** in this exercise, where [fitting the old details](../../appendix/glossary.md#term-overfitting) hurt the estimates on new examples.

We know that making C pass through 132 came at the expense of its estimates on those two homes. We don't know that 132 was a mistake. It could be a real price reflecting other circumstances of that sale. Removing every sale you can't predict would also remove your chance to investigate.

```mermaid
flowchart LR
    A["First envelope: build candidates from past sales"] --> B["Second envelope: choose using the agreed score"]
    B --> C["Write down the choice and the final estimate"]
    C --> D["Third envelope: reveal the price and report the error"]
```

## Try it · Why open the final envelope only once?

Pause here with your pen. Write down the method you've chosen and the price it quotes for 62 square meters in units of 10,000 yuan. Once both the name and the estimate are on paper, open the envelope.

<details><summary>Open the last card</summary>

You chose B. At 2 per square meter, its quote for 62 square meters is 124. The actual price was 125, so this estimate was low by 1. You can report, “On the one sale we held back, the estimate was low by 1.” One sale can't support a claim that your average miss in the future will be only 1.
</details>

If seeing 125 makes you want to add 1 to all quotes, write that down as a candidate for the next round. The original third envelope still honestly records how far off the original method was on that sale. The new method has used its answer. Keep unused records to test the new one.

## Common misconceptions

**“Getting an old question wrong is [underfitting](../../appendix/glossary.md#term-underfitting).”** B missed once on the old cards yet won the comparison on envelope two. Look across multiple records and ask whether another reasonable method can consistently improve on the result.

**“A line with bends is always worse than a straight one.”** If the relationship between area and price really changes direction or slope in a neighborhood, a line with bends could win on new records too. Three old cards can't reveal the true shape of that relationship, and two validation cards and one test card don't represent an entire market.

## Go further · What if you get too familiar with the practice exam?

Suppose a colleague opens envelope two, designs thirty new quoting methods, and selects one that happens to get both 110 and 130 right. The questions in envelope two have become familiar. Even if your colleague didn't copy the prices word for word, the choice has carried information from those sales into the final method. Record the score used for selection separately from the score used for final reporting. State how many transactions contributed to each. [Google's Machine Learning Crash Course on splitting training, validation and test data](https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets)

**An expert's perspective.** If the real job is appraising homes next month, you might choose a method using older transactions and reserve an entire later period for checking. Shuffling and splitting at random answers a different question and might miss the effects of a changing market. If the same sale appears in several tables, group related copies by sale ID and keep them on the same side of the split. Otherwise a “new question” may just be another copy of an old one. The right split depends on the actual use you're trying to simulate.

## Recap and self-check

Learn from old cards, use another group to choose, and finally check with sales that took part in neither step. Putting old and new scores side by side helps you tell whether the method is too crude, whether it followed unstable details, or whether you still have too little evidence.

<details><summary>① A method got everything right in envelope one and fell behind in envelope two. Does that prove any of the old sales were fake?</summary>

No. It's a reason to check for [overfitting](../../appendix/glossary.md#term-overfitting). To decide whether a sale was recorded incorrectly, go back to the original documents.
</details>

<details><summary>② If you use envelope three to choose between a straight line and a line with bends, can you report its score as an independent final check?</summary>

Those records have already helped you choose. For an independent check of the chosen method, get records that played no part in selection.
</details>

<details><summary>③ Why report “off by 1 on one sale” instead of “off by only 1 on average”?</summary>

You can report that particular error precisely. One [example](../../appendix/glossary.md#term-example) is too little evidence to infer the average error across different homes in the future.
</details>

**Chapter terms** · [Underfitting](../../appendix/glossary.md#term-underfitting) · [Overfitting](../../appendix/glossary.md#term-overfitting) · [Validation set](../../appendix/glossary.md#term-validation-set) · [Test set](../../appendix/glossary.md#term-test-set)

[← Chapter 11 · When the estimate is off, which way should you turn the knob?](02-04-gradient-descent.md) · [Look up a term](../../appendix/glossary.md) · [Back to contents](../../README.md) · [Chapter 13 · How can a computer learn when nobody marks each answer? →](02-06-learning-signals.md)
