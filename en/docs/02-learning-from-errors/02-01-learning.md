# Chapter 5 · Learn to judge a review without writing every rule

Part One left us looking at a table of probabilities. Give a [language model](../../appendix/glossary.md#term-language-model) “I'm hungry and I'd like to eat” and it ranks all sorts of possible next pieces. Nobody had to write a rule that says, “After *eat*, try a food, but leave room for the word *something* first.” Where did the model get its knack for scoring those pieces?

Let's step back to a much smaller problem. A restaurant has received a few hundred reviews. The owner wants to know how many diners were pleased with their meals and how many were disappointed. Could you teach a computer to sort them? In this chapter you'll adjust six numbers yourself. In the next, you'll hand the work over to the machine. By Chapter 8, we'll have our original question back in view. How does it learn to fill the next position in a piece of text?

## How far can you get by writing rules?

You get to be the programmer for a moment. A sheet of paper will do. Write down a few rules a computer could follow. The first two reviews look easy.

> Great flavor, generous portions. We'll be back.<br>
> Soup all over the bag. Awful. Don't bother.

You could give a thumbs-up to reviews containing *great*, *tasty*, or *we'll be back*. Give a thumbs-down to *spilled*, *awful*, or *don't bother*. So far, two out of two. Here comes the next batch.

> Two hours for our food, but the first bite was worth the wait.<br>
> It was okay, I guess. Filled me up.<br>
> Tasty? As if. All I could taste was salt.

“Two hours” sounds like a complaint until you get to the second half. Is *okay* a mild endorsement, or is the diner politely telling you they'll eat somewhere else next time? The third review contains *tasty* in black and white, yet the person who wrote it is practically spitting out their dinner.

You add an exception for *tasty* followed by *as if*. You add another for a complaint about the wait followed by *but*. Then somebody writes, “How generous of the chef to include a free hair in my rice.” The new rules are no help. There's a difference between recognizing what someone meant and writing a set of instructions that will still work on the next batch of reviews.

## Give six expressions their own dials

Suppose you have several thousand old reviews, each with someone's judgment written next to it, positive or negative. Can we use those examples to set up a small scoring machine?

Pick six expressions to watch for. Ours are *tasty*, *awful*, *slow*, *fragrant*, *okay*, and *as if*. Give each a score. For every review, add the scores of the expressions it contains, counting each at most once and ignoring capitalization. Everything else gets skipped. A total above zero means the machine predicts positive. Zero or below means negative. A person chose the expressions and set the dividing line. The six individual scores are still up for grabs.

Start them all at zero. Give the machine an adjustment rule simple enough to follow on paper. When it misses a positive review, add one to each expression that appeared. When it misses a negative, subtract one from each. Leave the scores alone if it was right.

1. “Very tasty,” labeled positive. With *tasty* worth zero, the machine predicts negative. It was wrong, so raise *tasty* to +1.
2. “Tasty? As if,” labeled negative. *Tasty* is +1 and *as if* is zero. The total is positive. Another mistake. Subtract one from each. Now *tasty* is zero and *as if* is −1. Read the review again and you get −1, the right side of the line. But “Very tasty” has slipped back to zero.
3. Along comes “Really tasty,” labeled positive. Raise *tasty* to +1 again. Now “Very tasty” scores +1, and “Tasty? As if” scores zero. Remember what you decided about zero? Both reviews finally land on the right side.

“Slow, but wonderfully fragrant” sets up another tug-of-war. If both scores start at zero and the diner gave a positive rating, the rule will initially raise both. Let the next diner call dinner “slow and awful,” and *slow* may get pulled back down. The same number receives feedback from different reviews. After enough combinations, some scores may become useful guides. Others may remain decidedly ambiguous. At any point you can run an earlier review through again to see who benefited and who lost out.

<a id="parameter"></a>

An adjustable number in the model that affects its judgments is called a **[parameter](../../appendix/glossary.md#term-parameter)**. Picture a dial for each of our six scores. Here you can point to one and say, “This dial controls *tasty*.” In a [large language model](../../appendix/glossary.md#term-llm), many numbers work together. You generally can't point to one and say, “This one controls recipes.”

<a id="training"></a>

Repeatedly comparing predictions with examples and adjusting the parameters in response is called **[training](../../appendix/glossary.md#term-training)**. You just acted as the training program on paper. Write the same instructions in code and the computer can make the adjustments itself. The number of passes and the order in which the reviews arrive can affect where the scores end up.

<a id="machine-learning"></a>

Using examples or experience to improve a computer's performance on a task is called **[machine learning](../../appendix/glossary.md#term-machine-learning)**. People still choose the task, the material, the scoring method, and how to adjust it. They no longer have to spell out the verdict for every new way of saying “Tasty? As if” or “free hair in my rice.”

Once the little machine is trained, copy its six scores onto an index card and put the old reviews in a drawer. It can still score a new review. Learning that *fragrant* often earns points doesn't require looking up the wording of all those earlier reviews at serving time. Whether a larger model can also memorize some of the text it has seen is a question we'll return to in Chapter 9.

## How does it do on a fresh sheet?

Imagine a machine with room for more expressions. It trains on 1,000 reviews and gets 998 of those same reviews right when you run them through again. Ready to put it on the restaurant's website? Hold on. Those figures are imaginary. The important detail is which reviews you just used to test it.

By chance, a few disgruntled diners mentioned the rain. Hardly any of the happy ones did. Giving *rain* a hefty negative score helps the machine get a few more of the practice reviews right. Tomorrow somebody writes, “Nothing better on a day of pouring rain than a bowl of that fragrant wonton soup.” If the penalty for *rain* is steep enough, a delighted customer's review goes straight into the complaints pile.

<a id="generalization"></a>

When something learned in training also works on previously unseen examples, we call that **[generalization](../../appendix/glossary.md#term-generalization)**. You may know exactly which answers to circle on last year's practice paper. It's another thing to work through a fresh paper covering the same material.

Set aside some reviews that resemble the ones you expect to encounter. Seal them in an envelope. Choose the scores using the other reviews, then open the envelope and give the machine its exam. If you inspect the mistakes and tune the dials specifically to fix them, you can learn from that exam. Next time you'll need another fresh one for an independent check. And the paper itself matters. Last winter's reviews of hot-soup restaurants might not be a good test for a cold-brew coffee shop this summer. Ask what was tested and whose comments made it onto the sheet.

> Some [machine learning](../../appendix/glossary.md#term-machine-learning) methods learn a series of yes-or-no branches from examples, building a *decision tree*. We picked addition because you can lay those six numbers on the table and trace every verdict. Different methods still face the same practical question. Will this work on examples the model hasn't seen?

## Try scoring the reviews yourself

<a id="part-two-lab"></a>

Write the six expressions on paper and give each an integer score. For each review, add up the matching expressions, once each. A zero total predicts negative. These are teaching examples, with labels assigned for the exercise. Two real diners who both write *okay* might well give the restaurant different numbers of stars.

| Practice review | Label |
|---|---|
| 1. Tasty. I'd order it again. | Positive |
| 2. Awful. Left it untouched. | Negative |
| 3. Slow service and awful food. | Negative |
| 4. Opened the lid. So fragrant! | Positive |
| 5. Okay. Would go back. | Positive |
| 6. Tasty? As if. Nothing but salt. | Negative |
| 7. Slow, but wonderfully fragrant. | Positive |
| 8. Too slow. My lunch break was over. | Negative |
| 9. Fragrant and tasty. | Positive |
| 10. The food was okay, but too slow. Never again. | Negative |
| 11. Soup all over the bag. | Negative |
| 12. Not tasty. I'll try somewhere else. | Negative |

Change one or two scores and count again. If “Tasty? As if” still comes out positive, try taking another point off *as if*. Write down your chosen scores and the number of correct predictions. Before opening the exam, you can enter these two teams into the competition as well.

| Team | tasty | awful | slow | fragrant | okay | as if |
|---|---|---|---|---|---|---|
| A | +2 | −2 | −1 | +2 | +1 | −3 |
| B | +2 | −2 | −3 | +4 | +1 | −3 |

Both teams score 11/12 on the practice sheet. Reviews 1 and 12 match precisely the same expression, *tasty*, and their labels are opposites. There's no separate entry for *not*. No set of six scores can get both right under these rules. Will the teams stay tied on the exam?

<details>
<summary>Open six new reviews and write down your predictions</summary>

1. Tasty, even if the service was a little slow.
2. Slow and awful. Goodbye.
3. Cold day, and the soup was still fragrant when I got home.
4. Not awful. I'd order it again.
5. Tasty? As if. It was cold.
6. Here sooner than expected, and tasty!

</details>

<details>
<summary>Check the exam labels and both teams' scores</summary>

The labels are positive, negative, positive, positive, negative, positive. Team A's totals are 1, −3, 2, −2, −1, 2. It gets 5/6. Team B's totals are −1, −5, 4, −2, −1, 2. It gets 4/6. Both teams can let *fragrant* outweigh *slow*, but Team B's larger penalty sinks the diner who enjoyed a tasty meal despite the wait. The fourth review matches only *awful*, so both teams miss it.

</details>

Try two questions. Review 11 contains none of the six expressions. How did the machine still get it right? And if you now adjust *slow* to get the first exam question right, can you treat the new score as an estimate for the next batch of customers?

<details>
<summary>Check your reasoning</summary>

No matches means zero points, which happens to predict the assigned negative label for review 11. Inspecting the exam and changing *slow* can teach you about the mistake. That review has now helped you pick the scores, so use fresh reviews for the next independent test. Six reviews also make for a small exam. A one-review lead doesn't settle which scores will work best across restaurants.

</details>

## Who turns billions of dials?

Look at the figures on your paper. You improved some judgments by changing six shared numbers. You also ran into a hard limit. No amount of clever adjusting can recover evidence from the word *not* when the machine never takes it in. Chapter 7 will put that problem on the table again.

What has this got to do with your chat assistant? A [language model](../../appendix/glossary.md#term-language-model) learns to score candidate tokens after a stretch of text. It too adjusts parameters using examples, though the task, the model's structure, and the scale of the calculation all change. And there's a nice twist. When the practice question is “Guess the next token,” the original passage already contains the answer in its next position. Nobody has to write a separate label for every blank. We'll slow that process down in Chapter 8.

There's a more immediate question. You had just six dials, and you already had to keep an eye on several reviews at once. A publicly documented model such as Qwen2.5-7B has billions of parameters. Who could try each of them in turn and decide which way to move it? Turn the page and you'll see how this book got its name.

## Sources

- [Jurafsky and Martin on text classification and word features in Speech and Language Processing](https://web.stanford.edu/~jurafsky/slp3/4.pdf)
- [Google's Machine Learning Crash Course on dividing data for training and testing](https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets)
- [Parameter counts in the Qwen2.5-7B model card](https://huggingface.co/Qwen/Qwen2.5-7B)

[Contents](../../README.md) · [Glossary](../../appendix/glossary.md) · [← Previous](../01-continuations/01-04-hallucinations.md) · [Next →](02-02-gradient.md)
