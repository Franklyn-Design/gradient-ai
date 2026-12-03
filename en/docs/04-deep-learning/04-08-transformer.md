# Chapter 30 · How do three word cards pass through a translation model?

[Contents](../../README.md) · [← Chapter 29 · Which card tells us where to collect the book?](04-07-attention.md)

**Difficulty ⭐⭐⭐☆☆ · About 10 minutes.** Turn a sheet sideways. Draw three rows on the left and two on the right. Count the rows at each step to check which step reads the source and which predicts the translation.

The library wants an English translation of “我 借 书” (wǒ, jiè, shū: “I,” “borrow,” “books”). Assume a tiny tokenizer splits the source into precisely these three cards. All the Chinese is available from the start, but the English must be written one word at a time. After writing “I,” should the next word be “borrow” or “books”? You need both the English already written and the full Chinese source. Start with what each side is allowed to see.

## How can the three Chinese cards consult one another?

First look up four numbers for each [token](../../appendix/glossary.md#term-token) in a kind of number book. This is an [embedding](../../appendix/glossary.md#term-embedding). Three positions with four numbers each form three rows and four columns, written 3 × 4 below. Add another four numbers to each row to represent its position. Swap “I” and “books” in the Chinese and the position numbers are assigned according to the slots the words now occupy. With only word numbers and no clue about order, swapping the input rows would swap the corresponding output rows. From the row contents alone it would be hard to tell who was borrowing what.

Each of the three cards now asks a question and provides its own label and content. The “borrow” row can take clues from “I” and “books.” When it is the turn of “books,” that row supplies the question. Producing all three ingredients from the same input and letting its positions retrieve information from one another is called [self-attention](../../appendix/glossary.md#term-self-attention). There are still three output rows because three positions asked questions.

```mermaid
flowchart LR
 C["Three Chinese rows"] --> E["Encode by letting source rows consult one another"]
 T["First two rows of the translation"] --> M["Consult only English positions seen so far"]
 E --> X["English queries retrieve content from Chinese"]
 M --> X
 X --> O["Score the candidate words for each row"]
```

## How do four columns become two heads?

A “head” has its own set of transformations and comparisons for queries, keys and values. To keep track of the columns, suppose there are two heads, each two columns wide. Each head uses its learned transformations to turn the three-by-four input into three smaller three-by-two tables. These are its questions, card labels and contents. The heads can learn to use different clues. There is no rule assigning people to the first head and actions to the second.

| Step | Rows × columns | Why |
|---|---|---|
| One head scores each question against every label | 3 × 3 | Each of three query positions examines three Chinese positions |
| Retrieve content in proportion to the shares | 3 × 2 | Each query position gets two columns back |
| Place both heads' results side by side | 3 × 4 | At each position, each of the two results contributes two columns |

After placing the results side by side, apply another transformation that mixes the columns, keeping four output columns. Add back the original three-by-four table, cell by cell. This shortcut is a [residual connection](../../appendix/glossary.md#term-residual-connection). Direct addition requires matching shapes.

Next consider just the four numbers on the first word card. Find their mean, measure how spread out they are around that mean and adjust the row accordingly. Do a separate calculation for the four numbers on the second card. This row-by-row adjustment is called [layer normalization](../../appendix/glossary.md#term-layer-normalization). Each row then passes through the same small network. For example, expand four columns to eight, apply a nonlinear operation and reduce back to four. Once again add back the input and normalize. Here “the input” means the table that entered this small network. All rows share its calculation, which works on each row individually without asking other rows for information.

That add-then-normalize order comes from the original paper. Some implementations normalize before a sublayer. Stack several layers and the full table still has one row per input position. This side is called the encoder. It helps to imagine three Chinese-speaking colleagues organising their notes, but what they hand on is continuous numerical data. You won't find a readable Chinese explanation tucked inside each row.

## Why draw only two English rows?

Give the English side two input cards, “start” and “I.” During practice the first row's target is “I” and the second row's target is “borrow.” The inputs and the words to predict are offset by one position. If row one could read “I” in row two, it would see its own answer. Allow row one to see only itself and row two to see both rows. Masked positions take no part in the allocation of shares. Each row can always see itself.

The English side first applies this kind of [self-attention](../../appendix/glossary.md#term-self-attention). It then uses the resulting English representations as queries and asks the three Chinese rows for keys and values. This is [cross-attention](../../appendix/glossary.md#term-cross-attention). In one head each of two query rows compares with three Chinese positions, so the score table is **2 × 3**. After retrieval the content is **2 × 2**, and combining the two heads gives **2 × 4**. The answers go to the English positions, so there are still two rows. After shortcuts, normalization and a row-by-row network, project the four columns onto the vocabulary of candidate words. With six words in the vocabulary, each row gives six scores and the final table is **2 × 6**. To keep writing, choose the next word from the last row's scores and append it to the English input.

This partnership between an encoder and a target-side [decoder](../../appendix/glossary.md#term-decoder) is the original [Transformer](../../appendix/glossary.md#term-transformer) design for machine translation. Today's text-continuation [models](../../appendix/glossary.md#term-model) use components from it too, but they can keep just a masked [decoder](../../appendix/glossary.md#term-decoder) and leave out the separate Chinese input side. The next chapter builds a small experiment of that kind. [Architecture diagram and Section 3 of the original paper](https://arxiv.org/html/1706.03762#S3) · [A layer-by-layer guide to encoding and decoding](https://d2l.ai/chapter_transformers/encoders-decoders.html)

## Try it · Add just one card

Add “borrow” after the English “I.” Keep the Chinese as it was and keep six words in the vocabulary. Cover the next paragraph. How many rows and columns are now in one head's English self-attention score table, its cross-language score table and the final output? Cross out the cells that the first row of English self-attention cannot see.

<details><summary>Check the three tables</summary>

The English internal table is 3 × 3. Cross out columns two and three in row one, and column three in row two. The cross-language table is also 3 × 3. The shapes happen to match, but the latter's three columns are Chinese positions, all visible. The final output is 3 × 6, with six candidate scores per row. Adding a word to the Chinese alone would instead add a column to the cross-language table.
</details>

## Common misconceptions and a closer look

**Does calculating two rows together mean generating two unknown words together?** During practice both inputs are given, so you can calculate several rows in parallel with the mask in place. During generation the later row needs the word you just chose, which usually takes another step. The [matrix](../../appendix/glossary.md#term-matrix) shape alone cannot tell you whether the program peeked at a future word.

**Why do we need both position and masking?** Position says which slot a card occupies. Masking decides which slots a row may read. Printing page numbers on cards does nothing to cover answers on later cards. If the input grows from three rows to six, full self-comparison grows from nine position pairs to thirty-six. The row-by-row network still only processes six rows. When studying alternatives or comparing costs for long passages, first identify which operation grows with length. [Section 4 of the original paper on the cost of comparing pairs as sentences grow](https://arxiv.org/html/1706.03762#S4)

**Chapter terms** · [Transformer](../../appendix/glossary.md#term-transformer) · [self-attention](../../appendix/glossary.md#term-self-attention) · [cross-attention](../../appendix/glossary.md#term-cross-attention)

[← Chapter 29 · Which card tells us where to collect the book?](04-07-attention.md) · [Glossary](../../appendix/glossary.md) · [Contents](../../README.md) · [Chapter 31 · Which branch comes next? Build a tiny next-word predictor →](04-09-mini-transformer.md)
