# Chapter 31 · Which branch comes next? Build a tiny next-word predictor

[Contents](../../README.md) · [← Chapter 30 · How do three word cards pass through a translation model?](04-08-transformer.md)

**Difficulty ⭐⭐⭐⭐☆ · About 30 minutes of hands-on work, plus time for a first installation. Free to run locally.** You'll need a computer that can run [Python](../../appendix/glossary.md#term-python). The program uses your computer's processor, and the practice data has only four lines. Without a computer, you can still do the first step and read the results.

| Counter record | Where to go afterwards |
|---|---|
| A borrow | East |
| B borrow | West |
| A return | West |
| B return | East |

Two people come to the counter. Is hearing “borrow” enough to decide where to send them? Cover the names in the first column with paper. The two “borrow” entries lead to opposite branches. The [model](../../appendix/glossary.md#term-model) must find the earlier name as well as consider the current request. That gives us a small test that can distinguish whether it used both clues.

## Step one · Offset the answers by one position

Write “A borrow East” as two lines. Write only “A borrow” on top and “borrow East” underneath. The top gives the inputs. The bottom gives the next word each position must predict. Seeing only “A,” you encounter both “borrow” and “return” in the records and cannot guess right every time. Seeing “A borrow,” you find just one matching destination among the four records. Work it out on paper. At the second position, how many of the four records could you get right at most? If you get two, check that you can see both the name card and the action card.

## Step two · Run the six-word experiment

Save the [practice program borrow.py](../../code/04-09-mini-transformer/borrow.py) under that name. If the browser displays the source directly, use “Save as.” On a GitHub file page choose **Download raw file**. If you completed [Chapter 21](../03-toolbox/03-06-autograd.md), put the file in your existing `house_lab`, alongside the `.venv` folder, and open a terminal there. For a first installation, create `house_lab`, then follow the environment creation and installation commands for your operating system in step one of Chapter 21. Come back here once the software is installed. You can skip downloading or running `estimate.py`.

**Windows** · Run these commands in the terminal.

```powershell
.\.venv\Scripts\python.exe -c "import torch; print(torch.__version__)"
.\.venv\Scripts\python.exe borrow.py
```

**macOS or Linux** · Run these commands in the terminal.

```sh
.venv/bin/python -c "import torch; print(torch.__version__)"
.venv/bin/python borrow.py
```

The original experiment was tested with [Python](../../appendix/glossary.md#term-python) 3.12.14 and the [PyTorch](../../appendix/glossary.md#term-pytorch) 2.15.0 [CPU](../../appendix/glossary.md#term-cpu) build. The first line should display the installed version. If the module cannot be found, check that the terminal is using the environment where you installed it. The second line computes briefly and then prints the following.

```text
Output shape [4, 2, 6]
A borrow → East
B borrow → West
A return → West
B return → East
First-row scores unchanged after swapping the second card True
Correct at the second position 4 / 4
```

Four is the number of records, two the number of input positions per record and six the number of candidate words in the vocabulary. Every position scores all six candidates. Even a word that is never correct at that step still gets a candidate slot. If the screen shows only the source code, you've opened the file. Run it in the terminal to see the results.

## Step three · Follow one record through the code

Open the program and find `forward`, which describes how inputs become scores. First look at `self.word(ids)`. It looks up 16 numbers for each card, to which the program adds 16 numbers for its position. One record now has two rows and 16 columns. Next, `self.qkv(x)` computes three sets of 16 columns at once, and `chunk(3, dim=-1)` separates them along the last dimension. One head is enough for this problem.

```python
scores = (q @ k.transpose(-2, -1)) / (q.shape[-1] ** 0.5)
```

Consider a single counter record. The query table q has two rows of 16 numbers each. The key table k is also two by 16. The call `transpose(-2, -1)` swaps the last two dimensions, exchanging k's rows and columns to give 16 rows and two columns. The `@` operator performs [the matrix multiplication from Chapter 17](../03-toolbox/03-02-matrix-multiplication.md). Pair the two rows from q with the two columns from the transposed k and you get four cells. Row one, column two is the score for the first word card asking the second for information.

The divisor is the square root of 16, which is 4. Next, `triu(1)` marks future positions strictly above the main diagonal. In a two-by-two table only the top right cell is masked. Set it to negative infinity before allocating shares across the row and it gets no content. Next each row adds the retrieved content back to its own record and passes through a small network shared by all rows. We have kept position, [self-attention](../../appendix/glossary.md#term-self-attention), residual connections, row-by-row transformations and [layer normalization](../../appendix/glossary.md#term-layer-normalization). The part that reads a separate source in a translation model is omitted here.

Finally the program includes all eight prediction positions in the loss, applies [backpropagation](../../appendix/glossary.md#term-backpropagation) and updates the [parameters](../../appendix/glossary.md#term-parameter). The ambiguity in the first position is unavoidable. Even if all four branches are right, the loss need not fall to zero. The program prints a separate result for the second position because that tests our opening question.

## Step four · Change a word the first position cannot see

Find `swapped`. The program keeps each name, interchanges “borrow” and “return” on the second input card, and recalculates using the same learned [parameters](../../appendix/glossary.md#term-parameter). With masking in place the first position can still see only the unchanged name. Its six candidate scores should therefore match the original scores one by one within numerical tolerance. The program compares the whole row. Looking only at whether the top-scoring word happens to match would miss changes to the other scores. The second position can see the edit and should be allowed to change its prediction.

| What you see | Where to check |
|---|---|
| File not found | Check that the terminal's current folder contains `borrow.py` and that the file was not saved with a `.txt` extension |
| Shape is correct but the mask check prints False | Check `triu(1)`, which side is masked and whether negative infinity is filled in before shares are allocated |
| Mask check passes but a branch is wrong | Check that [training](../../appendix/glossary.md#term-training) finished, that the inputs and targets are offset by one position, and whether two records have identical beginnings but different destinations |

**Try your own data.** For now edit only `records`. Within the same six-word vocabulary, swap the destinations on the two “borrow” records, keep the other two lines and rerun the entire file. First revise the expected answers on paper. The two “borrow” destinations should change and the two “return” destinations should still follow the original rule. To use new names or branches, also change `words`. Keep the actions “borrow” and “return,” which the script explicitly uses in its mask check. The input still takes three words per line separated by spaces. [Inputs and outputs of a word embedding](https://docs.pytorch.org/docs/stable/generated/torch.nn.Embedding.html) · [Matching scores with targets in classification training](https://docs.pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html)

## Further challenge · Make a mask that can change length

Save a copy of the script and write a function in the copy. Its input is the number of positions. Its output is a square table of true and false values with that many rows and columns. Work without `triu`. Number the rows and columns, then compare their numbers. Write “true” only where the column number is larger than the row number. In the program “true” marks a position to hide.

First test the function on its own with three positions. Row one should be “false, true, true,” row two “false, false, true” and row three all false. Then wire it into the original two-position script, replacing the line that creates `future`. Run again with the original four records. The mask check should be True and the final score still 4 / 4. Three positions lets you test the masking function separately. The tiny network's own position table has room for only two input cards.

## Before you close the computer

<details><summary>If the program gets all four branches right, is it ready for a real counter?</summary>

The same four records served as practice material and as the test. This shows it can learn this little table. With a person it has never seen, you'd first have to work out how to represent the name. To demonstrate that it can handle new requests, keep separate examples governed by clear rules that you leave out of practice.
</details>

<details><summary>Why can the first row reasonably leave a chance for both “borrow” and “return”?</summary>

The same person has both borrowed and returned books. At the name alone you haven't heard the action yet. If the first row always predicts the upcoming action correctly, first check whether the second word has leaked into its input.
</details>

If you can explain the three output dimensions, point to the one masked cell and write down the four correct destinations before rerunning edited records, you've connected several questions from this part. Where does information come from? Which positions may consult one another? Which results show the program actually behaves as intended?

[← Chapter 30 · How do three word cards pass through a translation model?](04-08-transformer.md) · [Glossary](../../appendix/glossary.md) · [Contents](../../README.md)
