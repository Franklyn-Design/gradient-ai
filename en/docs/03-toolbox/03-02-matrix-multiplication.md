# Chapter 17 · How Many Handouts Does Each Room Need?

[Contents](../../README.md) | [Previous · Which Two Character Cards Are Closest?](03-01-vectors.md)

**Difficulty ⭐⭐☆☆☆ · About 8 minutes. Have two sticky notes handy.** You're getting supplies ready for two rooms at the book club. The organizers tell you how many kits they've ordered. The print desk needs to know how many handouts, cards, and stickers to prepare. How can you connect the two tables so someone can check every column?

## Opening kits one item at a time takes too long

Room A orders two basic kits and one family kit. Room B orders one basic kit and three family kits. Each basic kit contains two handouts, one card, and no stickers. Each family kit has one handout, two cards, and three stickers. We can unpack the kits on paper before the event.

Start with Room A's handouts. Each of its two basic kits provides two, making four. One family kit provides one more, giving five. Explain the two steps to the person taking over. “For each kind of kit, multiply the number of kits by the handouts per kit. Then add the contributions from both kinds.” To count cards, follow the same steps using a different column.

## The first table holds orders and the second holds kit contents

<a id="order-matrix"></a>
Write each room's order as a row, with basic kits first and family kits second. Stack the two rows. A rectangular array of numbers arranged in rows and columns is called a **[matrix](../../appendix/glossary.md#term-matrix)**. This first one has two rows and two columns. We write its shape as 2 × 2, giving the number of rows first.

| Order | Basic kits | Family kits |
|---|---:|---:|
| Room A | 2 | 1 |
| Room B | 1 | 3 |

The second table has two rows and three columns, so its shape is 2 × 3. Each row says how many of each item go in **one** kit. A blank cell can be ambiguous. If you're certain there are no stickers, write 0.

| Contents per kit | Handouts | Cards | Stickers |
|---|---:|---:|---:|
| Basic kit | 2 | 1 | 0 |
| Family kit | 1 | 2 | 3 |

Think of each order as a request and the contents table as the storeroom's unpacking guide. That helps you remember which table to consult. Other matrices can hold other things. In a temperature table, for example, the rows could be dates, the columns cities, and a temperature in a cell could be negative. “How many kits the room ordered” is how to read this particular order table.

## Bring one row and one column together

<a id="multiplying-tables"></a>
Hold a finger on Room A's order row, (2, 1). On the contents table, cover the handouts and stickers so you see only the cards column. From top to bottom it reads (1, 2). Basic kits contribute 2 × 1 cards and family kits 1 × 2, for a total of **4 cards**. Each side of the multiplication sign has a meaning. The left number counts kits and the right number counts cards per kit. Multiplying gives the number of cards to prepare.

