# Chapter 7 · Why “not bad” needs another layer

## Three words and four reviews

Chapters 5 and 6 gave us two things we needed to learn from examples. We have parameters we can adjust, and a gradient that tells us how a small adjustment would affect the loss. Yet even if we calculate every gradient perfectly, the little machine that gives each word a score and adds the scores up still runs into trouble over a review as short as “not bad.”

Try it yourself. The machine knows three words, **good**, **bad** and **not**. Pick a fixed score for each. When a word appears, add its score to the total. A total above zero gives a positive review. Zero or below gives a negative one. In conversation, “not bad” might be faint praise. For this exercise we've agreed to count it as positive. Can you find three numbers that get all four rows right?

| Review | Our label | Required score |
|---|---|---|
| good | Positive | Above 0 |
| bad | Negative | 0 or below |
| not bad | Positive | Above 0 |
| not good | Negative | 0 or below |

Start with +3 for “good” and −3 for “bad.” The first two rows are already right. Now turn to “not bad.” The word “bad” has put you three points in the hole. To bring the score above zero, “not” has to contribute more than three points. Try +4. The total is +1, so you have a third correct answer.

Look down one more row. You just set “not” to +4. Add the +3 for “good” and “not good” comes out at +7, a ringing endorsement. Perhaps you chose the wrong sign? Give “not” a score of −4 instead. “Not good” now gets −1, just as you wanted. Unfortunately, at −7, “not bad” has become the worst review on the page.

Pick fractions, thousands, anything you like. There's a way to see why the experiment will always come out wrong somewhere. Add the two rows that must be positive. Taken together, “good” and “not bad” contain good + not + bad, and their sum must be above zero. Now add the two rows that must be negative. Taken together, “bad” and “not good” contain bad + not + good, and their sum must be zero or below. That's the same three numbers. They can't add up both ways.

Even adding a common starting score to every review wouldn't help. It would appear twice on each side of the same contradiction. The trouble is the fixed contribution of “not.” We need it to raise the score beside “bad” and lower the score beside “good.” If you're tempted to create a separate entry for the phrase “not bad,” you've spotted exactly what was missing. You've supplied a combination as a new input, which changes the rules of the exercise.

## Let the first row of calculations look for a pair

What if we waited a step before giving a verdict? We could put in a row of little units whose job is to calculate something the original inputs didn't tell us separately.

Imagine four such units in a first layer. Two simply pass on whether “good” and “bad” appeared, sending a 1 for yes or a 0 for no. The other two are more interesting. Pair detector 1 looks for the simultaneous presence of “not” and “bad.” On “bad” alone it stays quiet. With both words there it sends a signal. Pair detector 2 does the same for “not” and “good.” This small machine only records presence. Hand it a long paragraph and it has no way to tell how far apart the words occurred or which word a particular “not” applies to.

At the second stage the unit making the decision receives those four numbers. Let's put in numbers small enough to check on paper. Each pair detector adds the two presence signals it cares about and subtracts 1.5. If the result is below zero, it passes on zero. Otherwise it passes on the result. For detector 1 on “bad” alone that's `0 + 1 − 1.5 = −0.5`, so zero goes forward. On “not bad,” `1 + 1 − 1.5 = 0.5`. This time we have a signal. Detector 2 applies the same rule to its own pair.

In the second layer multiply the “good” signal by 3, the “bad” signal by −3, detector 1 by 12 and detector 2 by −12. Add the four contributions. Cover the last two columns and see if you can work out the score for “not bad.”

| Review | Detector 1, not + bad | Detector 2, not + good | Final score | Verdict |
|---|---:|---:|---|---|
| good | 0 | 0 | +3 | Positive |
| bad | 0 | 0 | −3 | Negative |
| not bad | 0.5 | 0 | −3 + 12 × 0.5 = +3 | Positive |
| not good | 0 | 0.5 | +3 − 12 × 0.5 = −3 | Negative |

“Bad” still takes three points off in “not bad.” The pair, now separately visible, adds back six. Notice the sign of the other detector's output on “not good.” It too sends a *positive* 0.5. The negative sign comes in the next layer, where that signal is multiplied by −12. A number midway through the calculation is a little early to read as a thumbs-up or thumbs-down.

Could we have got away with stacking ordinary sums? Cross out the instruction that clips negative numbers to zero. If every stage just multiplies its inputs by fixed numbers, adds them up and adds a constant, you can work your way back through the brackets and collect terms. Ten layers later, you would still have one coefficient on each original input plus a constant. Our opening contradiction would apply again. The bend in the rule, where negative results stop getting through, is doing real work.

