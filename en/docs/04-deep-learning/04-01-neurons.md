# Chapter 23 · What do the two middle cells in a price estimator do?

[Contents](../../README.md) · [← Part IV introduction](../00-guide/part-4.md)

**Difficulty ⭐⭐☆☆☆ · About 9 minutes.** Draw four boxes on paper for the original floor area, two intermediate results and the final quote. By the end you can work from left to right to price a home, or start with a wrong quote and trace it back to a box.

You inherit a price sheet for a classroom exercise. The old rule was 20,000 yuan per square metre plus 40,000 yuan per home. The new rule adds one sentence. “For the part of the floor area above 60 square metres, charge an extra 5,000 yuan per square metre.” A colleague changes the unit price from 20,000 to 25,000 yuan. Try a 50-square-metre home. None of its area exceeds the threshold, yet its price has gone up by 250,000 yuan.

A single unit-price dial struggles to express “charge extra only on the excess.” Add a box in the middle of the sheet to measure the area that actually exceeds the threshold. The final box can then charge for exactly that area. This price sheet illustrates how to connect calculations. To find out whether actual house prices change slope around 60 square metres, you would need sales data.

## Work out the two areas first

It's easy to lose track of units, so write them on each box. Write the original area in the leftmost box. Copy the area, still in square metres, into box A to its right. In box B, to the right of A, subtract 60 from the original area. Write 0 if the result is negative. Otherwise copy the result. B is also in square metres. The price now has two inputs. Charge 20,000 yuan per square metre of A and an extra 5,000 yuan per square metre of B, then add 40,000 yuan per home.

| Original area | A, total area | B, area above 60 | Final quote (10,000 yuan) |
|---:|---:|---:|---:|
| 50 | 50 | 0 | 2 × 50 + 0.5 × 0 + 4 = 104 |
| 60 | 60 | 0 | 2 × 60 + 0.5 × 0 + 4 = 124 |
| 70 | 70 | 10 | 2 × 70 + 0.5 × 10 + 4 = 149 |

Why does the 70 row charge the base rate on all 70 square metres and then charge again on 10 of them? The new rule adds a surcharge on that slice. Separating the base price and the surcharge saves us from writing two complete price lists. Pause at 60. B is exactly zero, so the home right on the boundary pays no surcharge.

```mermaid
flowchart LR
 X["Original area 70"] --> A["A turns negatives into zero, giving 70"]
 X --> B["B subtracts 60 and turns negatives into zero, giving 10"]
 A -->|20,000 yuan per square metre| Y["Add both amounts and 40,000 yuan for a quote of 1,490,000 yuan"]
 B -->|Extra 5,000 yuan per square metre| Y
```

## What dials are inside a box?

