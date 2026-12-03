# Chapter 21 · Let the Computer Adjust a Quote Using the Slope

[Contents](../../README.md) | [Previous · Can a Computer Count the Draws Correctly?](03-05-python.md)

**Difficulty ⭐⭐⭐☆☆ · About 35 minutes of hands-on work, plus download time.** You'll need a computer that runs [Python](../../appendix/glossary.md#term-python) and an internet connection for the first installation. The exercise runs locally, costs nothing, and works on an ordinary processor. If you can run the previous chapter's file, you're ready. For a refresher on calculating slope, keep [Chapter 18's pencil-and-paper example](03-03-derivatives.md) nearby.

Two homes measure 50 and 70 square meters and sell for 106 and 150 in units of 10,000 yuan. Your pricing rule is 2 of those units per square meter, plus a fixed 4 units for each home. Both quotes are low. How much should you add to both? Chapter 18 left three numbers to check. The current error score is 20, the local slope at an offset of 4 is −8, and raising the offset to 6 gives a score of 8. Today the computer will do the same calculation. Matching the first 20 confirms only the combined error score. Check the individual quotes, slope, and score after the change to see whether the adjustment went the right way.

## A look at the output

```text
Starting quotes [104.0, 144.0]
Starting score 20.0
Starting slope -8.0
New offset 6.0
New score 8.0
```

These five lines give the old quotes, the old error score, the effect of the dial at its current position, its new position, and the recalculated error score. The final 8.0 is a score. The earlier −8.0 is a rate of change. The size of the number alone doesn't say what it measures.

## Step 1 · Give the exercise its own room

**Starter file.** Create an empty folder called `house_lab`. Open the file link below and choose **Download raw file** in the upper right of its GitHub file page. Place the downloaded `estimate.py` in the folder. Open a terminal window in that folder. On Windows, right-click an empty area of the folder and choose “Open in Terminal.” On macOS, type `cd ` in Terminal, including the trailing space, drag the folder into the window, and press Return. On Linux desktops, you can usually right-click inside the folder to open a terminal. [Download estimate.py](../../code/03-06-autograd/estimate.py)