Real reviews give you more to do. “At that price I expected it to taste awful. It actually wasn't bad at all. Shame about the delivery.” Which judgment was an expectation, which came after dinner, and what exactly was disappointing? A later layer can combine clues that an earlier one has already calculated. That gives the network more to work with than a separate score for each word. It takes an investigation of a particular trained network to tell which layer actually does what.

<a id="artificial-neuron"></a>

We can now name the pieces. A little computational unit that receives numbers, combines them and sends on a new number is called an **[artificial neuron](../../appendix/glossary.md#term-artificial-neuron)**, or just a [neuron](../../appendix/glossary.md#term-artificial-neuron). The name came from biology. A cell in a brain communicates through complex electrical and chemical activity. For the [artificial neuron](../../appendix/glossary.md#term-artificial-neuron) we just used, you can write the whole job on a scrap of paper, down to what it sends when the sum is negative. Your pencil will get the same result.

<a id="network-and-depth"></a>

A **[layer](../../appendix/glossary.md#term-layer)** is a stage of computations that takes in the preceding stage's results and produces a new set of numbers. The row of units between our input and final answer is a **[hidden layer](../../appendix/glossary.md#term-hidden-layer)**. “Hidden” tells you where it sits. We had no difficulty opening it up and inspecting its four outputs. To count the layers here, count the stages that do the calculation. We compute the intermediate signals, then the final score, giving two layers. The input list doesn't count as another calculation.

Connect layers so that outputs from one become inputs to the next and you have a **[neural network](../../appendix/glossary.md#term-neural-network)**. **[Deep learning](../../appendix/glossary.md#term-deep-learning)** uses networks with many layers to learn from data. The depth is the number of successive stages the signal travels through, each of which can build on what came before. There's no universally agreed cutoff where one more layer makes a network officially deep. Getting an answer right still depends on the design, the examples and how the parameters are trained.

You might reasonably object that nobody *learned* the detector for “not bad.” We wrote it ourselves! We did. The hand-built example proves that a particular set of numbers can solve the problem. When training a [language model](../../appendix/glossary.md#term-language-model), engineers choose things such as the connections, the number of layers and the objective. They usually don't hand unit one in layer two a job description saying “recognize negation.”

Training starts the adjustable parameters at suitable values, many of them randomly initialized. As in Chapter 6, a batch of examples produces a loss at the far end. [Backpropagation](../../appendix/glossary.md#term-backpropagation) gives gradients for the parameters along the way. Updates made over many batches can shape the intermediate signals so that useful combinations get through. The trained network may act as though it picked up negation without sporting a single, identifiable “negation [neuron](../../appendix/glossary.md#term-artificial-neuron).” Several units can help carry the same clue, and one unit can respond to more than one kind of input. You still have to try examples you didn't train on to find out what the machine can do.

> **Why did people start paying so much attention to depth around 2012?**
>
> The idea of stacking layers was already decades old. In 2012 Alex Krizhevsky, Ilya Sutskever and Geoffrey E. Hinton reported striking results on ImageNet image classification. The task gave a system photographs and asked which of a thousand classes they belonged to. A large set of labeled images, an efficient way to perform the calculations on GPUs, and a set of training techniques came together on that particular task. The paper reported considerably lower classification errors than previous results. It gave researchers a concrete demonstration of useful cues learned across layers from images. It didn't establish a universal recipe of adding more layers to every problem.

## A list of numbers for a word

One thing is missing from the entrance to our network. How does a layer receive “good,” “bad,” “cat” or “fridge” in the first place?

Recall the vocabulary in Chapter 3. Suppose, just for illustration, that cat is entry 101, fridge is 102 and dog is 5802. Cat and fridge have nearly consecutive numbers. Cat and dog are thousands of entries apart. Yet “our cat needs a vet” and “our dog needs a vet” can be used in much the same setting. Renumber the vocabulary and the two pets will still need a vet. The distance between their ID numbers measures nothing of interest here.

So keep the ID for its proper job of finding a row in a table, and put a whole list of numbers in each row. A machine can adjust the numbers as it learns. One token now has a representation with many coordinates to work with.

<a id="vector"></a>

An ordered list of numbers like this is called a **[vector](../../appendix/glossary.md#term-vector)**. The learned vector looked up for a token is its **[embedding](../../appendix/glossary.md#term-embedding)**. The ID says which row to fetch. The numbers in the row are what go into the next calculation.

For illustration write down `[0.9, 0.1, 0.2]` for cat, `[0.9, 0.1, 0.1]` for dog and `[0.0, 0.8, 0.0]` for fridge. These are made-up coordinates. Compare cat and dog one entry at a time. The first two differences are zero. Only the last entry differs, by 0.1. Compare cat with fridge and all three differ, the first alone by 0.9. You now have a calculable sense in which two representations can be close, quite independent of how far apart the IDs are.

Actual rows can be much longer. What matters to training is the effect of the coordinates *together*, as processed by the rest of the network. Words that often occur around food bowls, vets and shedding have opportunities to acquire some similar features. Plug sockets, refrigeration and refrigerator controls offer different clues. Similar use, identical meaning and similar sentiment are three different claims, though. “Good” and “bad” often fit into exactly the same sentence slot. And you generally can't point to a single coordinate and read off “this is an animal.”

In 2013 Tomas Mikolov and colleagues explored how to learn word vectors from large collections of text and how to test them. One famous sort of test adds and subtracts vectors, then searches the candidate words for a nearby result. Can it complete an analogy such as “man is to woman as king is to ___”? Some relations show up in these experiments. Change the words, the training material or the search procedure and the top result can change. Getting near “queen” on an example doesn't give you an algebraic law of English.

Now look at “the canoe drifted toward the bank” and “after depositing her pay, she left the bank.” If the final token has the same ID, the lookup at the door retrieves the same row both times. The preceding text gives the subsequent layers different material to work with. By the end the numbers at the two positions can differ. An early position in a next-token model can't look ahead to a word the writer hasn't reached. As each later position comes along it can draw on clues that are now in its past. How it can reach a long way back is our next chapter.

We've connected the ID numbers in Chapter 3 to the [probability](../../appendix/glossary.md#term-probability) table in Chapter 1. Each input token gets its vector by lookup. Successive layers process those numbers. From the final position the model scores the candidates that could come next, and the scores can be turned into a [probability distribution](../../appendix/glossary.md#term-probability-distribution).

## Try a second layer on paper

<a id="try-layers"></a>

<a id="part-two-lab"></a>

Write four reviews down a page, in the order good, bad, not bad, not good. A spreadsheet works too. Keep them and their agreed labels fixed throughout. Cover the answer table until you've tried at least one column.

1. Give good and bad their usual +3 and −3. Set the score for not first to +4, then to −4. Write down all four totals each time. You can try a third value of your choice. How many of the four signs are right?
2. Keep the +3 and −3, give “not” no independent score, and connect the two pair detectors. Use the threshold of 1.5 and the final coefficients +12 and −12. Calculate all four reviews again.
3. Change a single setting. Raise both detectors' threshold from 1.5 to 2. Everything else stays the same. Which two reviews will lose their extra signal?

| Review | “not” adds 4 | “not” subtracts 4 | Pair detectors, threshold 1.5 | Pair detectors, threshold 2 |
|---|---:|---:|---:|---:|
| good | +3 | +3 | +3 | +3 |
| bad | −3 | −3 | −3 | −3 |
| not bad | +1 | −7 | +3 | −3 |
| not good | +7 | −1 | −3 | +3 |
| Correct | 3/4 | 3/4 | 4/4 | 2/4 |

The first two columns add a fixed contribution from “not” to both negated reviews. The third has two separate signals to correct them. In the last column, even when both members of a pair occur, `1 + 1 − 2 = 0`. Both pair detectors fall silent. If your marks are different, check what happens at exactly zero, then check whether you multiplied detector 2 by +12 or −12.

Those four check marks establish that a layered calculation can represent this rule. We chose the settings by hand. Finding them by training is a different experiment. Finding out whether a trained machine has learned something more useful than these four rows takes fresh reviews it never used for tuning.

## From a takeout review to your assistant

When a diner writes “a little expensive, but worth every penny,” the word “expensive” keeps its usual dictionary meaning. The attitude comes from the pieces working together. Networks with multiple layers can learn to represent such relationships from examples. Their actual division of labor can be more complicated than our two neatly named detectors.

We have adjustable parameters from Chapter 5, gradients from Chapter 6, and now a network that can build combinations from the representations it receives. Two problems remain. If every training example needs someone to mark it positive or negative, where will we find enough examples to learn a language? And in “Ming gave the keys to his mother because she had to get up early,” how can the position at “she” make use of “mother” a few words back? For both questions, our next experiment starts by covering the end of a newspaper sentence.

## Sources

- [Dive into Deep Learning on multilayer perceptrons and nonlinearity](https://d2l.ai/chapter_multilayer-perceptrons/mlp.html)
- [Krizhevsky, Sutskever and Hinton's 2012 ImageNet classification paper](https://proceedings.neurips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html)
- [Mikolov et al. on word vectors and analogies, 2013](https://arxiv.org/abs/1301.3781)

[Contents](../../README.md) · [Glossary](../../appendix/glossary.md) · [← Previous](02-02-gradient.md) · [Next →](02-04-attention.md)
