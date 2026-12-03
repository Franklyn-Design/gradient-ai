# Chapter 8 · Cover the sale price. How close can you get?

[Contents](../../README.md) · [← Part 2 introduction](../00-guide/part-2.md)

**About 7 minutes.** Grab a sheet of paper. You'll use three past sales to choose a way to estimate prices, then try it on two cards you haven't seen. All the figures are made up for this exercise. Throughout the chapter, prices are in units of 10,000 yuan.

## Three sales and a blank price box

Three cards on the table show sales in the same neighborhood around the same time. On a fourth card, only the floor area is visible. People say a computer can “learn to estimate prices.” It's never been inside this home. What exactly has it learned?

| Sale card | Floor area (square meters) | Sale price (in 10,000 yuan) |
|---|---:|---:|
| A | 50 | 100 |
| B | 60 | 120 |
| C | 70 | 140 |

Imagine you're shadowing an appraiser for the first time. Your mentor hands you three completed cards and lets you try two methods. Tomorrow you'll check them on new cards. Past sales can help you decide how to guess next time. The cards don't tell you why each buyer offered that price. There's also a limit to the analogy. Your mentor may have seen how much light a home gets and which floor it's on. The computer in this chapter gets only one clue, the floor area.

## Compare two methods by the same measure

The easiest method is to **guess 120 for every home**. The second is almost as short. **Allow 2 per square meter.** Agree on how to choose before you start. For each method, find how far off it is on each of the three cards. Add those amounts and keep the method with the smaller total. Count both overestimates and underestimates as errors so they can't cancel each other out.

| Old card | Actual price | Guess 120 every time | Allow 2 per square meter |
|---|---:|---|---|
| 50 square meters | 100 | Guess 120, high by 20 | Guess 100, exactly right |
| 60 square meters | 120 | Guess 120, exactly right | Guess 120, exactly right |
| 70 square meters | 140 | Guess 120, low by 20 | Guess 140, exactly right |

The first method's errors add up to 40. The second got all three right. Circle the second one on your sheet. Put the old cards in a drawer. All you keep is one line, “Allow 2 per square meter.” That line is the **[model](../../appendix/glossary.md#term-model)** we chose, a method for turning a new input into an estimate.

We supplied the candidates and the scoring rule in advance. Which step did the computer do itself? It compared the candidates using past sale prices and decided which one to keep. Imagine that all three homes had sold for 120. The same procedure would have kept the first method. Change the evidence and the choice can change. That's the idea behind **[machine learning](../../appendix/glossary.md#term-machine-learning)**. Real systems can try many settings. Two are enough to see the choice happen on paper. If we'd written “2 per square meter” into the program from the start, multiplying by the area wouldn't have involved choosing anything from past sales.

```mermaid
flowchart LR
    A["Old cards show both area and sale price"] --> B["Try both methods"]
    B --> C["Use the agreed measure to keep the method with less error"]
    C --> D["Look only at the new area and write an estimate"]
    D --> E["Reveal the sale price and check the difference"]
```

## Cover the prices on two new cards

**Write both estimates down first.** Home D is 65 square meters. Home E is also 65 square meters. What price does your circled method give for each? Stick with it for now.

<details><summary>After writing your estimates, reveal the prices for D and E</summary>

You should have 130 on both lines. D sold for 128, so you were high by 2. E sold for 145, so you were low by 15. A method that sees only area receives two identical inputs and applies the same rule to both. The different sale prices should make you wonder what else the cards might have recorded. These two cards alone can't tell you the particular cause.
</details>

