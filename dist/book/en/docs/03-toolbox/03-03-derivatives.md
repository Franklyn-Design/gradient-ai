# Chapter 18 · How Fast Does the Error Change When You Nudge the Dial?

[Contents](../../README.md) | [Previous · How Many Handouts Does Each Room Need?](03-02-matrix-multiplication.md)

**Difficulty ⭐⭐☆☆☆ · About 9 minutes.** Have paper and a pencil or a calculator handy. You'll use the same two home sales to answer two questions. “How far off are we now?” and “If I nudge the dial to the right, will the error grow or shrink?” To see a complete adjustment first, revisit [the estimator in Chapter 11](../02-learning/02-04-gradient-descent.md).

## Two questions on one score sheet

Use the two example sale cards again. We'll express prices in units of 10,000 yuan. A 50-square-meter home sold for 106 of these units and a 70-square-meter home for 150. Our estimator starts at 2 units per square meter and adds the same amount to each home's price. Call this shared amount **b**, also in units of 10,000 yuan. At b = 4, the quotes are 104 and 144, under the sale prices by 2 and 6. Square each error and take the average. The score is (4 + 36) ÷ 2 = 20, in squared units of 10,000 yuan.

Lower scores are better, but “the score is 20” doesn't tell you which way to go next. Picture a mountain road. The dial setting is your position on the road and the error score is its height. A sign gives your elevation. The tilt of the road at your feet tells you whether a small step forward takes you uphill or downhill. The road just helps us picture direction. Here we calculate the slope from our scoring rule. Its units are score units divided by dial units. It tells you which way the score tends to move, and how fast, as you go a tiny distance to the right from here. To find out what happens if you add a full 10,000 yuan, calculate the score at the endpoint.

## Walk a stretch, then shorten it

Try a big movement first. Turn b from 4 to 6. The quotes become 106 and 146, the errors 0 and −4, and the score 8. The score fell by 12 while the dial moved 2 units to the right. Over this stretch, the average change in score per unit increase was −6. Here we calculate change as **new value minus old value**. A minus sign means a decrease.

You want the slope right where you stand at 4. Start again from 4 each time, making the test distance smaller.

| Dial movement | Score at the end | Score change divided by dial change |
|---|---:|---:|
| 4 → 6 | 8 | (8 − 20) ÷ 2 = −6 |
| 4 → 5 | 13 | (13 − 20) ÷ 1 = −7 |
| 4 → 4.1 | 19.21 | (19.21 − 20) ÷ 0.1 = −7.9 |
| 4 → 4.01 | 19.9201 | (19.9201 − 20) ÷ 0.01 = −7.99 |

