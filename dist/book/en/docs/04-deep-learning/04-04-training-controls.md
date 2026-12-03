# Chapter 26 · How can two people practise on the same four stock orders and drift apart?

[Contents](../../README.md) · [← Chapter 25 · The quote is two yuan too high. Which numbers should we trace back?](04-03-backprop.md)

**Difficulty ⭐⭐⭐☆☆ · About 11 minutes.** Get a pencil and paper. Leave one column for the settings before each update and another for the score afterwards. By the end you can work through two updates yourself and explain how to use an input whose scale has changed.

A lunch shop asks you to stock paper bags for tomorrow. Your assistant has four old orders to practise on. It starts with “two bags per lunch box, plus a few extra per order.” At first it underestimates every order. It follows the error's direction, adds a few bags and gets closer. A colleague tries next. They also move towards “more bags,” yet end up farther off than at the start. Same orders, same direction. How far did each person move in a single step?

## Agree on a score, then try two step sizes

Spread the four practice orders on the table. You know the number of lunch boxes before service. The actual number of bags used is the answer you can check after packing. Allow fractional estimates for the arithmetic. We'll leave the final whole-number stocking decision for later.

| Old order | Lunch boxes | Bags actually used | Initial estimate (two per box) | Initial shortfall |
|---|---:|---:|---:|---:|
| A | 1 | 3 | 2 | 1 |
| B | 1 | 5 | 2 | 3 |
| C | 3 | 7 | 6 | 1 |
| D | 3 | 9 | 6 | 3 |

Even the same number of boxes can use different numbers of bags. This simple rule cannot get all four orders right. For each order, square the estimate minus the actual number and divide by two. Then average across the four orders. The current score is (1 + 9 + 1 + 9) ÷ 8 = 2.5. Lower is better.