Repeat for each room and each supply. The new table is the result of **[matrix multiplication](../../appendix/glossary.md#term-matrix-multiplication)** with the two tables in this order. To fill one cell, choose a row from the left table and a column from the right. Match entries by kit name, multiply each pair, and add the products.

| Supplies to prepare | Handouts | Cards | Stickers |
|---|---:|---:|---:|
| Room A | 2 × 2 + 1 × 1 = 5 | 2 × 1 + 1 × 2 = 4 | 2 × 0 + 1 × 3 = 3 |
| Room B | 1 × 2 + 3 × 1 = 5 | 1 × 1 + 3 × 2 = 7 | 1 × 0 + 3 × 3 = 9 |

Read across a result row for a room's complete packing list. Add down each column for the storeroom's daily totals of 10 handouts, 11 cards, and 12 stickers. You can also combine the orders first. The two rooms ordered 3 basic kits and 4 family kits. For stickers, the 3 basic kits contribute none and the 4 family kits provide 3 each, confirming the total of 12.

```mermaid
flowchart LR
    A["Room B's order row: 1 basic kit, 3 family kits"] --> C["Match by kit name"]
    B["Sticker column: 0 and 3 per kit"] --> C
    C --> D["1 × 0 + 3 × 3"]
    D --> E["Prepare 9 stickers for Room B"]
```

## Why must the columns on the left match the rows on the right?

The two kit names label the columns on the left and the corresponding rows on the right. Multiplying the 2 × 2 orders by the 2 × 3 contents therefore gives a 2 × 3 result for two rooms and three supplies. If you only have a row for basic kits, the family kits have no matching entry. Unknown contents cannot quietly be treated as zero items per kit. [Matrix multiplication in an interactive linear algebra textbook](https://math.libretexts.org/Bookshelves/Linear_Algebra/Interactive_Linear_Algebra_%28Margalit_and_Rabinoff%29/03%3A_Linear_Transformations_and_Matrix_Algebra/3.04%3A_Matrix_Multiplication)

A subtler mistake comes from putting family above basic in the contents table while orders still list basic first. The shapes stay the same. Calculating by position now gives Room A 2 × 3 + 1 × 0 = 6 stickers. In fact it ordered only one family kit and still needs 3 stickers. Arithmetic software usually sees positions and shapes and won't notice that the headings changed places.

## Try it yourself · A last-minute extra kit

The organizer writes, “One extra family kit for Room A. Room B's order stays the same.” You can update the order without recalculating six cells. Write the new order row for Room A and update its packing list using the original kit contents. Pick a result column and cross-check it using the kit totals for both rooms.

<details><summary>Check the new order</summary>

Room A now orders (2, 2). Add the contents of one family kit, (1, 2, 3), to the old (5, 4, 3) to get (6, 6, 6). Room B still has (5, 7, 9). To check handouts, the rooms now have 3 basic kits and 5 family kits, giving 3 × 2 + 5 × 1 = 11 handouts, also equal to 6 + 5. Stickers total 5 × 3 = 15, equal to 6 + 9.
</details>

## Common misconceptions

**“Just multiply each cell by the number in the same position in the other table.”** A single result cell for Room A's cards includes contributions from basic kits and family kits. Counting only one would leave items out.

**“Either table can go first.”** Put the contents table on the left and its three columns describe supplies. The order table's two rows on the right describe rooms. Three entries can't be paired one-to-one with two. Even in problems where both orderings can be multiplied, you must reconsider what the rows and columns mean.

## Going further · Why do machines like working on many cells together?

Whether you start with Room A's cards or Room B's handouts has no effect on either quantity. With fixed orders and kit contents, many result cells can be computed simultaneously. Room A's three cells use the same order row, and both rooms' sticker cells use the same contents column. Bring a small block of frequently used data close to the calculation and reuse it, and you may save trips to fetch it again.

A [graphics processing unit](../../appendix/glossary.md#term-gpu) ([GPU](../../appendix/glossary.md#term-gpu)) can put many computing units to work on these repeated multiplications and additions. Our two rooms have only six result cells. Opening a spreadsheet or moving the data once could take longer than working them out by hand. With many rows and columns, computing in blocks and reusing data have more opportunity to pay off. Speed also depends on table shapes, number formats, data location, and implementation. [NVIDIA on blocking and matrix multiplication performance](https://docs.nvidia.com/deeplearning/performance/dl-performance-matrix-multiplication/index.html)

**Expert perspective.** In practice, spot-check one room's whole row, then choose a column and check it against the kit totals for the event. Each check has blind spots. Swap the room names and the overall totals still agree. Give the storeroom and print desk the same incorrect contents list and both calculations can match perfectly even though the bags are packed incorrectly. Trace results to materials you can verify independently.

## Recap and self-check

One table says how many kits each room orders, the other how many items each kit contains. The result keeps rooms and supplies. Match by kit name, multiply the kit count by the items per kit, and add. For a new task, write down what each left-hand row means, what each right-hand column means, and what you need to pair in between before calculating.

<details><summary>① If the shapes match, why check the order?</summary>

Software can produce a table even if the kit names are in different orders. It would then apply the family kit contents to the count of basic kits.
</details>

<details><summary>② A third room opens and the kit contents stay the same. Does the result need a new row or column?</summary>

A row. Each row belongs to a room, so first write the new room's order as a row too.
</details>

<details><summary>③ Envelopes join the supplies list. Must every room report its kit counts again?</summary>

If the kit types and quantities ordered stay the same, just specify the number of envelopes in each kind of kit. The contents table and result each gain one column.
</details>

**Chapter terms** · [Matrix](../../appendix/glossary.md#term-matrix) · [Matrix multiplication](../../appendix/glossary.md#term-matrix-multiplication)

[← Chapter 16 · Which Two Character Cards Are Closest?](03-01-vectors.md) | [Glossary](../../appendix/glossary.md) | [Contents](../../README.md) | [Chapter 18 · How Fast Does the Error Change When You Nudge the Dial? →](03-03-derivatives.md)
