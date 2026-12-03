# Chapter 11 · When the estimate is off, which way should you turn the knob?

[Contents](../../README.md) · [Previous chapter · The estimator has two knobs. Where does the area go?](02-03-parameters.md)

**About 8 minutes to read, plus 5 minutes for the exercise.**

Your hand is on the estimator. You know turning a knob changes the quote, but should you go left or right, and how far? This time just one knob can move. Follow along on paper and watch a pricing method gradually make smaller errors.

## Agree on what counts as a smaller error

Here are two invented past sales. Prices are in units of 10,000 yuan. A 50-square-meter home sold for 106, and a 70-square-meter home sold for 150. Lock the price at 2 per square meter. You can change only the fixed amount added to every quote. The first home needs an extra 6, the second needs an extra 10, and both have to share one setting.

Add 8. The first estimate is 108, high by 2. The second is 148, low by 2. Add the signed errors together and you get zero, even though both estimates missed. Let's score the experiment differently. Multiply each error by itself and take the average across the two homes. High by 2 and low by 2 each contribute 4 points, for an average of 4. A lower score is better. Since the monetary amounts are in units of 10,000 yuan, the score is in units of (10,000 yuan) squared. You can use it to compare settings. To find how far off you were on average in the original money units, average the sizes of the two errors separately.

