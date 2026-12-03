# Chapter 24 · What happens if we erase the rule that turns negative numbers into zero?

[Contents](../../README.md) · [← Chapter 23 · What do the two middle cells in a price estimator do?](04-01-neurons.md)

**Difficulty ⭐⭐☆☆☆ · About 9 minutes.** Get some graph paper, a pencil and a ruler.

Lay out three cards marked 50, 60 and 70 square metres. Use the previous chapter's agreement. Each square metre costs 20,000 yuan, each home has a fixed charge of 40,000 yuan, and each square metre above 60 costs an extra 5,000 yuan. In units of 10,000 yuan, the three quotes are 104, 124 and 149. Ask a colleague, “From the first home to the second we gain ten square metres, and from the second to the third we gain another ten. Can one price increase per square metre get all three cards right?” From the first two, your colleague works out an increase of 20,000 yuan per square metre. On the third card that gives 144, short by 5. Sliding the line upwards would move the first two points away from their correct prices too. Let's examine exactly what the zeroing rule in the middle changes.

## Lay a ruler across the three cards

Draw two axes on graph paper. Let each large square across represent 10 square metres, and each square up represent 50,000 yuan. You can start the horizontal scale at 40 and the vertical scale at 74 in units of 10,000 yuan. Label both starting ticks. To plot a point, find the area along the horizontal axis and move up to its price. Add 84 for 40 square metres and 174 for 80 square metres. You now have five points.

| Area (square metres) | 40 | 50 | 60 | 70 | 80 |
|---|---:|---:|---:|---:|---:|
| Agreed practice quote (10,000 yuan) | 84 | 104 | 124 | 149 | 174 |
| Increase from the home to its left (10,000 yuan) | — | 20 | 20 | 25 | 25 |

Line the ruler up with the first three points. The two points on the right sit above it. Move the ruler to the last three points and the first two no longer line up. Beyond 60 the price needs to rise faster for the same increase in area. A ruler can draw one stretch and then, at a new angle, another. A single straight line cannot decide where to change direction.

## Give the middle box the job of changing direction

<a id="rule"></a>
<a id="rectifier"></a>

Subtract 60 from each home's area. Replace a negative result with zero. Copy a result of zero or greater as it stands. This is an **[activation function](../../appendix/glossary.md#term-activation-function)**, a [rule](../../appendix/glossary.md#term-activation-function) that determines what a unit outputs when it receives a calculated value. This particular choice is the **[rectified linear unit](../../appendix/glossary.md#term-relu)**, or **[ReLU](../../appendix/glossary.md#term-relu)**. The output of [ReLU](../../appendix/glossary.md#term-relu) can vary continuously, taking values such as 1, 10 or 20. “Activation” can mean more than switching on and off.

| Area | Input to the rule after subtracting 60 | Output from the rule | Surcharge added to the quote (10,000 yuan) |
|---:|---:|---:|---:|
| 50 | −10 | 0 | 0 |
| 60 | 0 | 0 | 0 |
| 70 | 10 | 10 | 5 |

It's easy to read “turn negatives into zero” and zero out the entire price of a home below 60 square metres. Follow the data. This rule applies only to the branch for the area above the threshold. The other branch still works out the base price for the whole home. Add the two branches at the end and include the fixed 40,000 yuan. At the threshold the quote stays continuous at 124 in units of 10,000 yuan. What changes is how fast it rises as you move farther right.

```mermaid
flowchart LR
    A["50 square metres"] --> B["Subtract 60 to get −10"]
    B --> C["Turn negatives into zero on this branch only"]
    C --> D["Surcharge 0"]
    A --> E["Base price 100 in units of 10,000 yuan"]
    D --> F["Add the base price and fixed 4 to get 104"]
    E --> F
```

## Erase just one step. Which cards change price?

Take the 50-square-metre card. Its original price is 104 in units of 10,000 yuan. Erase just “turn negatives into zero.” Keep the subtraction of 60 and multiplication by 0.5. The −10 from 50 minus 60 now passes through, giving a surcharge of −5. The quote drops to **99**. If you deleted the entire surcharge branch instead, the base price and fixed charge alone would give 104 again. Try 70 square metres. Keeping or erasing the zeroing step gives 149 in either case. Deleting the entire branch gives 144.

| Area (square metres) | 40 | 50 | 60 | 70 | 80 |
|---|---:|---:|---:|---:|---:|
| Keep the zeroing rule (10,000 yuan) | 84 | 104 | 124 | 149 | 174 |
| Erase only the zeroing rule (10,000 yuan) | 74 | 99 | 124 | 149 | 174 |

```mermaid
xychart-beta
    title "A bend with the zeroing rule and a straight line without it"
    x-axis "Area (square metres)" [40, 50, 60, 70, 80]
    y-axis "Quote (10,000 yuan)" 70 --> 180
    line [84,104,124,149,174]
    line [74,99,124,149,174]
```

