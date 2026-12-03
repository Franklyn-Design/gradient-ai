# Chapter 16 · Which Two Character Cards Are Closest?

[Contents](../../README.md) | [← Part 3 guide](../00-guide/part-3.md)

**Difficulty ⭐⭐☆☆☆ · About 7 minutes. All you need is paper and a pencil.**

“Find me someone like A.” The book club has made three character cards for a rehearsal. All three characters are fictional. Their cards record just height, weight, and age. Are you looking for a stand-in with a similar build, or a classmate about the same age in the story? The request leaves that open. A computer needs you to give “like A” a meaning it can calculate.

<a id="person-vector"></a>
## Keep the column headings with the numbers

| Card | Height (cm) | Weight (kg) | Age (years) |
|---|---:|---:|---:|
| A | 170 | 60 | 30 |
| B | 173 | 64 | 30 |
| C | 170 | 60 | 36 |

Copy A as a sequence of numbers. Write 170 first, then 60, then 30. As long as everyone agrees that the first position holds centimeters, the second kilograms, and the third years, you can read (170, 60, 30) and reconstruct the card. A sequence of numbers in a fixed order that you can use in calculations one position at a time is called a **[vector](../../appendix/glossary.md#term-vector)**. The first entry, 170, is the card's first coordinate. Count how many entries you need for one card. Here each has three, so these vectors are three-dimensional.

Imagine getting a form with no column headings. The first box now asks for age. If you line up the new form's first box with height on the old one and subtract, the result loses its original meaning. The form illustrates how we assign meaning to a position. When a computer learns to represent text, we can often explain how to compare two sequences of numbers, even when we can hardly ever label each position as neatly as “the third box is age.”

<a id="measuring-distance"></a>
## Decide how to measure distance

Try a rule you can use by hand. At each position, subtract one card's number from the other's. Square each of the three differences, add the squares, and take the square root. Taking a square root asks “Which nonnegative number, multiplied by itself, gives this sum?” Start with two columns. On graph paper, go 3 squares right and 4 squares up. A line from start to finish forms the hypotenuse of a right triangle. The squares of the two shorter sides add to 25, so the hypotenuse is 5 squares long. When the third coordinate differs too, add its squared difference before taking the square root. The resulting length measures distance in the space formed by all three coordinates. On our three-entry cards, this gives the **[Euclidean distance](../../appendix/glossary.md#term-euclidean-distance)** in these coordinates.

Try A and B. The height difference is 3, the weight difference 4, and the age difference 0. Squaring gives 9, 16, and 0, which add to 25. Since 5 times 5 equals 25, the numerical distance is 5. A and C differ only in age, so their distance works out to 6. Under this rule B ranks ahead of C. If the question is simply “Who's the same age as A?”, you only need one entry.

```mermaid
flowchart LR
 A["Line up A and B under the same headings"] --> B["Sizes of the differences: 3, 4, 0"]
 B --> C["Square each and add: 9 + 16 + 0"]
 C --> D["Take the square root of 25: the distance score is 5"]
```

The arithmetic gives us a distance score in our chosen coordinates. Writing “A and B are 5 centimeters apart” would give it the wrong unit, since weight and age also enter the score.

## Why can a change of ruler reverse the ranking?

Rewrite the heights on all three cards in millimeters and leave the other two columns alone. Make a prediction first. Nobody grew taller. Could the answer to “Who's closer to A?” change?

A and B now have heights of 1700 and 1730, a difference of 30. Apply exactly the same rule and the sum of squares becomes 900 plus 16, or 916. Its square root is greater than 30. A and C still have the same height, so their distance is still 6. Now C ranks first. You can compare the scores without finding the exact square root of 916. If the formula in the software documentation looks unfamiliar, find the inputs u and v. Each holds the numbers for one person. When all entries count equally, the tool calculates distance the way we did, by squaring the differences, adding them, and taking the square root. [SciPy's Euclidean distance documentation](https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.distance.euclidean.html)

To keep the original centimeter-based rule, divide millimeters by 10 before calculating, or count each 10 millimeters of height difference as one unit. A difference of 30 millimeters still counts as three units, and the sum of squares returns to 25. If you want differences in age to count more heavily, say so explicitly and check how well the new ranking serves the rehearsal.

## Try it yourself · Can you find a tie?

Add card D, (173, 60, 34). Under the original rule, compare A with D. Their heights differ by 3, their ages by 4, and their weights match. Write down the sum of squares and the distance. Rank B, C, and D by distance from A. If two tie, do you need to invent a winner?

<details><summary>Check the ranking</summary>

For A and D the sum of squares is 25, and the distance is 5. B and D tie at 5, followed by C at 6. Differences in different positions can produce the same total score. If the stage manager needs the closest match in age, state that requirement separately. The total score alone cannot break this tie.
</details>

## Common misconceptions

**“The closest match must be the best person to play the same role.”** A and B are close under the original rule, but the cards say nothing about costume sizes, lines, or character descriptions. If the role requires the same age, filtering by age first is simpler than explaining a mixed score afterward.

**“More decimal places make the comparison more reliable.”** Working out three more decimal places of the square root of 916 will neither convert millimeters back to centimeters nor tell you how much age should count. Record the order, units, and scoring rule for each column before deciding how many decimal places to keep.

## Going further · Can text go into a table like this?

If a method maps each passage to a sequence of numbers of the same length, you can define how to compare those sequences. An [embedding](../../appendix/glossary.md#term-embedding) is one such representation. The material and objective used in [training](../../appendix/glossary.md#term-training), and the distance or similarity measure used afterward, all affect which neighbors you find. For example, closeness learned from books borrowed together is more likely to reflect readers' borrowing habits than the subjects the books cover. Choose a few pairs you already expect to be close or far apart and see whether the neighbors you retrieve suit your purpose.

People chose the three fields on these character cards. Choose a different set of fields for the same person and you get a different representation. When you say “two [vectors](../../appendix/glossary.md#term-vector) are close,” specify both the representation and the measurement rule. The score alone cannot settle how similar the characters are overall.

**Expert perspective.** Change the question to “Who could borrow A's costume?” Age may be irrelevant. Even two people of the same height and weight may have different shoulder widths. Use a few actual costume fittings as references and check whether the top-ranked characters meet your criteria. Finer distance calculations cannot recover an important clue missing from the representation. You can test a text representation the same way. Check its nearest neighbors against examples from the intended task and record which high-ranking results don't fit. [Google's explanation of embedding spaces and closeness](https://developers.google.com/machine-learning/crash-course/embeddings/embedding-space)

## Recap and self-check

Keep the headings so you can interpret each position. Agree on scales so someone else can reproduce your answer to “Who's closest?” Turning the cards into numbers is the first step. Deciding which questions those numbers can answer is the second.

<details><summary>① All three cards move age to the first position, height to the second, and weight to the third. Does the ranking change?</summary>

The units and scoring rule stay the same. Only the order in which you add the three squared differences changes, so the ranking stays the same. Rearrange only A and you'd subtract B's height from A's age, losing the original meaning.
</details>

<details><summary>② If you look only at age, the distance between A and B is zero. Are the cards identical?</summary>

Only the ages match. Put height and weight back, and the two other entries still differ.
</details>

<details><summary>③ If every ten centimeters of height difference should count as one unit, how large is that unit in millimeters?</summary>

One unit is 100 millimeters. The same physical difference then counts for the same number of units on both scales.
</details>

**Chapter terms** · [Vector](../../appendix/glossary.md#term-vector) · [Euclidean distance](../../appendix/glossary.md#term-euclidean-distance)

[← Part 3 guide](../00-guide/part-3.md) | [Glossary](../../appendix/glossary.md) | [Contents](../../README.md) | [Chapter 17 · How Many Handouts Does Each Room Need? →](03-02-matrix-multiplication.md)