<a id="unit"></a>
Take box B. Multiply the input area by 1, then add −60. For its output, turn a negative result into zero and pass any other result through. The [adjustable multiplier](../../appendix/glossary.md#term-weight) on an input is its **[weight](../../appendix/glossary.md#term-weight)**. The [adjustable number added separately](../../appendix/glossary.md#term-bias) to the sum is the **[bias](../../appendix/glossary.md#term-bias)**. In B the two numbers are 1 and −60. Here “bias” simply names that added term. It says nothing about whether a quote is too high.

A common kind of **[artificial neuron](../../appendix/glossary.md#term-artificial-neuron)** does exactly this. It receives numbers, multiplies each by its own coefficient, adds up the products and an extra number, then applies a rule to produce the output. You can connect this [computational unit](../../appendix/glossary.md#term-artificial-neuron) to others. The name brings the brain to mind, but each box here can be described in a few lines of arithmetic. It has no consciousness, and the name alone tells us little about how a real nerve cell works.

Build A the same way. Multiply the area by 1, add 0 and turn negatives into zero. Our areas are already nonnegative, so A copies the input. The final quote box has two inputs. Multiply A by 2 and B by 0.5, add the products, then add 4. This box outputs its result directly. When you meet a new unit, first find its inputs, then work out what it calculates and returns. Finally count its adjustable dials.

## When do boxes form a layer?

<a id="layer"></a>
The area goes to A and B at the same time. Neither waits for the other. They send their two results to the price box. Connect units according to how data passes between them and you have a very small [neural network](../../appendix/glossary.md#term-neural-network). The row containing A and B, between the input and the final quote, is a **[hidden layer](../../appendix/glossary.md#term-hidden-layer)**. “Hidden” describes [its position in the middle](../../appendix/glossary.md#term-hidden-layer). In a program you build, you can print both values and check them.

Two questions arise. “Given these settings and this area, what is the price?” Follow the arrows from left to right. “Given many actual sales, where should we set the dials?” Compare the quotes with sale prices, score the errors, and use [training](../../appendix/glossary.md#term-training) to adjust the [parameters](../../appendix/glossary.md#term-parameter). To make every step checkable, this chapter sets numbers such as 1, −60, 2, 0.5 and 4 by hand. A lucky match on one home tells you nothing about whether the settings were learned from sales records. [Revisit the adjustments in Chapter 11.](../02-learning/02-04-gradient-descent.md)

## Try it · Trace an underquote

Your next practice card says 80 square metres. The person beside you quotes 1,640,000 yuan and says they checked twice. Write down A, then B, then the total. If your answer differs, find a mistake that would give exactly 164 in units of 10,000 yuan. Can you find a different mistake that would look identical on the final price sheet?

<details><summary>Open the two boxes and check</summary>

A should be 80 and B should be 20. In units of 10,000 yuan, the base price is 160 and the surcharge is 10. Add 4 to get **174**, or **1,740,000 yuan**. Enter 0 in B by mistake and the quote loses 10. Enter 20 correctly but set B's multiplier to 0 in the final box, and the quote still comes out at 164. Inspect B's actual output, then its multiplier in the last box, to tell the two cases apart. A wrong total alone cannot do that.
</details>

## Common misconceptions

**“Adding a layer means the estimator has learned to set prices.”** Connections between layers determine which calculations are possible. To price real homes, the values still have to stand up to [training](../../appendix/glossary.md#term-training) and tests on new homes. Our paper worksheet only needs to implement the given agreement correctly.

**“Every intermediate box must have an everyday name.”** We can call these boxes “total area” and “excess area” because we designed them to do those particular jobs. Intermediate values in a large network may work together. Different divisions of labour inside the network can give the same output.

## Going further · Erase one rule in the middle

Erase “turn negatives into zero” from both boxes. For area x, the first box now returns x directly and the second returns x−60. The final quote becomes 2x + 0.5(x−60) + 4, which simplifies to 2.5x−26. You still see two layers on the page, but a single straight line can replace them. Try 50 square metres. The new calculation charges 99 in units of 10,000 yuan instead of the agreed 104. At 70 it still happens to give 149. Testing only a large home would miss the error. [Multilayer perceptrons in Dive into Deep Learning](https://d2l.ai/chapter_multilayer-perceptrons/mlp.html)

**Expert perspective.** Even with the zeroing rule, the [parameters](../../appendix/glossary.md#term-parameter) can have more than one interpretation. Change B to double the area, subtract 120 and then turn negatives into zero. At the same time, change its coefficient in the final layer from 0.5 to 0.25. At 70 square metres its intermediate value rises from 10 to 20, but its contribution stays at 50,000 yuan. Multiplying by positive 2 before zeroing negatives gives the same result as zeroing them first and then doubling. The replacement therefore produces identical quotes for every allowed area. These are two concrete, equivalent constructions. Without knowing how the intermediate values are measured, the final outputs alone cannot tell you how much “importance” a particular dial represents.

## Before you turn the page

<details><summary>① At 90 square metres, what do the two boxes give, and what is the final quote?</summary>

A is 90 and B is 30. In units of 10,000 yuan, 180 + 15 + 4 = 199.
</details>

<details><summary>② To move the surcharge threshold to 65 square metres, which dial would you look for first?</summary>

Find the separate number added in B and replace −60 with −65. Leave the other settings in place. Test B on area cards marked 60, 65 and 70. It should give 0, 0 and 5.
</details>

<details><summary>③ Why is a correct quote for 70 square metres too little evidence that the program implements the whole agreement?</summary>

Different internal rules can agree on one input. At least test both sides of the boundary and the boundary itself. If needed, lay out the intermediate results and compare them.
</details>

**Chapter terms** · [artificial neuron](../../appendix/glossary.md#term-artificial-neuron) · [weight](../../appendix/glossary.md#term-weight) · [bias](../../appendix/glossary.md#term-bias) · [hidden layer](../../appendix/glossary.md#term-hidden-layer) · [neural network](../../appendix/glossary.md#term-neural-network)

[← Part IV introduction](../00-guide/part-4.md) · [Glossary](../../appendix/glossary.md) · [Contents](../../README.md) · [Chapter 24 · What happens if we erase the rule that turns negative numbers into zero? →](04-02-activation.md)
