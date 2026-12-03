# Chapter 27 · How does a sliding window find the edge of a label?

[Contents](../../README.md) · [← Chapter 26 · How can two people practise on the same four stock orders and drift apart?](04-04-training-controls.md)

**Difficulty ⭐⭐☆☆☆ · About 9 minutes.** Draw a grid with three rows and four columns, then cut a window two rows high and two columns wide. By the end you can fill in six responses yourself and explain the difference between moving a window and changing its template.

You're photocopying shipping labels. A black-and-white boundary sometimes shifts by one square on the copy, but you can still recognise it. Writing a separate recognition rule for every spot on the page takes work, and a new spot would need another rule. Cut a window in a piece of paper so you can see four squares at a time. Ask whether the right side is brighter than the left. Slide the same window one square over and ask again. Each check looks at a different place using exactly the same rule.

| Input grid | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---:|---:|---:|---:|
| Row 1 | 0 | 0 | 1 | 1 |
| Row 2 | 0 | 0 | 1 | 1 |
| Row 3 | 0 | 1 | 1 | 1 |

Use 0 for black and 1 for white. Shade the numbers on graph paper and they look roughly like this (■ is black and □ is white).

```text
■ ■ □ □
■ ■ □ □
■ □ □ □
```

Place the window over the four numbers at the top left. Both columns are all zeros. Total brightness on the right minus total brightness on the left gives 0. Move one square right. Both left squares are 0 and both right squares are 1, so write down 2. Move right again. Both columns are equally bright, so write down 0. The lower row of window positions remains. Leave a blank row at the edge of your page and fill in its three numbers before reading on to check.

## Four numbers on a small window

<a id="kernel"></a>

