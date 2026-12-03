# Chapter 25 · The quote is two yuan too high. Which numbers should we trace back?

[Contents](../../README.md) · [← Chapter 24 · What happens if we erase the rule that turns negative numbers into zero?](04-02-activation.md)

**Difficulty ⭐⭐⭐☆☆ · About 10 minutes.** Make four columns on paper for the original order, current quote (yuan), difference from the target (yuan) and error score (yuan squared). Changing one price will let you check every multiplier along the way.

A customer has a quote for seven yuan. The exercise calls for five. The company asks you to trace the extra two yuan to the step that produced them. Sales says it only copied the quantity. Accounts says it only multiplied by the unit price. Assign each team one yuan of the difference and neither team knows which way to turn a dial. Try a question you can answer on paper. If you turn up just one setting slightly, how much will the final error score rise? The answers for different settings can differ, and they need not add up to two yuan.

## Follow the order from the start

The order is for two identical gift packs. The quantity team converts packs into billable portions. At 1 portion per pack, it passes 2 portions to accounts. Accounts charges 3 yuan per portion and adds a fixed fee of 1 yuan, quoting 7 yuan. Fractional portions are allowed in this exercise. Imagine that a change in packaging makes a pack equivalent to 1.01 standard portions. This lets us ask what happens if we move a dial only a little. The numbers are chosen to make the algorithm visible.

The last box scores the result. Subtract the target price from the quote, square the difference, then take half. Seven yuan and five yuan differ by two yuan, so the error score is 2 × 2 ÷ 2 = 2. The difference is in yuan and the squared score is in yuan squared. Both happen to be written as 2 here. At a quote of eight yuan the difference would be three yuan and the score would be 4.5. Keep them in separate boxes so you can find the right starting point on the way back.

| Station | What goes in | What comes out |
|---|---|---|
| Quantity team | 2 packs at 1 portion per pack | 2 portions |
| Accounts | 2 portions at 3 yuan each, fixed fee of 1 yuan | 7 yuan |
| Scoring desk | Quote 7, target 5 | Difference 2 yuan, score 2 |

## Bring back the first message from the scoring desk

Leave all company dials alone. At the scoring desk only, try replacing the quote of 7 with 7.1. The score becomes 2.205. Divide the increase of 0.205 by the extra 0.1 yuan in the quote to get an average change of 2.05 per yuan. Try 7.01. The score becomes 2.02005 and the average change per yuan is 2.005. Now try going down from 7 to 6.99. The score becomes 1.98005. Divide the score change of −0.01995 by the price change of −0.01 to get 1.995. As we take smaller steps from either side, the average rate approaches 2. That is the local slope of the score with respect to the quote at a quote of 7. Send accounts a note. “A slight increase in the quote raises the score. The current rate is 2 score units per yuan of quoted price.” [Revisit measuring local slopes in Chapter 18.](../03-toolbox/03-03-derivatives.md)

Accounts reads the note and asks two questions. First, what if only the unit price changes? With 2 portions, the quote changes by twice the change in unit price. The unit-price change gets multiplied by 2 on its way to the quote and then by another 2 on its way to the score. Together these give **4**. Second, what if only the fixed fee changes? It is added directly to the quote, so the quote changes by the same amount. The multiplier through to the score is 1 × 2, or **2**. We moved one dial at a time.

Does the quantity team need a note too? Yes. It comes before accounts. Any small change in the number of billable portions changes the quote at a rate of 3, the unit price. Multiply by the scoring desk's 2 to get **6**. This note gives the rate of change of the score with respect to billable portions. Now the quantity team asks about the score with respect to portions per pack. With 2 packs in the order, the number of portions changes by twice the change in the conversion rate. At the conversion-rate box the answer is 6 × 2 = **12**.

## Why multiply? When should we add?

<a id="back"></a>