Fix the two bags per box. Adjust only the extra bags per order, starting from zero. All four estimates are low. With the [half-squared error score from the previous chapter](04-03-backprop.md), the local slope for this shared extra amount on each order equals its estimate minus its actual bag count. The four values −1, −3, −1 and −3 average to −2. That tells the computer to increase the extra amount, but by how much? The [learning rate](../../appendix/glossary.md#term-learning-rate) sets the step size. Subtract the [learning rate](../../appendix/glossary.md#term-learning-rate) times the slope from the old setting. Try two rates, each starting at zero.

| [Learning rate](../../appendix/glossary.md#term-learning-rate) | New extra bags per order | Errors in order (estimate minus actual) | New score |
|---:|---:|---|---:|
| 0.5 | 1 | 0, −2, 0, −2 | 1 |
| 3 | 6 | 5, 3, 5, 3 | 8.5 |

Check the signs in the first row. 0 − 0.5 × (−2) = 1. The slope is negative, so subtracting a negative number from zero increases the extra amount. Both trials move in the right direction, but the second overshoots. Try 0.01 from zero and you would add just 0.02 bags. The direction is still right, but you are far from a good setting. When choosing a step size, consider both the drop in one step and how far you can get in the number of calculations you can afford.

## How many orders per handful? How many passes through the stack?

With millions of orders, reading every one before each adjustment could take a long time even for the first step. The group used together to estimate a slope is a [batch](../../appendix/glossary.md#term-batch). Split our four orders into A and C, then B and D. At the original settings, what slope does each group give? A and C both fall short by 1, giving an average of −1. B and D both fall short by 3, giving −3. Each group saw different customers. If you calculate both slopes **at the same setting of zero extra bags** and then average them, the equal-sized groups recover the overall slope of −2.

During [training](../../appendix/glossary.md#term-training), you may already have updated the setting after the first group. At a [learning rate](../../appendix/glossary.md#term-learning-rate) of 0.5, A and C move the extra amount from 0 to 0.5. B and D now fall short by 2.5 each, so their update moves it from 0.5 to 1.75. The second slope has changed to −2.5. Once you've used both groups, each order has been seen once. That's one [epoch](../../appendix/glossary.md#term-epoch). With a [batch](../../appendix/glossary.md#term-batch) size of two and one update per batch, this epoch contains two updates. If all four orders formed one batch, the epoch would contain one update. “We trained for ten epochs” tells you roughly how many passes you made. To compare experiments, also record the batch size, number of updates and how the orders were grouped.

With a very small group, the particular order you draw can strongly influence your direction. A group of orders all of one kind can push the error to one side too. These old orders can be rearranged freely, so you could shuffle them before grouping each epoch. To test a forecast for Friday, use Monday through Thursday to settle on a method. At order time on Friday, predict using only information then available. Score the prediction once actual usage is known. Giving the computer Friday's actual usage in advance would leak the answer.

## Is a more sensitive dial worth a small gain on old orders?

Now let the bags-per-box setting vary and compare two possible rules. Plan A allows 2 bags per box and 2 extra per order. Its four estimates are 4, 4, 8 and 8, with an original score of 0.5. Plan B allows 1 bag per box and 4 extra per order. Its estimates are 5, 5, 7 and 7, scoring 1. Plan A leads on the four old orders, but its estimates also change more when the box count changes. If we deliberately prefer a rule that responds more gently to the input, we can make a larger coefficient carry a cost in the [training](../../appendix/glossary.md#term-training) score.

<a id="penalty"></a>

Add 0.2 times the square of the per-box coefficient to the original score. This time, leave the extra-per-order amount unpenalised. Plan A scores 0.5 + 0.2 × 4 = 1.3 overall. Plan B scores 1 + 0.2 × 1 = 1.2. Their ranking reverses. Introducing a constraint or preference when learning, to influence how the [model](../../appendix/glossary.md#term-model) fits the [training](../../appendix/glossary.md#term-training) data, is called **[regularization](../../appendix/glossary.md#term-regularization)**. Here 0.2 sets the strength of the [penalty](../../appendix/glossary.md#term-regularization) on paper. In practice, use a separate [validation set](../../appendix/glossary.md#term-validation-set) that did not take part in fitting to see whether this preference helps. The penalised score of 1.2 does not show that plan B makes smaller ordinary prediction errors on new customers.

## Same boxes, different scale

<a id="scale"></a>

If one input column counts boxes and another typically contains much larger numbers, their two dials may require very different adjustment scales. Changing input values to an agreed range or scale is often called **[normalization](../../appendix/glossary.md#term-normalization)** in data preprocessing. Books and software use the [term](../../appendix/glossary.md#term-normalization) in different ways. When you put it into practice, write down the actual transformation.

<a id="standard"></a>

Here we'll use **[standardization](../../appendix/glossary.md#term-standardization)**. This [transformation](../../appendix/glossary.md#term-standardization) subtracts the mean of the column in the [training](../../appendix/glossary.md#term-training) data, then divides by its standard deviation. The standard deviation measures how far numbers typically lie from the centre. Here we treat the [training](../../appendix/glossary.md#term-training) table as the population, average the squared deviations and take the square root. The four counts 1, 1, 3 and 3 have centre 2, and each is exactly 1 away, so the standard deviation is 1. One box becomes −1 and three boxes become +1. If a future order contains 4 boxes, apply the old centre and scale to get +2. Unlike mapping the smallest and largest values into a fixed interval, this transformation does not require every result to lie between −1 and +1.

We can express the same predictions on the new scale. “Box count times 2 plus 2” originally gave 4 or 8. Using the centred count, write “new value times 2 plus 6” and you still get 4 or 8. Keep the old extra amount after changing scales and you introduce an error. Fitting, validation and use in production must share the transformation calculated from the [training](../../appendix/glossary.md#term-training) data. If a [training](../../appendix/glossary.md#term-training) column never changes, its standard deviation is zero. Handle the constant column or use a tool that handles a zero scale. [scikit-learn's StandardScaler documentation](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.StandardScaler.html)

```mermaid
flowchart LR
    A["Use old training orders to establish the input scale"] --> B["Take a batch of orders"]
    B --> C["Calculate batch error and add any agreed penalty"]
    C --> D["Update using the learning rate"]
    D --> Q{"Any batches left in this epoch?"}
    Q -->|Yes| B
    Q -->|No| E["Finish the epoch and check separate validation orders"]
```

## Try it · Fill in what's missing from a training record

A colleague's note reads, “Used four orders for two epochs. Score decreased.” Can you tell how many updates they made? Try again if they tell you there were two orders per batch, one update per batch and all four orders were seen exactly once each epoch. Now pick a number from the two-batch example to show why replacing two small-batch updates with one large-batch update changes the setting you reach.

<details><summary>Check the record of updates</summary>

Two epochs alone cannot tell you. With two orders per batch and one update per batch, there are two updates per epoch and four altogether. From zero extra bags, updating on two successive batches gives 1.75. Using all four orders together gives one slope of −2. A [learning rate](../../appendix/glossary.md#term-learning-rate) of 0.5 stops the extra amount at 1. Even after seeing the same orders, the settings can follow different paths.
</details>

## Common misconceptions

**“With a bigger [batch](../../appendix/glossary.md#term-batch), each example will be memorised better.”** A larger [batch](../../appendix/glossary.md#term-batch) changes how much data goes into each slope estimate and how many updates happen in an epoch. To see whether the system has merely memorised the old examples, check its performance on other orders.

**“Rescaling the inputs already penalises complicated rules.”** Rescaling changes how you represent the numbers. A penalty changes the objective used to choose the [parameters](../../appendix/glossary.md#term-parameter). Each experiment above changed only one thing so we could see why the ranking changed.

## Going further · What happens when you use both techniques?

Suppose the same contribution per box is now quoted per hundred boxes. The numerical input shrinks by a factor of one hundred. To keep the same output, the coefficient per new unit must grow by a factor of one hundred. Penalise its square as before and the penalty grows ten thousandfold. **Expert perspective.** Even if two reports specify the same penalty strength, check the units of the [features](../../appendix/glossary.md#term-feature), whether the error is summed or averaged, and which [parameters](../../appendix/glossary.md#term-parameter) receive the penalty. Align the prediction task and [validation set](../../appendix/glossary.md#term-validation-set) before comparing coefficients. Record the definition of the [training](../../appendix/glossary.md#term-training) loss, the number of updates per epoch and the validation error separately so you can tell where a change took effect. [Weight decay in Dive into Deep Learning](https://d2l.ai/chapter_linear-regression/weight-decay.html) · [Minibatch stochastic gradient descent in Dive into Deep Learning](https://github.com/d2l-ai/d2l-en/blob/23d7a5aecceee57d1292c56e90cce307f183bb0a/chapter_optimization/minibatch-sgd.md)

## Before you turn the page

<details><summary>① Use B and D first, then A and C, still with a [learning rate](../../appendix/glossary.md#term-learning-rate) of 0.5. Where does the extra amount end up?</summary>

It goes from 0 to 1.5 first. A and C used to fall short by 1 and now overshoot by 0.5, giving an average slope of +0.5. Subtract 0.25 in the next step to finish at 1.25. The order can change the result even within one epoch using the same four orders.
</details>

<details><summary>② Next week an order comes in for 4 boxes. Can we use that order to calculate a new mean?</summary>

Use the centre of 2 and scale of 1 saved during [training](../../appendix/glossary.md#term-training). The result is +2. Change the centre on the spot and the learned dials will receive numbers with a different meaning.
</details>

<details><summary>③ Plan B has the lower penalised score. Can we conclude it will waste fewer bags in the future?</summary>

No. Compare the plans on held-out orders using the measure that matters to the shop. If overstocking and understocking have different costs, reflect that difference in the evaluation.
</details>

**Chapter terms** · [regularization](../../appendix/glossary.md#term-regularization) · [normalization](../../appendix/glossary.md#term-normalization) · [standardization](../../appendix/glossary.md#term-standardization)

[← Chapter 25 · The quote is two yuan too high. Which numbers should we trace back?](04-03-backprop.md) · [Glossary](../../appendix/glossary.md) · [Contents](../../README.md) · [Chapter 27 · How does a sliding window find the edge of a label? →](04-05-convolution.md)