Write −1 in each of the two left squares of the window and +1 in each right square. At each position multiply every brightness value by the number on the matching window square. Add the four products. In the middle position of the first row you see black on the left and white on the right. The two products on the left are zero and the two on the right are 1 each, giving 2. Reverse the colours, with white on the left and black on the right, and you get −2. This tells you both the strength of the change and its direction. The set of multipliers across the window is a **[convolution kernel](../../appendix/glossary.md#term-convolution-kernel)**. Think of the [kernel](../../appendix/glossary.md#term-convolution-kernel) as a small template that scores nearby brightness values according to position.

Work through the lower row. The first window sees 0, 0 on top and 0, 1 below, making the right side brighter by 1 in total. The next sees 0, 1 on top and 1, 1 below, again a difference of only 1. The final window has four white squares, giving 0. Altogether you have six observations.

| Row of window's top left corner | Window at column 1 | Window at column 2 | Window at column 3 |
|---|---:|---:|---:|
| Row 1 | 0 | 2 | 0 |
| Row 2 | 1 | 1 | 0 |

<a id="map"></a>

Arrange the numbers in a little table according to their window positions. This is a **[feature map](../../appendix/glossary.md#term-feature-map)**. The 2 in row one, column two of the [map](../../appendix/glossary.md#term-feature-map) points to the four squares starting in row one, column two of the original. It cannot tell you whether there is a shipping barcode there. A wall with a black-and-white boundary could give the same 2. For a richer description, build another window that detects changes between top and bottom. Its table gives clues about the same picture from a different direction.

## Why can we reuse the same template?

<a id="network"></a>

Move a vertical edge from black to white one square across and the local pattern of black and white is the same. At every valid window position, the program uses the same four multipliers. This is called **sharing [weights](../../appendix/glossary.md#term-weight)**. One common start to a [convolutional neural network](../../appendix/glossary.md#term-cnn) ([CNN](../../appendix/glossary.md#term-cnn)) is a layer where several small templates each produce a response map. The [network](../../appendix/glossary.md#term-cnn) passes those maps to later layers. In real networks the multipliers can usually be adjusted from [training](../../appendix/glossary.md#term-training) data. Today's fixed −1 and +1 are values we can check by hand.

You could reproduce the same calculation by giving every position its own numbers. Six positions with four multipliers apiece means storing 24 numbers separately. One shared template needs only 4. For a fair comparison, both versions omit the [bias](../../appendix/glossary.md#term-bias). Fewer [parameters](../../appendix/glossary.md#term-parameter) doesn't mean only four multiplications. Place the window in six positions and calculate four products each time, reusing the same [parameters](../../appendix/glossary.md#term-parameter) at each spot. What if the entire image brightens? In a numerical experiment without clipping at a brightness limit, add the same constant to each square. This window's output stays exactly the same, because its four coefficients add up to zero. Other templates need not have that property.

```mermaid
flowchart LR
    A["Record brightness in each label square"] --> B["Place the same 2×2 window at each position"]
    B --> C["Add the four products at each spot"]
    C --> D["Arrange the responses by position in a 2×3 table"]
```

A window is a little like a magnifying glass in that it focuses attention on one nearby patch. The analogy has limits. A magnifying glass enlarges an image for a person to see. A [convolution kernel](../../appendix/glossary.md#term-convolution-kernel) calculates one number from fixed positions and coefficients. One window cannot see outside itself, but stack several layers and a cell in a later layer can use information collected by several neighbouring cells in the previous layer. Trace the arrows back to ask which original locations influence this cell and you'll reach a larger patch.

## Try it · Move the vertical line one square right

Draw a clean label with 0, 0, 1, 1 in all three rows. The first row of window outputs is 0, 2, 0. Move the bright region one square right so that all three rows read 0, 0, 0, 1. Recalculate the first three responses. If you've added another number at the paper's edge, mark the four squares it actually saw.

<details><summary>Check which number moved</summary>

The new first row reads 0, 0, 2. The peak moves from the second spot to the third, keeping its strength of 2. The original has only four columns. Place the window's top left corner in the fourth column and its right half goes out of bounds. When an object moves, a strong response in the map often moves with it. That differs from always producing the same number at a fixed position.
</details>

## Common misconceptions

**“The response is zero, so everything inside the window is black.”** All black and all white both give zero. So do some patterns with variation but equal left and right totals. Zero only says this particular test found no difference between the brightness totals on the two sides.

**“A large number means the object was recognised.”** A large number indicates a local pattern that scores highly under the current template. Recognising a shipping label also takes clues such as the arrangement of lines and neighbouring structures. A vertical line alone carries no meaning specific to shipping.

## Going further · What must we specify before sliding?

Our window moves one square at a time, stays in bounds and adds no numbers outside the paper. Jump two squares at a time and you skip some local positions entirely. A one-square shift of an edge may then do more than simply shift the whole response map. To calculate at the boundary, also specify what lies outside the picture. Assuming everything outside is black creates a black-and-white edge even on a completely white label. Image size, window size, step size and the boundary convention together determine the output dimensions.

<a id="convention"></a>

In the mathematical definition, convolution first flips the template. Two-dimensional convolution layers in common [deep learning](../../appendix/glossary.md#term-deep-learning) tools perform **[cross-correlation](../../appendix/glossary.md#term-cross-correlation)** without flipping the template, the multiply-and-sum operation used in this chapter. Flip our hand-made template for “black on the left, white on the right” and a positive response at the same spot becomes negative. When checking a calculation, first confirm which entries multiply each other. If every element of a learned template is adjustable, flipping does not change the set of templates the architecture can represent. For a particular set of fixed or already learned coefficients, however, the two conventions are not interchangeable. [Two-dimensional cross-correlation in Dive into Deep Learning](https://d2l.ai/chapter_convolutional-neural-networks/conv-layer.html) · [PyTorch's definition of the 2D convolution layer](https://docs.pytorch.org/docs/stable/generated/torch.nn.Conv2d.html)

**Expert perspective.** Sharing a template everywhere assumes that a local test is useful in different places. The same stripe pattern can appear all over a label, so that assumption saves [parameters](../../appendix/glossary.md#term-parameter). If the task depends on absolute location, for instance if only a line at the top right designates the stamp area, you also need position or layout information. Whether sharing across positions suits your task and whether many windows can be computed in parallel are separate questions to test.

## Before you turn the page

<details><summary>① How do you count valid positions on a three-by-four label with a two-by-two window?</summary>

The top of the window fits in either of the first two rows. Its left edge fits in any of the first three columns. The choices combine to give six positions, with a step of 1 and no added border values.
</details>

<details><summary>② What's the easiest way to reverse the sign of a “brighter on the right” peak?</summary>

Reverse the signs of all four multipliers, then slide the window in the same direction. A position that gave 2 now gives −2. Positions that gave zero still give zero.
</details>

<details><summary>③ If two different windows in one layer each scan all six positions, how many maps do you get?</summary>

Two. Each template produces one response map with two rows and three columns. All six positions in each map use that template's own multipliers.
</details>

**Chapter terms** · [convolution kernel](../../appendix/glossary.md#term-convolution-kernel) · [feature map](../../appendix/glossary.md#term-feature-map) · [CNN](../../appendix/glossary.md#term-cnn) · [cross-correlation](../../appendix/glossary.md#term-cross-correlation)

[← Chapter 26 · How can two people practise on the same four stock orders and drift apart?](04-04-training-controls.md) · [Glossary](../../appendix/glossary.md) · [Contents](../../README.md) · [Chapter 28 · After four shift changes, what does the library request still remember? →](04-06-recurrent.md)