A method for scoring errors is called a **[loss function](../../appendix/glossary.md#term-loss-function)**. You could score errors by their size directly. We square them here so that missing by 6 costs 36 points while missing by 2 costs only 4. Now that we've chosen a measure, we'll use it for every turn of the knob.

## Feel your way down a gentle slope

Imagine standing in a shallow valley. Your position corresponds to the knob setting and your height to the current error score. Even without seeing the whole valley, you can test which side is lower nearby. On a steeper slope, the same step changes your height by more. The analogy has limits. A program doesn't put a foot out to feel around. Given the calculation that produces the score, it can usually calculate the slope at its current position. Trying nearby positions is our paper-and-pencil substitute.

Don't turn far at first. At 0, the two estimates are low by 6 and 10. Squaring gives 36 and 100, with an average score of 68. A little to the right, adding 1, the estimates are low by 5 and 9, for a score of 53. On the left, subtracting 1, they're low by 7 and 11, for a score of 85. Starting from zero, going a little to the right brings the score down.

## Replay the turns step by step

Read the two positions you just tried from left to right. Subtract 1 everywhere and the error score is 85. Add 1 everywhere and the score is 53. Between the two ends, the knob moved 2 units to the right and the score fell by 32. On average, every unit to the right lowered the score by 16. The average slope between the ends is −16.

What we really want to know is what happens **if we stand at the midpoint, 0, and move just a little to the right**. This particular score uses squared errors and the two ends are equally far from the midpoint. The −16 we just calculated is also the slope at the midpoint. At each new position below, there's a shortcut to the slope. Average the two signed pricing errors and multiply by two. With a different scoring curve, the average slope between the ends might be only an estimate of the midpoint slope. [Chapter 18's experiment with points on either side](../03-toolbox/03-03-derivatives.md#symmetric-probe)

This one-dimensional slope is the **[gradient](../../appendix/glossary.md#term-gradient)** in our example. A negative slope means a small move to the right lowers the score. A positive slope means a small move to the left lowers it. To bring the score down, move in the direction opposite the [gradient](../../appendix/glossary.md#term-gradient). Make the length of each step one quarter of the slope's magnitude. That factor controlling the step size is the **[learning rate](../../appendix/glossary.md#term-learning-rate)**. Watch the same estimator make four successive moves.

| Current fixed addition | Errors for the two homes (positive means too high) | Current score | How to move |
|---:|---|---:|---|
| 0 | −6, −10 | 68 | Slope −16. Move right 4 to reach 4 |
| 4 | −2, −6 | 20 | Slope −8. Move right 2 to reach 6 |
| 6 | 0, −4 | 8 | Slope −4. Move right 1 to reach 7 |
| 7 | +1, −3 | 5 | Slope −2. Move half a step right to reach 7.5 |

Adjusting against the current slope and then recalculating is called **[gradient descent](../../appendix/glossary.md#term-gradient-descent)**. The [learning rate](../../appendix/glossary.md#term-learning-rate) stays at one quarter. The slope gets gentler, so the knob turns less each time. [Google's Machine Learning Crash Course on gradient descent](https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent)

```mermaid
flowchart LR
    A["Quote both homes with the current setting"] --> B["Compare with past sales and score the errors"]
    B --> C["Calculate the slope here"]
    C --> D["Take one step in the direction that lowers the score locally"]
    D --> A
```

## Try it · What happens if you take too big a step?

Start at 0 again. Predict what will happen if each step uses the full magnitude of the slope. The first step goes 16 units to the right, to a fixed addition of 16. Calculate both errors and the score. Then decide which way the next step goes.

<details><summary>Check the footprints from two steps</summary>

Adding 16 gives estimates of 116 and 156. They're high by 10 and 6, for a score of 68. The average signed error is 8. Multiply by two for a slope of +16. Turn the knob 16 units the opposite way and you're back at 0. Keep going like this and you'll alternate between 0 and 16. Even if you choose the direction from the local slope every time, the size of the step can take you straight past the valley floor.
</details>

## Common misconceptions

**“At the lowest score, both quotes must be right.”** Add 8 and one quote is high by 2 while the other is low by 2. Their local effects offset, so the slope is zero, yet the score is still 4. An estimator allowed only one fixed addition can't add both 6 and 10. When [training](../../appendix/glossary.md#term-training) stops, some errors can remain.

**“A few more steps will definitely help.”** The back-and-forth walk you just saw is a counterexample. Check the score and position after each step to tell whether you're getting closer to the bottom or repeatedly crossing over it.

## Go further · Would a different score choose the same spot?

Replace the squared score with the average size of the errors. Add 6 and one estimate is right while the other is low by 4, an average miss of 2. Add 8 and the quotes are high and low by 2, still averaging 2. Add 10 and one is high by 4 while the other is right, again averaging 2. In fact, anywhere from 6 to 10, the two distances always sum to 4. The squared score favors the middle of this interval, while the new measure lets the whole stretch tie. Deciding which setting is “best” starts with saying what counts as good.

**An expert's perspective.** Two homes, one knob and a squared score give us a single valley. When many [parameters](../../appendix/glossary.md#term-parameter) move together, each direction has its own local change. Finding that the ground is flat nearby is insufficient to declare a global minimum. More importantly, a score on old records can't tell you how far off you'll be on a new home. You still need records that played no part in the choice. [Google's guide to splitting data for learning and evaluation](https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets)

## Recap and self-check

Choose a measure for error, calculate the slope at the current setting, take a step toward a lower score, and check the result with the same measure. Three choices can change independently. What can the estimator adjust? What score counts as good? How far can it move in one step?

<details><summary>① Why can't you just add an overestimate of 2 to an underestimate of 2 and hand in the result?</summary>

The signs cancel even though both errors are real. This chapter's squared score assigns each error a cost of 4.
</details>

<details><summary>② Which way should the knob turn at 7? Why is the step shorter than it was at 0?</summary>

The slope here is −2, so go right. The [learning rate](../../appendix/glossary.md#term-learning-rate) is still one quarter, giving just half a step. At zero the slope was −16, so the first step was 4.
</details>

<details><summary>③ If you switch to appraising a home in a new district, does the lowest score on the old cards guarantee accuracy?</summary>

No. The old score reports how one measure rated one batch of records. Check representative sales from the new district separately.
</details>

**Chapter terms** · [Loss function](../../appendix/glossary.md#term-loss-function) · [Gradient descent](../../appendix/glossary.md#term-gradient-descent) · [Learning rate](../../appendix/glossary.md#term-learning-rate)

[← Chapter 10 · The estimator has two knobs. Where does the area go?](02-03-parameters.md) · [Look up a term](../../appendix/glossary.md) · [Back to contents](../../README.md) · [Chapter 12 · Why can perfect guesses on old cards lead to worse guesses on new ones? →](02-05-fitting.md)
