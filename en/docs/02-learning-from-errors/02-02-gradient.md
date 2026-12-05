# Chapter 6 · A small step toward a smaller error

## Adjusting the shower

At the end of the last chapter we had a question hanging over us. Six dials for six expressions in restaurant reviews, and even then you had to watch what changing one score did to the other reviews. With billions of parameters in a [language model](../../appendix/glossary.md#term-language-model), how does a machine work out which way to turn each dial, or how far to turn it?

Think of something you've done hundreds of times. You turn on the shower and the water is a little too hot. You ease the handle toward cold, wait for the change to reach the showerhead, and try the water again. Still a little warm? Another nudge. Move it too far and you'll want to turn it back.

You don't have to take the heater apart behind the wall. You needn't know the diameter of the pipes or the water pressure. You don't need a chart relating each handle position to how warm the water feels. Try a small change in one direction and you can tell whether the water feels more comfortable or further from the warmth you wanted.

The machine has no skin to try the water with. To borrow the idea, it first needs a way to put a number on how far its guess is from the target.

## Put a number on the mistake

Back to the restaurant reviews. In Chapter 5, a score above zero meant a positive prediction. Zero or below meant negative. Imagine a review already labeled negative and, for this exercise, make its target score −1. Machine A gives it +0.1. Machine B gives it +8.5. Both predict positive. If you're keeping a tally of correct answers, they each miss one. But they're off by quite different amounts.

Measure the distance to −1. Machine A's score of +0.1 misses by 1.1. Machine B's +8.5 misses by 9.5. Suppose a small adjustment takes B from +8.5 to +8.1. Its distance from the target has fallen to 9.1. It still hasn't crossed the line at zero, but there's a number that shows it made a little progress.

<a id="loss-function"></a>
<a id="loss"></a>

The rule for calculating a penalty like this is called a **[loss function](../../appendix/glossary.md#term-loss-function)**. The number it gives you is the **[loss](../../appendix/glossary.md#term-loss)**. You can choose different rules for different jobs. Here we measured distance from a target score. We'll use another rule for a little landscape later in the chapter. When you hear that a loss has gone down, ask what rule produced the number and which examples it measured.

With a batch of a few dozen reviews, you can calculate the loss for each and take the average. A turn of one dial might help one review and hurt another. The average tells you what happened across the batch. In practice, a training program often works with one small batch at a time. It can take a step and move to the next batch without rereading all its material before every update. The displayed loss may jump around from one step to the next. After all, if you change the exam paper, the scores needn't pick up where the last one left off.

## How steep is the slope under each dial?

Set just two dials on the table. Call them x and y. We'll build a bowl-shaped valley whose height you can calculate at any position. Take the difference between x and 5 and multiply it by itself. Do the same with the difference between y and 4. Add the two results, then add 5. That's the loss at that position. In compact form:

`loss = 5 + (x − 5)² + (y − 4)²`

The little “²” means multiply a number by itself. The extra 5 sets the height scale on our map. Both differences vanish at x = 5 and y = 4. The height at the bottom is therefore 5. On paper we can see where the bottom is, which lets us check where the machine's steps actually take it.

Start the first dial at x = 3 and the second at y = 5. The loss is 5 + 4 + 1, exactly 10. Try changing just x from 3 to 3.1. The loss is now 5 + 3.61 + 1, or 9.61. It dropped by 0.39. Return x to 3, then try just y, raising it from 5 to 5.1. This time the loss is 5 + 4 + 1.21, or 10.21. It went up by 0.21. Two nudges, and you already know which increase helped and which took you the wrong way.

<a id="gradient"></a>

If you turn one dial up by a tiny amount with all the others held still, which way does the loss change, and how fast? Ask that question for every parameter at the same position. The list of local rates of change, in order, is the **[gradient](../../appendix/glossary.md#term-gradient)**. Our two nudges measured average slopes across short intervals. They gave −0.39 ÷ 0.1 = −3.9 and +0.21 ÷ 0.1 = +2.1. Each nudge covered some distance, so those numbers are estimates of the slopes right at the starting point.

For this particular bowl, there's a handy rule for the exact slopes. The slope for x is twice the difference between x and 5. The one for y is twice the difference between y and 4. At (3, 5), that gives an exact gradient of (−4, +2). To see how an estimate approaches it, try a nudge of just 0.01. Changing x alone to 3.01 gives a loss of 9.9601. The loss fell by 0.0399 over a distance of 0.01. Your estimate is now −3.99, a bit closer to −4.

<a id="gradient-descent"></a>

The gradient points in the direction of steepest local ascent. To head downhill, take a step in the opposite direction and work out the gradient again at the new position. This way of updating the parameters is called **[gradient descent](../../appendix/glossary.md#term-gradient-descent)**. It's what gave this book its name. With all these numbers we could change, which way should we start moving from here?

<a id="learning-rate"></a>

One decision remains. Given a slope, how big a step should you take? Multiply the gradient by a factor, then subtract the result from the old position. The factor that scales the update is called the **[learning rate](../../appendix/glossary.md#term-learning-rate)**.

Take a [learning rate](../../appendix/glossary.md#term-learning-rate) of 0.1 and use both slopes you just calculated. The first dial moves to 3 − 0.1 × (−4), which gives 3.4. The second moves to 5 − 0.1 × 2, which gives 4.8. The signs have taken care of which way to move, and the first dial has moved 0.4 while the second has moved only 0.2. Put the new coordinates back into the same [loss function](../../appendix/glossary.md#term-loss-function). The result is 5 + 2.56 + 0.64, or 8.20. We're downhill. For the next step we'll need the slopes at (3.4, 4.8).

## Must we really try each dial in turn?

Trying two dials by hand was easy enough. With billions of them, would we have to nudge dial one, run the entire calculation again, nudge dial two, run the calculation again, and carry on like that before we could take a single step?

<a id="backpropagation"></a>

For models that link many stages of computation, there's an efficient method of keeping the accounts called **[backpropagation](../../appendix/glossary.md#term-backpropagation)**. First, work forward through the batch. Each calculation hands its result to the next until you arrive at the loss. Then work backward along those paths. How sensitive is each step to a small change in what came before it? Putting these sensitivities together tells you how an earlier parameter affects the final loss. If the same parameter feeds several paths, their contributions have to be combined. The backward calculation reuses work across parameters, saving you a separate trial run for every dial.

[Backpropagation](../../appendix/glossary.md#term-backpropagation) calculates the slopes. How you use those slopes to update the numbers is a further decision. In the last section you tried a straightforward update rule. A classic 1986 paper in *Nature* by David Rumelhart, Geoffrey Hinton, and Ronald Williams showed how [backpropagation](../../appendix/glossary.md#term-backpropagation) could be used to train multilayer networks. For now it's enough to know what the bookkeeping buys you.

Go back to the shower and you can see where that comparison runs out. In the shower you mostly have one handle to think about, and you're aiming for water that feels comfortable to you. A model's dials affect many examples at once. What counts as an improvement depends on the chosen loss and the material you measure. The slope for one batch of reviews may differ from the slope for diners as a whole. Think of real hills, too. Following the slope underfoot could take you to a hollow, with a deeper valley out of sight beyond the ridge. Even a slope of zero here doesn't establish that you've reached the lowest point.

## Try three step sizes on the same hillside

<a id="part-two-lab"></a>

Take the two-dial map from above and return to (3, 5). On paper, draw x horizontally and y vertically. Mark the starting point and the bottom at (5, 4). Keep everything the same except the [learning rate](../../appendix/glossary.md#term-learning-rate). Here's a recipe for one step.

1. Use the **old** position to calculate both slopes. For x, use 2 × (x − 5). For y, use 2 × (y − 4).
2. For each coordinate, subtract the [learning rate](../../appendix/glossary.md#term-learning-rate) times the slope you just calculated from its old value. Mark the new position on the paper.
3. Recalculate the loss at the new position. Compare it with the previous loss, then go back to step 1. Every time you try a different [learning rate](../../appendix/glossary.md#term-learning-rate), start over from (3, 5).

Try 0.25 first. On step one, x moves to 4 and y moves to 4.5. The loss falls from 10 to 6.25. Try the next step before looking below. Now repeat from the start with rates of 0.01 and 1.1, taking two steps with each. Which journey looks like a cautious shuffle? Which one takes you clear across the valley and back again?

<details>
<summary>Check the first two steps and look ahead to step five</summary>

| [Learning rate](../../appendix/glossary.md#term-learning-rate) | Position after one step | First loss after moving | Position after two steps | Second loss | Loss after five steps |
|---|---|---|---|---|---|
| 0.01 | (3.04, 4.98) | 9.802 | (3.0792, 4.9604) | 9.612 | 9.085 |
| 0.25 | (4, 4.5) | 6.250 | (4.5, 4.25) | 5.313 | 5.005 |
| 1.1 | (7.4, 2.8) | 12.200 | (2.12, 5.44) | 15.368 | 35.959 |

Losses are rounded to three decimal places for display. Keep full [precision](../../appendix/glossary.md#term-precision) between steps. With 0.01 you're getting closer, just slowly. At 0.25 each coordinate halves its distance from the bottom on every step. At 1.1 you leap from one side to the other and land further away each time. The downhill direction was correct at every starting point. You overshot.

</details>

Two questions to try. First, use a [learning rate](../../appendix/glossary.md#term-learning-rate) of 1 and take two steps from (3, 5). Does the loss keep growing, or is there another possibility? Second, if a review classifier has very low loss on its last batch of practice reviews, is that enough to know how it will do for a new restaurant tomorrow?

<details>
<summary>Check your reasoning</summary>

At a rate of 1, the first step takes you to (7, 3) and the second returns you to (3, 5). The loss is 10 in both places. When you cross the bottom, the distance can grow, shrink, or stay the same, depending on the step size and the shape of the slope. As for the new restaurant, low loss tells you how the selected measure read on the material you tested. Try representative reviews from the new restaurant that weren't used to choose the parameters, then check the predictions against their labels.

</details>

## Can a perfect gradient deal with “not awful”?

The [language model](../../appendix/glossary.md#term-language-model) in your chat assistant went through a training [loop](../../appendix/glossary.md#term-loop) of this kind. Take a batch of text, measure how the model predicted the target tokens, work backward through the computation to get the gradient, update the parameters, and go on to another batch. Nobody sat down with a dictionary to prescribe what had to come after each word. A great many small corrections changed the way the model scores possible next tokens.

Two limits are worth carrying forward. You can get the gradient of a step exactly right and still increase the loss by choosing too large a [learning rate](../../appendix/glossary.md#term-learning-rate). And you can tune the parameters as well as the model allows and still run up against limits on what it can take in or what it can do with the input.

Remember the review exam? “Tasty” and “not tasty” looked exactly alike on our six dials. Suppose we're generous now and give *not* a score of its own. Add “not tasty” and “not awful” to the exam along with “tasty” and “awful.” Can a machine that just adds individual scores get the whole set right this time? In the next chapter we'll put it to the test.

## Sources

- [Loss landscapes and gradient descent in Dive into Deep Learning](https://d2l.ai/chapter_optimization/gd.html)
- [PyTorch tutorial on forward computation and the backward calculation of gradients](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html)
- [Rumelhart, Hinton, and Williams, Learning representations by back-propagating errors, 1986](https://doi.org/10.1038/323533a0)
- [Parameter counts in the Qwen2.5-7B model card](https://huggingface.co/Qwen/Qwen2.5-7B)

[Contents](../../README.md) · [Glossary](../../appendix/glossary.md) · [← Previous](02-01-learning.md) · [Next →](02-03-layers.md)
