# Chapter 10 · The estimator has two knobs. Where does the area go?

[Contents](../../README.md) · [Previous chapter · Which column in the house-price table should you cover?](02-02-rows-and-columns.md)

**About 7 minutes.** Prepare two house cards with different floor areas and two small sticky notes. By the end, you'll be able to explain why you can switch homes without learning all over again, and why adjusting one number changes the estimates for many homes.

## Put two sticky notes on the table

A colleague leaves a message. “Allow 2 per square meter, then add 10 to every estimate.” All prices in this paper exercise are in units of 10,000 yuan. You've just quoted a price for a 50-square-meter home when someone walks up with a 70-square-meter card. Which number changes? Which two stay on the table?

Write “2 per square meter” on one note and “add 10 to every estimate” on the other. Place the first home's area card underneath. Fifty lots of 2 come to 100. Add 10 for an estimate of 110. Remove the area card and replace it with 70 square meters. Leave both notes alone. This time you get 140, add 10 and quote 150. All the prices in this chapter were invented for the exercise.

The **[model](../../appendix/glossary.md#term-model)** here is the [pricing method](../../appendix/glossary.md#term-model) you've set up. Its structure says to calculate a price from area first, then add a fixed amount. The two numbers on the notes are its **[parameters](../../appendix/glossary.md#term-parameter)**, the [settings](../../appendix/glossary.md#term-parameter) you can adjust while learning and then use on many cards. Each home supplies its own [input clue](../../appendix/glossary.md#term-feature), the **[feature](../../appendix/glossary.md#term-feature)** called area. Price per square meter, the extra amount, and area are all written as numbers. The first two stay on the table. The area changes with the card in your hand.

## Picture a mixing desk

Imagine you're adjusting the microphone for a book club. When a new speaker takes the stage, the incoming voice changes, and the knobs on the mixing desk can stay where they are. Turn a knob, though, and even the same person reading the same sentence sounds different. The area card is like the incoming voice. The two numbers on the notes are like the settings on the desk.

The analogy has a limit. Sound controls often have names like “bass” or “volume,” and both our pricing knobs have simple names too. In a very large [model](../../appendix/glossary.md#term-model), the effect of one number often depends on many others. It can be hard to give each number an intuitive name.

## Turn one knob at a time

Back at the table, leave the first note at **2 per square meter**. Change the second from adding 10 everywhere to adding **0**. Try the same two area cards with the three settings below. Compare each row with that starting point.

| Estimator settings | Quote for 50 square meters | Quote for 70 square meters |
|---|---:|---:|
| Start at 2 per square meter and add 0 | 100 | 140 |
| Change only the fixed addition to 10 | 110 | 150 |
| Change only the price per square meter to 2.1, still adding 0 | 105 | 147 |

Read across to compare homes. Read down to compare quotes for one home under different settings. The second row raises both quotes by 10. The third adds just 0.1 per square meter. That adds up to 5 extra for 50 square meters and 7 extra for 70. You can see one knob raises everything equally. The other changes how much the estimate rises with each extra unit of area.

```mermaid
flowchart LR
    A["Replace this card for each home: floor area"] --> C["Calculate an amount from area"]
    B["Keep this setting: price per square meter"] --> C
    C --> E["Make the addition and quote the total"]
    D["Keep this setting: fixed amount to add"] --> E
```

During learning, you can try different settings on past sales and choose a pair using an agreed criterion. Once chosen, you can use the numbers to quote a price for a new home before anyone knows what it will sell for. That's how the estimator can carry past experience forward and still accept a new input. [The mathematics of the two settings in a linear estimator](https://developers.google.com/machine-learning/crash-course/linear-regression)

## Try it · Same quote, but which knob moved?

Write “2 per square meter, add 0” on set A's notes. For set B write “1 per square meter, add 60.” Try only the 60-square-meter home first. If the quotes agree, can you conclude that the groups use the same numbers? You also have cards for 50 and 70. Pick either one and try again.

<details><summary>Do the arithmetic, then see what the three cards tell you</summary>

For 60 square meters, A gives 120. B starts with 60 and adds 60, also giving 120. For 50 square meters, A gives 100 and B gives 110. For 70 square meters, they give 140 and 130 respectively. Either extra card makes these particular settings give different answers. To decide which estimates actual homes more accurately, you still have to reveal the sale prices. Seeing that the groups disagree won't tell you which is better.
</details>

## What should you picture when you see “7B”?

The paper estimator retains two adjustable numbers. If a [model](../../appendix/glossary.md#term-model) lists its **[parameter count](../../appendix/glossary.md#term-parameter-count)** as 7B, the B stands for billion, or one thousand million. A [count](../../appendix/glossary.md#term-parameter-count) of 7B is about **seven billion [parameters](../../appendix/glossary.md#term-parameter)**. Picture expanding the two boxes on your settings sheet to billions of boxes. Names often use rounded counts. Check the documentation for your particular version if you need an exact figure.

Counting the boxes tells you little about which questions their contents can answer. Seven billion numbers don't correspond to seven billion facts. There's no lookup table that points to one number responsible for “meeting-room key.” To compare two assistants on your own work, give them the same shift note and check which separates completed work from open tasks. To revisit how product descriptions count parameters, see [Chapter 4 on understanding a product introduction](../01-basics/01-04-product-claims.md).

## Common misconceptions

**“Changing the floor area means the estimator learned again.”** You've replaced only the input card. Both sticky notes are still the same. The result of your work is a fresh quote for another home. Learning in this example means comparing and adjusting the settings using the results of past sales.

**“We always add 10, so an empty lot must be worth 10.”** Put zero into the paper method and you do indeed get 10. But we've been discussing homes ranging from 50 to 70 square meters. An empty lot is a different kind of property. Being able to calculate a number doesn't establish that it's a defensible quote for an unexamined case.

## Go further · Does a bigger number have a bigger effect?

Change the area card's unit from one square meter to ten square meters. Write 5 for the 50-square-meter home. If you allow 20 per ten square meters and still add zero, the quote is still 100. The 70-square-meter card now reads 7 and still gets a quote of 140. The number on the sticky note changed from 2 to 20 with no change in quotes for the same homes. Before comparing the sizes of [parameters](../../appendix/glossary.md#term-parameter), check the units of the inputs they multiply.

**An expert's perspective.** It's easy to go wrong saying that a big number means an important clue. To see how much area affects this estimator's quote, fix both notes and give it two otherwise identical inputs differing by 10 square meters. Record the difference between the results. This shows how the pricing method responds to an input change. What a real home would sell for after an extension is a separate question requiring real-world evidence.

## Recap and self-check

Distinguish the three things on the table. The area card changes with the home, the two settings carry across homes, and the sequence of operations tells you how to combine them. Now when you see “how many [parameters](../../appendix/glossary.md#term-parameter),” you know what's being counted and what kinds of examples you still need for testing.

<details><summary>① A quote for the same 50-square-meter home rose from 100 to 110. Must someone have added a fixed 10?</summary>

Not necessarily. Leaving the fixed addition at zero and raising the price per square meter from 2 to 2.2 also gives 110. Testing another area can distinguish these candidates.
</details>

<details><summary>② You change homes and the area goes from 50 to 70. How can you show you didn't also change the estimator?</summary>

Record both settings and the order of operations first. Check each of them after swapping cards. With a changed input, the same settings can give a different result.
</details>

<details><summary>③ When you read 7B, what can you write down immediately, and what do you have to check separately?</summary>

Write “roughly seven billion [parameters](../../appendix/glossary.md#term-parameter).” To judge how well it handles a particular task, you still need that version's actual performance and the conditions of the test.
</details>

**Chapter terms** · [Model](../../appendix/glossary.md#term-model) · [Parameter](../../appendix/glossary.md#term-parameter) · [Parameter count](../../appendix/glossary.md#term-parameter-count)

[← Chapter 9 · Which column in the house-price table should you cover?](02-02-rows-and-columns.md) · [Look up a term](../../appendix/glossary.md) · [Back to contents](../../README.md) · [Chapter 11 · When the estimate is off, which way should you turn the knob? →](02-04-gradient-descent.md)
