# Chapter 20 · Can a Computer Count the Draws Correctly?

[Contents](../../README.md) | [Previous · What Does a Probability Table Say About the Next Word Card?](03-04-probability.md)

**Difficulty ⭐⭐☆☆☆ · About 25 minutes of hands-on work.** You'll need a computer where you can install software, and a sheet of paper. The exercise is free and runs on your own computer. You'll run a small program, replace the records it counts, and track down a missed count yourself.

After collecting the slips from the previous chapter, the host reads out ten drawn numbers: 6, 0, 5, 9, 7, 5, 2, 8, 4, 1. The recorder says, “Only three of the ten slips stand for book, so we drew book three times.” Before opening your computer, circle every 5, 6, and 7, including the second 5. You'll circle four places. We'll give this checkable counting procedure to the computer and look for these final two lines:

```text
Total records 10
Book draws 4
```

<a id="language"></a>
One language for writing steps according to rules that people and computers both understand is **[Python](../../appendix/glossary.md#term-python)**. We'll use only the features needed to count the slips. By the end, you can point to the line to change to count your own draws. You'll also be able to tell when a program never started counting and when it finished counting according to the wrong rule.

## Step 1 · Open your workbench

<a id="run"></a>
You'll need [Python](../../appendix/glossary.md#term-python) 3 and a simple companion workbench called IDLE (Integrated Development and Learning Environment). The software that actually reads and executes instructions is the **[interpreter](../../appendix/glossary.md#term-interpreter)**. IDLE gives you a window for editing files and one for viewing results. The chapter's script was checked with [Python](../../appendix/glossary.md#term-python) 3.12.14 and uses only built-in features.

1. Search your computer's applications for **IDLE**. If you find IDLE with [Python](../../appendix/glossary.md#term-python) 3 in its name, open it. If it's missing on Windows or macOS, download the [Python](../../appendix/glossary.md#term-python) 3 installer for your system from the official site, keep the option to install IDLE, and search again after installation. On a Linux desktop, use the system software manager to find and install IDLE for [Python](../../appendix/glossary.md#term-python) 3. If you already know the terminal, you can also run the file with the command at the end of this step. [Python downloads](https://www.python.org/downloads/) · [Official IDLE guide](https://docs.python.org/3/library/idle.html)
2. You'll see a window with Shell in its title and a `>>>` prompt. The answer will appear here later. Choose **File → New File** to open another, blank window without `>>>`. That's where the code goes.
3. Copy the whole block below, or open the book's linked file, select **Download raw file** on its GitHub page, and use **File → Open** in IDLE. If you copied the code, choose **File → Save As**, save it as `count_cards.py`, and note where you saved it. [Starter file count_cards.py](../../code/03-05-python/count_cards.py)

```python
records = [6, 0, 5, 9, 7, 5, 2, 8, 4, 1]
book_count = 0

# Each draw counts as a record, even if the same number appears again.
for number in records:
    if 5 <= number <= 7:
        book_count = book_count + 1

print("Total records", len(records))
print("Book draws", book_count)
```

Go back to the window containing the code, choose **Run → Run Module**, and save if prompted. Look at the latest two lines in the Shell window. Check them against the 10 and 4 at the top of the page. After each change, run the file the same way. If old output remains in the Shell, read the group from the latest run.

If you use a terminal, open one in the folder where you saved the file. On macOS or Linux enter `python3 count_cards.py`. On Windows installations with the [Python](../../appendix/glossary.md#term-python) launcher, enter `py -3 count_cards.py`. A terminal is a window for typing system commands. If you already have the two numbers in IDLE, go straight to Step 2.

## Step 2 · Trace the count with your finger

The square brackets in the first line hold the ten records in order, with commas between entries. We named that sequence `records`. The line `book_count = 0` sets up a place for the count. You haven't circled anything yet, so start at zero. A single equals sign means to calculate the right-hand side, then make the name on the left refer to the result. This lets us write `book_count = book_count + 1`, which would make no sense as a mathematical equality.

<a id="repeat"></a>
A line beginning with a hash mark is a comment for people, and the computer skips it. Find the line beginning with `for`. It gives `number` the value of the first entry, 6, carries out the steps inside, then takes 0, then 5, until it has seen the whole list. A construct that makes a group of operations repeat is called a **[loop](../../appendix/glossary.md#term-loop)**. The next line's `if` asks, “Is 5 less than or equal to this number, and is this number less than or equal to 7?” Both ends count, giving 5, 6, and 7. The line farthest to the right runs only if the answer is yes.

| Draw being checked | Is it between 5 and 7 inclusive? | Circles so far after this step |
|---|---|---:|
| First, 6 | Yes | 1 |
| Second, 0 | No | 1 |
| Third, 5 | Yes | 2 |
| Fourth, 9 | No | 2 |

Finish the last six entries with paper and pencil. When the computer reaches the second 5, it checks that number too. The last two lines return to the left margin, so they run after the program has seen the whole list. `print` displays what's in the parentheses, with the words inside quotation marks printed as written. `len(records)` counts the entries. Indent those last two lines by four spaces and the computer will display results after each entry, giving ten sets of running totals in the original example. Spaces at the left change when the action takes place.

## Step 3 · Predict the answer, then change the records

Save the original as `my_cards.py` so you can compare it with the starter at any time. Change only the square brackets and their contents on the right of the first equals sign, first replacing the list with `[5, 7, 8, 5]`. Predict the two lines on paper, save, and run. The first line should give 4 and the second 3. Both endpoints, 5 and 7, count, as does the repeated 5. The 8 belongs to water. Then try `[]`. With no records, both counts should be 0.

Now use your own draws. Keep the slips numbered 0 through 9 and replace each after drawing. Record the integers in order and put them in square brackets separated by commas, with no quotation marks around the numbers. Circle each 5, 6, and 7 on your paper record first, then check against the result on screen. This short program assumes its inputs are integers from 0 to 9. Accidentally enter 13 and it will count as one record too. Even with the right total, check the original records.

## Step 4 · Create an error that misses a count

Go back to the four entries `[5, 7, 8, 5]`. Change `5 <= number` to `5 < number`, leaving the test against 7 alone. Save and run. The computer still prints two lines and the total is still 4, but the book count falls from 3 to 1. It includes 7 and excludes both 5s. Put the equals sign back and run again. You should see 4 and 3 again. You've used a small input with a known answer to locate a counting error that produced no error message.

| What you see | Where to look first | How to recover |
|---|---|---|
| `SyntaxError` after pasting the whole block into the window with `>>>` | Did you paste multiline code into the interactive window, or omit a colon at the end of a line? | Use New File for a fresh editor window, paste the full starter code, save, and use Run Module |
| IDLE or the terminal shows `expected an indented block` (the terminal labels it `IndentationError`) | Is the line after a colon indented? | Compare with the starter. Use four spaces before the if line and eight before the increment |
| `NameError`, such as `name 'book_counts' is not defined` | Does the name on the indicated line have an extra s? | Use `book_count` throughout, save, and rerun |
| Terminal says `can't open file` | Does a file with that name exist in the current folder? | Use Open in IDLE to select and run the saved file, or open a terminal in its folder |
| No error, but two draws are missing | Test the four-entry record and check that the endpoints include 5 and 7 | Compare the two `<=` signs, restore them, and check again |

If you encounter another error and ask someone for help, include the exact last terminal error or wording from the IDLE dialog, the line it points to or the editor highlights, and what you just changed. This exercise needs only the numbers on the slips. If the program runs but answers incorrectly, give the shortest record that reproduces the problem, the two lines you expected, and the two you got. That lets someone check the same case with you.

## Checklist and further challenge

- [ ] I can run the starter file and confirm 4 book draws in 10 records.
- [ ] I can enter my own numbers, count by hand, and compare with the screen.
- [ ] I can use four records to find out why the boundary value 5 was missed, fix it, and rerun. I can also recognize one error that stops execution and point to the first line to inspect.

For a further challenge, close the starter code and write a fresh file to count pen, book, and water separately. Their groups are 0–4, 5–7, and 8–9. For the original ten records you should get **4 pens, 4 books, and 2 waters**. The counts must add to 10. This can reveal a missed record, but the total alone can't prove each record went in the right group. Try a small record with just 4 and 5 and check the group each enters. [Loops and conditions in the Python tutorial](https://docs.python.org/3/tutorial/controlflow.html)

Look back at the previous chapter's probability table. Book had three-tenths of the chance. This chapter's count of four tells you what happened in these particular ten records. A short file already distinguishes those two questions. It also gives you a habit worth keeping as the calculations grow more complicated. Keep a small input you can check on paper before trusting a large batch of program output.

**Chapter terms** · [Python](../../appendix/glossary.md#term-python) · [Interpreter](../../appendix/glossary.md#term-interpreter) · [Loop](../../appendix/glossary.md#term-loop)

[← Chapter 19 · What Does a Probability Table Say About the Next Word Card?](03-04-probability.md) | [Glossary](../../appendix/glossary.md) | [Contents](../../README.md) | [Chapter 21 · Let the Computer Adjust a Quote Using the Slope →](03-06-autograd.md)