At the left, the upper line keeps the zeroing rule and the lower one lets negatives through. At 60 square metres the lines meet and then overlap. If you test only the 70- and 80-square-metre homes, a missing zeroing step will slip through.

**Try it before opening the answer.** Move the threshold to 65 and set the surcharge to 10,000 yuan per square metre. Keep the base rate and the fixed charge. Quote for 60, 65 and 70 square metres. Would you need to reprint the 50-square-metre card?

<details><summary>Check the quotes with the new threshold</summary>

The excess areas are 0, 0 and 5. The quotes, in units of 10,000 yuan, are 124, 134 and 149. At 50 square metres the quote stays at 104. The 70 result happens to match the old agreement, but the 65 result changes. The old agreement would give 136.5. Testing the two rules on the 70 card alone cannot tell you which is in use.
</details>

## Common misconceptions

**“A few more boxes that multiply and add will make the line bend.”** Let the first box multiply the area by 3 and add 1. Let the second multiply that result by 2 and add 4. Together they simply multiply the original area by 6 and add 6. Every extra square metre adds the same amount from start to finish. Joining many such boxes in sequence, or putting them on parallel branches and adding their results, leaves that limitation in place.

**“If the line bends, it must describe the market accurately.”** People wrote 60 and 5,000 yuan into the rule, so the graph bends as specified. Actual sales data is needed to test that shape. Getting all five practice cards right shows only that the implementation reproduces the agreement on those five cards.

## Going further · How much of a negative value should pass?

Call the input to an [activation function](../../appendix/glossary.md#term-activation-function) z. We can write [ReLU](../../appendix/glossary.md#term-relu) as max(0, z), meaning whichever is larger, 0 or z. To the left of 60 the surcharge stays at zero. On the right it increases with area. Once an operation has different slopes in different places, the adjustable coefficients before and after it can combine to form different shapes. Placement matters. If we zeroed negatives only at the final quote, all prices in our range would already be positive and nothing would change.

**Expert perspective.** If a unit receives a negative value for every [training](../../appendix/glossary.md#term-training) [example](../../appendix/glossary.md#term-example) on hand, both the output of this branch and its local rate of change with respect to the input are zero. The signal sent back along that branch can stay at zero for a long time. Some designs keep a shallow slope on the negative side, for example by multiplying negative values by 0.01 and copying positive ones. This lets a little change pass back even in the negative region. On our price sheet that choice would give homes below 60 square metres a negative surcharge, changing the agreement. A property that makes [training](../../appendix/glossary.md#term-training) easier must be considered alongside what the output means in practice.

At the bend itself, where z is zero, the slope is 0 from the left and 1 from the right. The ordinary [derivative](../../appendix/glossary.md#term-derivative) does not exist there. Differentiation software needs a convention for the backward calculation. The particular value it returns tells you nothing about whether the mathematical slopes from the two sides agree. Distinguish the bend in the arithmetic from the tool's convention when reading a [gradient](../../appendix/glossary.md#term-gradient). [Activation functions in Dive into Deep Learning](https://d2l.ai/chapter_multilayer-perceptrons/mlp.html) · [PyTorch's ReLU definition](https://docs.pytorch.org/docs/stable/generated/torch.nn.ReLU.html)

## Before you turn the page

<details><summary>① At 58 square metres under the original rule, where does a negative value appear, and where does it disappear?</summary>

58 minus 60 gives −2, an intermediate value on the excess-area branch. After [ReLU](../../appendix/glossary.md#term-relu) it is zero. The base price is still 116 in units of 10,000 yuan. Add the fixed 4 for a quote of 120.
</details>

<details><summary>② Can three cards reveal the bend?</summary>

It depends on where you place them. Cards 50, 60 and 70 span the threshold, and the two equal steps give different price increases. Choose only 70, 80 and 90 and all three are on the same side. A straight line fits them perfectly, so they cannot reveal the bend near 60.
</details>

<details><summary>③ Two colleagues quote the same price for 70 square metres. How should you choose the next card?</summary>

Find the interval where their rules differ. If one charges an extra 5,000 yuan per square metre above 60 and the other charges 10,000 above 65, choose an area near 65. You can also write down and compare their intermediate excess areas.
</details>

**Chapter terms** · [activation function](../../appendix/glossary.md#term-activation-function) · [ReLU](../../appendix/glossary.md#term-relu)

[← Chapter 23 · What do the two middle cells in a price estimator do?](04-01-neurons.md) · [Glossary](../../appendix/glossary.md) · [Contents](../../README.md) · [Chapter 25 · The quote is two yuan too high. Which numbers should we trace back? →](04-03-backprop.md)