Install two tools just for this exercise so other projects keep their own setups. [NumPy](../../appendix/glossary.md#term-numpy) calculates with whole rows of numbers and [PyTorch](../../appendix/glossary.md#term-pytorch) calculates slopes from the operations performed. If you have [Python](../../appendix/glossary.md#term-python) 3.12, copy the commands for your system. The first line creates a folder called `.venv` in your current folder with an [interpreter](../../appendix/glossary.md#term-interpreter) dedicated to this exercise. Every later line names that [interpreter](../../appendix/glossary.md#term-interpreter) directly. Enter the install commands one at a time and wait for installation to finish before running the last line.

**Windows (64-bit, with [Python](../../appendix/glossary.md#term-python) 3.12 and the py launcher)**

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install numpy
.\.venv\Scripts\python.exe -m pip install torch --index-url https://download.pytorch.org/whl/cpu
.\.venv\Scripts\python.exe estimate.py
```

**Linux (64-bit, with [Python](../../appendix/glossary.md#term-python) 3.12)**

```bash
python3.12 -m venv .venv
.venv/bin/python -m pip install numpy
.venv/bin/python -m pip install torch --index-url https://download.pytorch.org/whl/cpu
.venv/bin/python estimate.py
```

**macOS (supported Apple silicon with [Python](../../appendix/glossary.md#term-python) 3.12).** Use the four Linux lines, replacing the third with `.venv/bin/python -m pip install torch`. For a different system or [interpreter](../../appendix/glossary.md#term-interpreter) version, check supported combinations on the install selector first. The packages are large, so let the download finish before running the script. The numbers below were verified on Linux with [Python](../../appendix/glossary.md#term-python) 3.12.14, [NumPy](../../appendix/glossary.md#term-numpy) 2.3.5, and the [CPU](../../appendix/glossary.md#term-cpu) version of [PyTorch](../../appendix/glossary.md#term-pytorch) 2.15.0, using the computer's general-purpose processor. [PyTorch install selector](https://pytorch.org/get-started/locally/) · [Python virtual environments](https://docs.python.org/3/library/venv.html)

## Step 2 · Check the two quotes first

<a id="arrays"></a>
Open the starter file and find the `areas` and `prices` lines. The two entries in each line must be in the same order. The first area belongs with the first sale price. [NumPy](../../appendix/glossary.md#term-numpy) lets [Python](../../appendix/glossary.md#term-python) calculate with groups of numbers. The opening `import numpy as np` brings it in and gives it a short name. With `np.array(...)`, the numbers go into an array, like copying one field from both sale cards into a row. The whole row can then undergo the same arithmetic.

Look at `quotes = 2 * areas + 4`. The computer multiplies 50 and 70 individually by 2, then adds 4 to each, giving 104 and 144. The areas are kept separate. Subtract each home's sale price from its own quote and the errors are −2 and −6. The code's `** 2` squares each difference, giving 4 and 36. The average from `np.mean` is 20. You've worked out the first two lines on screen. There's also a check near the top of the file so that if one price is missing the calculation can't quietly proceed with mismatched cards.

## Step 3 · Tell the computer which number can change

<a id="trace"></a>
Now look at [PyTorch](../../appendix/glossary.md#term-pytorch), the other tool brought in by `import torch`. It offers an object that holds numbers and supports operations on them in groups, called a [tensor](../../appendix/glossary.md#term-tensor). Here one [tensor](../../appendix/glossary.md#term-tensor) holds two areas and one holds two sale prices. The dial also uses a [tensor](../../appendix/glossary.md#term-tensor), but it contains just one number. Think of them as containers for numbers. Knowing which hold two entries and which holds just one helps you keep the shared adjustment separate from adjusting each home independently.

The dial's line is `offset = torch.tensor(4.0, dtype=torch.float64, requires_grad=True)`. The `4.0` is the starting point. The `float64` specifies a number format that can represent decimals. The final argument asks the software to record how later operations use this dial. The same subtraction, squaring, and averaging give `loss`, one overall score. After `loss.backward()`, the dial's `offset.grad` holds the slope of the score with respect to the offset. Recording the actual operations and combining the differentiation rules for each step to obtain an overall rate of change is called **[automatic differentiation](../../appendix/glossary.md#term-automatic-differentiation)**. Here differentiation means finding the local rate of change. [PyTorch introductory example](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html)

For an independent check on the third output line, move the shared offset 1 left and 1 right. At 3 the quotes are 103 and 143 and the score is (9 + 49) ÷ 2 = 29. At 5 the score is (1 + 25) ÷ 2 = 13. Divide the difference between scores by the difference between offsets, (13 − 29) ÷ (5 − 3) = −8. This equals the slope at the midpoint exactly because the scoring curve is quadratic. The program uses the rules for each operation. Your calculation gives an independent check.

## Step 4 · Adjust once and quote again

Find `offset -= 0.25 * offset.grad`. This amounts to “the new offset equals the old offset minus 0.25 times the starting slope.” In numbers, 4 − 0.25 × (−8) = 6. The [learning rate](../../appendix/glossary.md#term-learning-rate) of 0.25 controls the step size. The two lines indented under `with torch.no_grad():` make the adjustment and check its result. During that part the software doesn't record operations for differentiation. When printing, `.item()` extracts a single number for you to read. [PyTorch on gradient-recording modes](https://docs.pytorch.org/docs/stable/notes/autograd.html)

The new quotes are 106 and 146, giving errors of 0 and −4. Square and average them to get 8, the last output line. Change the learning rate to 1 and the computer jumps straight to an offset of 12. Both quotes are high and the score returns to 20. The slope pointed in the right direction. The size of the step is a separate choice.

## Try your own data, starting with a question you can check

Save a copy as `my_estimate.py`. Raise both sale prices by 2 units of 10,000 yuan by changing `prices` to `np.array([108.0, 152.0])`. Leave the other lines alone. Write down the old quotes and both errors before running the copy. In the final command of Step 1 change the filename from `estimate.py` to `my_estimate.py`, keeping the preceding part the same. The starting quotes should still be 104 and 144. The score becomes 40, the starting slope is −12, the new offset is 7, and the new score is 13. Check the new quotes of 107 and 147 against 108 and 152 and work out (1 + 25) ÷ 2 yourself.

Next, try making up two or three sales of your own. Match each area to its price, use square meters and units of 10,000 yuan, and keep the decimal-point notation. Reorder one list without the other and the length check will still pass, but the quote and sale price will refer to different homes. Reading the first entry of each column aloud to a partner is a quick, effective check.

## Where to look when you see an error

| What you see | What to check first | How to fix it |
|---|---|---|
| The system can't find `python3.12` or `py -3.12` won't start | Is that version installed? On Windows run `py -0p` to see installed [interpreters](../../appendix/glossary.md#term-interpreter) | Install 3.12 to match these instructions, reopen the terminal, and create the environment |
| `ModuleNotFoundError` mentions `torch` or `numpy` | Did you install with one [interpreter](../../appendix/glossary.md#term-interpreter) and run the file with another? | In the same folder, repeat the corresponding install command using Step 1's dedicated [interpreter](../../appendix/glossary.md#term-interpreter), then use it to run the file |
| `ValueError` says “Give each area a sale price and include at least one home.” | Count the entries in both rows and look for an extra layer of square brackets | Supply any missing counterpart and use one layer of brackets per row, with at least one entry |
| A `backward()` error includes `does not require grad`, meaning the result doesn't require a [gradient](../../appendix/glossary.md#term-gradient) | Check the dial's definition and whether you entered `no_grad` too early when calculating the starting score | Restore `requires_grad=True`, stop recording only for the final update, and rerun from the beginning |

For another error, copy the terminal's last line exactly and the line above that points into the script. Ask a partner to help interpret it. If the program finishes but the results look odd, also include both input records and the five lines of expected and actual output.

## Checklist and further challenge

- [ ] I can run the starter and explain all five output lines using the two original sale cards.
- [ ] I can change the sale prices, predict the result, and check it. If it looks wrong, I check the pairings and units first.
- [ ] From an error message, I can distinguish a tool missing from this environment from a program that didn't record the operations involving the dial.

**Further challenge.** To make several adjustments in succession, recalculate the score with the new dial setting at each step and obtain the slope there. [PyTorch](../../appendix/glossary.md#term-pytorch) adds the new [gradient](../../appendix/glossary.md#term-gradient) to the existing `.grad`. To get the next slope on its own, you can set `offset.grad = None` before recalculating in round two. With the default sales and step size, round two should move the offset from 6 to 7 and lower the score from 8 to 5. If your change is larger, check whether you've counted the previous −8 again. Tracing a whole step makes this kind of mistake easier to find than looking only at the final score.

**Chapter terms** · [NumPy](../../appendix/glossary.md#term-numpy) · [PyTorch](../../appendix/glossary.md#term-pytorch) · [Tensor](../../appendix/glossary.md#term-tensor) · [Automatic differentiation](../../appendix/glossary.md#term-automatic-differentiation)

[← Chapter 20 · Can a Computer Count the Draws Correctly?](03-05-python.md) | [Glossary](../../appendix/glossary.md) | [Contents](../../README.md) | [Chapter 22 · Why Can a Thousand Kitchen Assistants Be Slower Than One Cook? →](03-07-gpu.md)