A small change first affects an intermediate value. That value in turn affects the final score. Multiply the local rates of change along one path to get the rate of change over the whole path. In calculus this is the **[chain rule](../../appendix/glossary.md#term-chain-rule)**. To apply the [rule](../../appendix/glossary.md#term-chain-rule) on a graph of connected steps, first compute forwards and record the intermediate values you'll need. Then work back from the final score to find each adjustable number's local effect. This [backward calculation](../../appendix/glossary.md#term-backpropagation) is called **[backpropagation](../../appendix/glossary.md#term-backpropagation)**. The company never needs to divide up a sum of money. Each station only needs its own calculation and the note from the station after it.

```mermaid
flowchart RL
    L["Error score"] -->|"Slope at the quote is 2"| Y["Quote 7 yuan"]
    Y -->|"Multiply by 2 portions to get 4"| W["Unit price"]
    Y -->|"Multiply by 1 to get 2"| B["Fixed fee"]
    Y -->|"Multiply by the unit price of 3 to get 6"| H["2 billable portions"]
    H -->|"Multiply by 2 actual packs to get 12"| A["Portions per pack"]
```

If a change reaches the result along two paths, add the two effects. On the same order, split the 3 yuan per portion into 1 yuan for materials and 2 for packing. Increasing the portions slightly increases both charges. The materials path brings back 1 × 2 = 2. The packing path brings back 2 × 2 = 4. At the portions box they still add up to 6. Keep only the last note to arrive and you lose the other part of the effect.

## Try it · Change one setting and check the numbers

Go back to the original unit price of 3 yuan. Lower only that price to 2.9 yuan. First use the slope of 4 to estimate how much the score should fall, then recalculate the order forwards. For an extra challenge, start again and use the same method to change portions per pack from 1 to 1.01.

<details><summary>Check the two independent trials</summary>

A unit-price decrease of 0.1 predicts a score decrease of 4 × 0.1 = 0.4. Recalculating gives a quote of 2 × 2.9 + 1 = 6.8. The score falls from 2 to 1.62, an actual decrease of 0.38. For the other trial, start from the original order. Charge 3 yuan for each of 2.02 portions and add 1 yuan to quote 7.06. The score is 2.06 × 2.06 ÷ 2 = 2.1218, up 0.1218. The local slope of 12 predicts a rise of 0.12. Both trials take small steps. The approximation cannot give an exact account of arbitrarily large changes.
</details>

## Common misconceptions

**“12 is bigger than 4, so the quantity team owes three times as much.”** The first slope is per unit change in portions per pack. The second is per unit change in price per portion. Change the billing units and the numbers will look different. These slopes describe sensitivity to particular dials at their current settings. They cannot divide up the two-yuan difference or tell us who caused a past error.

**“Once we trace backwards, the quote should have fallen.”** The original order still costs seven yuan. The backward pass has only written down three local slopes, 12, 4 and 2. Choosing which dial to move, in which direction and by how much is a later update. Arrange the three numbers in the order of their [parameters](../../appendix/glossary.md#term-parameter). Together they give the score's slope in each direction at the current [parameter](../../appendix/glossary.md#term-parameter) settings, its **[gradient](../../appendix/glossary.md#term-gradient)**.

## Going further · Why keep the values from the forward pass?

Let a be portions per pack, w the price per portion and b the fixed fee. The intermediate quantity is h = 2a, the quote is y = wh + b and the score is L = (y−5)²/2. For half the squared difference, the local slope is the difference itself. The number that comes back to y is therefore y−5. Differentiating with respect to w along the unit-price path needs the earlier h. Differentiating with respect to h along the portions path needs the earlier w. Even two paths in accounts can need different local values on the way back. [Forward propagation, backpropagation and computational graphs in Dive into Deep Learning](https://d2l.ai/chapter_multilayer-perceptrons/backprop.html)

If you change the price to 2.9 before working out all the notes, yet keep the slope of 2 from the old quote of 7, you mix numbers from two different orders. To calculate the full [gradient](../../appendix/glossary.md#term-gradient) for the original settings, finish all the calculations at those settings before updating them together. In this reverse mode, [PyTorch](../../appendix/glossary.md#term-pytorch), which you used in Chapter 21, records the operations it needs and saves intermediate values for the relevant backward steps. The command you ran then was doing this work. [Revisit the backward operation in Chapter 21.](../03-toolbox/03-06-autograd.md) · [PyTorch on computation graphs and saved intermediate values](https://docs.pytorch.org/docs/stable/notes/autograd.html)

**Expert perspective.** Calculate the error score forwards once, then go backwards once, and many dials can share the same returning note. The price is that some intermediate values from the forward pass must be stored until the backward pass has used them. If space is tight, keep only some results and recompute the intervening steps when needed. That costs time. If recomputation uses random choices or settings that can change, check that it actually reproduces the original step. Our little order has no randomness. Keeping the original pack count, conversion rate, unit price and fixed fee is enough to reproduce the quote. To reproduce the score, also keep the original target price. [PyTorch on checkpointing and random state](https://docs.pytorch.org/docs/stable/checkpoint)

## Before you turn the page

<details><summary>① Which 2 is in yuan and which 2 is in yuan squared?</summary>

The difference between 7 yuan and 5 yuan is 2 yuan. Square it and halve it for a loss score of 2 yuan squared. Change the quote from 7 to 8 and the two quantities become 3 and 4.5 respectively.
</details>

<details><summary>② If the slope with respect to portions is 6, why multiply by 2 again at the conversion rate?</summary>

The portions themselves equal 2 packs times the portions per pack. Changing the conversion rate changes the portions contributed by both packs, so you must include this multiplier. With a different number of packs, recalculate both the forward quote and the backward notes.
</details>

<details><summary>③ Can you add the unit-price and fixed-fee notes, 4 and 2, to get the slope with respect to portions?</summary>

You can add path contributions only when the same number affects the result through different routes. You can add the materials and packing contributions to the slope for portions. Unit price and fixed fee, though, are two different dials. The numbers in this example happen to match even though they come from different calculations.
</details>

**Chapter terms** · [backpropagation](../../appendix/glossary.md#term-backpropagation) · [chain rule](../../appendix/glossary.md#term-chain-rule)

[← Chapter 24 · What happens if we erase the rule that turns negative numbers into zero?](04-02-activation.md) · [Glossary](../../appendix/glossary.md) · [Contents](../../README.md) · [Chapter 26 · How can two people practise on the same four stock orders and drift apart? →](04-04-training-controls.md)