You just did two different jobs. Your paper estimator has one adjustable choice. It can quote a fixed price or calculate a price from area. Using three old cards to settle that choice completes **[training](../../appendix/glossary.md#term-training)** for this exercise. Once you've chosen the method, feeding in a new area to get an estimate is **[inference](../../appendix/glossary.md#term-inference)**. You see how it did on new homes only when the prices are revealed. [Chapter 12](02-05-fitting.md) adds another step. You'll build several methods first, then use another stack of cards to decide which one to adopt. Keep that stack separate. The ability to use a learned method on previously unseen examples is called **[generalization](../../appendix/glossary.md#term-generalization)**. A perfect score on the old cards is just one clue before you turn the new cards over.

## Try it · Would you change that line?

Ask a friend to hold on to card E. Suppose you've only seen D's price of 128. You're tempted to say, “Next time a home is 65 square meters, just write 128.” Set the two guesses for a 65-square-meter home side by side and check each against D and E. If you've seen the answers already, you can still use them to practice comparing. You'll need a truly unseen card to test a method you revised afterward.

<details><summary>Try both guesses on the cards</summary>

The old method overestimated D by 2 and underestimated E by 15. Guessing 128 cuts D's error to zero but puts E low by 17. Getting one card exactly right after the fact doesn't guarantee a better guess on the next one. If you used E's price to choose between the guesses, E helped make that choice too. Save a fresh card to test your final method.
</details>

## Common misconceptions

**“If it was exactly right on the old cards, it should be exactly right on the new ones.”** Think of the two 65-square-meter homes. Given only the area, the rule can't even tell them apart. To investigate the errors, you could record other known details, such as the month of sale and the floor, and check whether they actually help.

**“Bigger homes in the table sold for more, so adding a square meter must raise the price by 2.”** These are sales of different homes. The cards don't tell you what would happen to the same home if you added a square meter and held everything else constant. A relationship that helps with estimates can't by itself tell you the effect of a renovation.

## Go further · Can three old cards identify a unique rule?

Allow a third candidate. “For 50, 60 or 70 square meters, allow 2 per square meter. For anything else, guess 120.” It also gets all three old cards right. Yet its estimate for D is 120. Two methods happen to agree at three known areas. Their old scores can't tell you which will do better elsewhere. You need more suitable new examples, or you need to say which kind of method you prefer and why, before you look at the answers.

**An expert's perspective.** “Less error” always refers to a set of cards and a way of scoring them. Suppose a teaching display at the library shows only homes with whole-number areas, from the same neighborhood and month. To learn how your method handles small apartments in another city, get cards from that city. Tidy numbers make the steps easy to see and hide much of the variation you'd meet in practice. For more, look for `Prediction` and `Inference` in Chapter 2, Section 2.1.1 of *An Introduction to Statistical Learning*. The former asks, “About how much will this home sell for?” The latter asks, “Which conditions are related to price?” Even if area and price rise together, you need other evidence to say how much an extension would add to this home's price. [The authors' textbook and downloads](https://www.statlearning.com/)

## Recap and self-check

Keep the old examples, the criterion for choosing a rule and the unseen examples with hidden prices separate. Then you can say what was learned. You kept a method for estimating a price when given an area. New cards let you test it. Different prices for homes of the same size remind you what that method can't see.

<details><summary>① Someone sees the three floor areas but none of the sale prices. Can they pick a winner the way we did?</summary>

They can't calculate which method came closer to the actual prices. The old examples are missing the answers needed to check the estimates.
</details>

<details><summary>② Both methods got card B right. Does that make them equally good?</summary>

It's too early to say. Their errors differ on A and C. Compare all the old cards using the agreed criterion, then check the method on new cards that played no part in the choice.
</details>

<details><summary>③ E was underestimated by 15. Can we attribute that whole difference to the floor the home was on?</summary>

No. The floor isn't on the card, and there's no comparison that holds other conditions constant. All we can report is that this estimate was low by 15.
</details>

**Chapter terms** · [Training](../../appendix/glossary.md#term-training) · [Inference](../../appendix/glossary.md#term-inference) · [Generalization](../../appendix/glossary.md#term-generalization)

[← Part 2 introduction](../00-guide/part-2.md) · [Look up a term](../../appendix/glossary.md) · [Back to contents](../../README.md) · [Chapter 9 · Which column in the house-price table should you cover? →](02-02-rows-and-columns.md)