<a id="local-slope"></a>
You can reconstruct the last two rows from the sale prices. At b = 4.1 the errors are −1.9 and −5.9. Their squares are 3.61 and 34.81, averaging 19.21. You can also approach 4 from the left. Move 0.1 left from 4 and the score rises from 20 to 20.81. Divide the change of 0.81 by the position change of −0.1 to get −8.1. As the step shrinks, the average slopes from both sides approach −8. This local rate of change is called a **[derivative](../../appendix/glossary.md#term-derivative)**. At b = 4, the [derivative](../../appendix/glossary.md#term-derivative) is −8. At no point did we divide by zero.

```mermaid
flowchart LR
 A["Choose b = 4"] --> B["Try another position very close by"]
 B --> C["Compare the score change with the position change"]
 C --> D["Shrink the gap and see what the ratio approaches"]
 D --> E["The slope here is negative: a small step right lowers the score"]
```

## Try it yourself · How good is a one-step estimate?

Starting at b = 4, move just 0.1 to the right. Use the [derivative](../../appendix/glossary.md#term-derivative), −8, to estimate how much the score changes. Then look back at the table for the actual change. Now take a single step from 4 to 6. Is the estimate still as close?

<details><summary>Check the estimates against the actual scores</summary>

For the first step the estimated change is −8 × 0.1 = −0.8, giving an estimated score of 19.2. The actual score is 19.21, just 0.01 away. For a step of 2, the estimated change is −16, giving a score of 4. The actual score is 8, a difference of 4. The road curves. The slope at the start describes the immediate vicinity and can change as you travel farther.
</details>

## With two dials, hold one still

<a id="one-knob-at-a-time"></a>
Let's modify the teaching device to see how two dials work. The first sale gets its own added amount u and the second gets v. These are independent, so the two homes can have different increases. This device is built specifically for the two old cards. It gives no rule for pricing any other home.

Start from (u, v) = (0, 0). The quotes are low by 6 and 10 units and the score is still 68. Hold v still and turn only u. The local slope here is −6. Hold u still and move only v. Its slope here is −10. Holding the other numbers fixed and asking how fast the result changes when just one moves slightly gives a **[partial derivative](../../appendix/glossary.md#term-partial-derivative)**.

Check the first one on paper. Move u from 0 to 0.1, leaving v at 0. The errors become −5.9 and −10, and the new score is 67.405. The score drops by 0.595. Dividing the change by 0.1 gives −5.95, already close to −6. A shorter step brings it closer. The score averages the two squared errors, and each dial acts through just its own sale. Likewise, moving only v to 0.1 gives a new score of 67.005 and an average slope of −9.95.

Put these local slopes into a [vector](../../appendix/glossary.md#term-vector) in dial order to get **(−6, −10)**. This is the **[gradient](../../appendix/glossary.md#term-gradient)** at the current position. The first entry corresponds to u and the second to v. Tie the dials together again so both always increase by the same small amount, and the local rate adds their effects. −6 plus −10 equals −16, just the slope Chapter 11 found for the shared dial at zero.

## Common misconceptions

**“A negative number means the estimator is doing badly.”** The negative sign belongs to the rate of change. It tells us the score tends to fall if we move the dial a little to the right. To assess current performance, look at the score and the rule that produced it.

**“Zero slope means zero error.”** Set the shared offset to 8. One quote is high by 2 units and the other low by 2, giving a score of 4. A small movement either left or right raises the score, yet its [derivative](../../appendix/glossary.md#term-derivative) right here is zero.

<a id="symmetric-probe"></a>

## Going further · Why check both sides?

<details><summary>Where does −8+h come from?</summary>

Let h be the change in dial position. It can be positive or negative. At the starting position, 4, the two errors are −2 and −6. Add h and they become −2+h and −6+h. Square each and take the average to get 20−8h+h². Subtract the original 20 and divide by h to get −8+h. Do this division only for nonzero h. Finally, ask what happens as h gets closer and closer to zero.
</details>

Chapter 11 checked the slope at the midpoint 0 using scores at b = −1 and 1. On this chapter's squared-error curve, choosing positions symmetrically on either side of the midpoint exactly cancels a term introduced by the curvature. For instance, to either side of 4, an offset of 3 gives quotes low by 3 and 7 units and a score of 29. The score at 5 is 13. Calculate (13 − 29) ÷ (5 − 3) = −8. This equals the [derivative](../../appendix/glossary.md#term-derivative) at 4 exactly. On a different curve, the symmetric calculation is often only approximate. The definition still matters. [Calculus in *Dive into Deep Learning*](https://github.com/d2l-ai/d2l-en/blob/master/chapter_preliminaries/calculus.md)

**Expert perspective.** Testing both sides can check the rate a program gives you, but a smaller interval isn't always better. If a calculator keeps only two decimal places per score, two close readings can display the same value, giving a difference of zero. Repeat at several intervals large enough to distinguish the readings. If the score uses batches of records, use the same data on both sides so that changing the data doesn't change the numerator too.

## Recap and self-check

The score describes the current setting. The [derivative](../../appendix/glossary.md#term-derivative) describes a local rate of change. With several dials, hold the others fixed while finding the rate for each one. Putting the rates together in a specified order tells you exactly what each entry in the [gradient](../../appendix/glossary.md#term-gradient) means.

<details><summary>① From 4 to 6 the average slope is −6, but the last row says −7.99. Which row is wrong?</summary>

Both are correct. Their starting positions match, but their endpoints differ, so they average over stretches of different lengths. Shortening the stretch around 4 brings you closer to its local slope of −8.
</details>

<details><summary>② To measure the effect of the second dial alone, can you switch to another batch of sales?</summary>

Keep the first dial, all other settings, and the sale records fixed. Move only the second dial. Switching records would mix in another source of change.
</details>

<details><summary>③ Once you know a downhill direction, is a very large step that way guaranteed to lower the score?</summary>

No. The slope describes the immediate vicinity. A large step can overshoot the low point and land higher up.
</details>

**Chapter terms** · [Derivative](../../appendix/glossary.md#term-derivative) · [Partial derivative](../../appendix/glossary.md#term-partial-derivative) · [Gradient](../../appendix/glossary.md#term-gradient)

[← Chapter 17 · How Many Handouts Does Each Room Need?](03-02-matrix-multiplication.md) | [Glossary](../../appendix/glossary.md) | [Contents](../../README.md) | [Chapter 19 · What Does a Probability Table Say About the Next Word Card? →](03-04-probability.md)
