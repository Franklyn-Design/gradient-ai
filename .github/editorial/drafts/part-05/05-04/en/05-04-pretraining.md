# Chapter 35 · Who Turned All That Text into Practice Questions?

[Contents](../../README.md) · [Part V introduction](../00-guide/part-5.md)

The school lost-and-found needs someone to write notices. You hand a new helper an old logbook and forget to leave any practice questions. The next day she can already finish “Umbrella found. Go to…” in the familiar style. Who gave her the answers? Cover the right-hand side of a line with a slip of paper and you can set yourself a question from the very same text.

<a id="shifted-targets"></a>
## How Many Questions Fit on One Line?

Here’s an invented notice. For pencil-and-paper arithmetic we agree to split it into four pieces. The bars mark their boundaries. A real [token](../../appendix/glossary.md#term-token) can be shorter, and a place name like the ones in the previous chapter can take several pieces.

**Umbrella found. | Go to | the east gate | to collect it.**

Cover the last three pieces. With only “Umbrella found.” visible, guess the next piece. Slide the paper one space to the right and the uncovered words, “Go to”, give you the answer. For the next question you start with “Umbrella found. | Go to”. This time you have to supply a place. The last question already gives you the east gate and asks you to predict “to collect it.” Four pieces yield three questions under our rules. We add no special beginning or ending markers and never run a question across a line break.

You could lay out all three questions on the desk at once. Just cover the answer and everything after it on each copy. A computer can score multiple positions together too, provided a position making a prediction can’t peek at what comes later. The answer was in the logbook all along, ready to be uncovered at marking time. Obtaining a learning signal from the material itself in this way is called [self-supervised learning](../../appendix/glossary.md#term-self-supervised-learning).

```mermaid
flowchart LR
 A["Given: Umbrella found."] --> B["Check against: Go to"]
 C["Given: Umbrella found. / Go to"] --> D["Check against: the east gate"]
 E["Given: Umbrella found. / Go to / the east gate"] --> F["Check against: to collect it."]
```

## What Does Posting the Same Notice Twice Teach?

Originally there were only two lines. The second was identical to the first except that it named the west gate. The notices could refer to two different umbrellas. Someone copying the records then made an extra copy of the first line. Of the three lines starting with “Umbrella found. | Go to”, two now continue with the east gate and one with the west gate.

Imagine a helper whose only skill is counting. Assigning chances according to the notices in front of her, she gives the east gate two chances out of three. Erase the duplicate and the share falls to one half. Both exercises come with answers, yet the copy didn’t add another umbrella to the school. Which texts go into the collection, and how often a passage turns up, changes the mix of answers a learner encounters. A real predictor computes its own scores. Its chances needn’t match our helper’s counts.

Take just the location question on the original east-gate notice. Lift the paper and the answer is “the east gate”. Suppose a [language model](../../appendix/glossary.md#term-language-model) gives that answer a one-in-four chance in one attempt and a three-in-four chance in another. Under the usual scoring rule for this exercise, the first attempt incurs a larger error and the second a smaller one. You are comparing the chances assigned to the same observed answer. There is no fixed pass mark. A learning procedure uses differences like these to adjust internal numbers called [parameters](../../appendix/glossary.md#term-parameter). Many sentences use those same numbers, so an adjustment prompted by one notice may affect predictions elsewhere. The broad initial learning that lays a foundation for later uses is called [pretraining](../../appendix/glossary.md#term-pretraining). Here we’re studying a left-to-right text predictor. The logbook explains where its practice answers come from. It contains no box that asks the learner to verify where a particular umbrella can be collected **today**.

## What Did “300 Billion” Count?

In their 2020 GPT-3 paper, the researchers report processing a total of 300 billion [tokens](../../appendix/glossary.md#term-token) for each [model](../../appendix/glossary.md#term-model) size. Find the Wikipedia row in Table 2.2. The collection contained roughly three billion [tokens](../../appendix/glossary.md#term-token), and the amount drawn from it was equivalent to about 3.4 passes over the collection. For the filtered Common Crawl web collection, the figure was about 0.44 passes. A figure of 0.44 means the amount used adds up to 44 pieces for every 100 in the collection. The table reports equivalent passes calculated from aggregate usage. They don’t imply that every article was read equally often. [Brown and colleagues, 2020, section 2.2 and Table 2.2](https://arxiv.org/pdf/2005.14165#page=9)

So 300 billion doesn’t count distinct web pages or establish that every notice on the internet was included. A single duplicate in our logbook increases the amount of practice without adding a new location. At full scale, computers also have to score candidate continuations at many positions and calculate adjustments to the internal numbers. For the largest GPT-3 [model](../../appendix/glossary.md#term-model) the researchers estimated about 3.14 × 10²³ floating-point operations, a count of arithmetic operations on machine-represented numbers. That gives a sense of the computational work. To estimate an electricity bill you’d need information about the equipment’s running time, energy use and the price per unit of electricity. [GPT-3 paper, Appendix D, Table D.1](https://arxiv.org/pdf/2005.14165#page=46)

## Try It: Keep Separate Tallies for Practice and New Material

Keep the east-gate original, the west-gate original and the east-gate copy. Work through all three lines twice. How many next-piece answers did you check? How many asked for a location? Suppose you first remove the copy and still make two passes. What are the two counts now? Finally, count how many distinct complete notices you had in each arrangement.

<details><summary>Open the logbook and check your tallies</summary>

With the copy you have three lines per pass and three questions per line. Two passes give eighteen checks. One question per line asks for a place, so there are six location checks, four east and two west. Without the copy you have two lines per pass, twelve checks in total, and four location checks, two for each gate. There are only two distinct complete notices in either arrangement. A check here means scoring a position. Several positions can be processed together, so eighteen checks needn’t mean eighteen separate updates to the internal numbers.
</details>

## Common Misunderstandings

**If the helper can write a convincing notice, can she tell me where to go?** Give two helpers the same old logbook and they’ll find the same patterns to count. But someone might have moved the umbrella to the west gate this morning. You’d need its latest record to tell the owner where to go. “Please collect it at the east gate” can be fluent and polite and still send you to the wrong place.

**After reading all those conversations, won’t the helper do what I ask?** Ask for “just the location” and she might continue the notice with “Please bring identification.” Someone who has read a library full of notices and courteous replies can certainly produce polite language. But the exercise kept asking “What came next in the old text?” It didn’t specifically score whether the reply gave just the place this time. Trying those two tests on the same request gives us a starting point for the next chapter.

## Going Further: What If the Copy Lands on the Exam?

Put the original east-gate notice in the practice pile and its duplicate on the exam. You might feel confident filling in the blank after “Go to”. Yet the result can’t distinguish remembering yesterday’s exact line from handling an unfamiliar notice. To test the latter, you could group an original notice with its reposts first, and assign each whole group either to practice or to the exam. To test whether the helper can verify a *current* location, you’d also need to provide dated records and ask a question that requires checking them. Those are three different claims to investigate.

The GPT-3 researchers checked for overlaps between their learning material and evaluation questions. They reported omissions in their filtering procedure and analysed the issue afterwards. When a score looks impressive, find the discussion of overlap and see what the authors checked and what they couldn’t rule out. That gives you firmer ground for interpreting the score than asking the system whether it has seen a question before. [GPT-3 paper, section 4](https://arxiv.org/pdf/2005.14165#page=29)

[← Chapter 34 · On Whose Map Are the East and West Gates Neighbours?](05-03-embeddings.md) · [Contents](../../README.md)
