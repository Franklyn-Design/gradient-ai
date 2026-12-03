# Chapter 28 · After four shift changes, what does the library request still remember?

[Contents](../../README.md) · [← Chapter 27 · How does a sliding window find the edge of a label?](04-05-convolution.md)

**Difficulty ⭐⭐☆☆☆ · About 8 minutes.** Take a sheet of paper and fold the left half out of sight. When you find a question the right-hand record can't possibly answer, open the left half.

The library is holding some books for readers to collect. The early shift hears, “Collect this one at the East branch.” The next hears, “Change the day to Friday,” and the next, “It's been wrapped.” Every shift writes its latest news on a sheet and passes it to the next shift. The old sheet is taken away. On the fourth shift someone asks, “Where do I go to collect it?” The librarian unfolds the paper. It says only, “It's been wrapped.”

Change the first message to “Collect this one at the West branch” and run through the handovers again. The fourth shift gets exactly the same sheet. However sharp the librarian is, the sheet doesn't contain enough information to choose East or West. Lay out the two sets of notes side by side and find the shift at which the records first became identical.

## Each shift receives two things

Each shift receives the previous shift's note and one new message. The librarian must use the same rules to write a fresh note. Draw three circles along the route and put a librarian in each. They look like three separate jobs, yet all three use the same handover manual. If two more messages come in tomorrow, you can process them in turn without writing a special rule for message five.

That is the basic idea of a **[recurrent neural network](../../appendix/glossary.md#term-rnn)**, or **[RNN](../../appendix/glossary.md#term-rnn)**. At each position the [network](../../appendix/glossary.md#term-rnn) combines the numbers left by the previous step with the current input to calculate new numbers to pass to the next step. This set of numbers is the [hidden state](../../appendix/glossary.md#term-hidden-state). “Hidden” means it is an intermediate record in the calculation. Individual numbers seldom come with names in advance. You generally have to study their behaviour to understand what they represent. The rule that replaced the entire sheet was intentionally poor. A real network can learn to retain more useful clues.

```mermaid
flowchart LR
 A["Blank note plus collection branch"] --> B["First note"]
 B --> C["Include the changed date and write a new note"]
 C --> D["Include the wrapping news and write another note"]
 D --> E["Answer where to go"]
```

## Decide when to erase and when to write

Unfold the page. Reserve the left half for the collection branch and the right half for the latest message. Start with both blank. Whenever a message explicitly gives a collection location, erase the old name on the left and write the new one. For other messages, pass the left side on as it stands. Work through the notes from the beginning, covering the next row each time.

| Message heard this shift | Left column passed on | Right column passed on |
|---|---|---|
| Collect at East | East | Collect at East |
| Change to Friday | East | Change to Friday |
| Already wrapped | East | Already wrapped |
| Switch collection to West | West | Switch collection to West |

Why change the last row? If “remember for a long time” meant “never erase the first entry,” a reader who changed branches would be sent to the wrong place. The difficulty is deciding how much of the old record to keep, how much new information to add and which part of the record to show when answering.

A **[long short-term memory](../../appendix/glossary.md#term-lstm)** network, or **[LSTM](../../appendix/glossary.md#term-lstm)**, adds a dedicated path that carries memory through the handovers. Common [LSTM](../../appendix/glossary.md#term-lstm) implementations calculate several sets of numbers between zero and one. These control how much old memory to retain, how much candidate content to write and which parts of memory to expose. They're often called “gates.” A gate can be partly open, and each component can open to a different extent. Here the analogy ends. We wrote “update only on a location message” into the librarian's manual. A network usually learns its gates from data and may never reserve any one cell for the location alone.

## Try it · Challenge the handover manual

Make two sequences of messages. Start A with “Collect at East” and B with “Collect at West.” Follow both with “Come on Friday” and “Already wrapped.” Try the “copy only the latest message” manual and the “keep two columns” manual on each sequence. Which manual produces exactly the same records after the second shift? Now add “Switch collection to North” to the end of both routes. Is it an error if the two sheets agree this time?

<details><summary>Check when matching records would send a reader to the wrong branch</summary>

If you copy only the latest message, the two records agree after “Come on Friday” even though the correct collection branches still differ. Information has been lost. With two columns the records first agree when the branch explicitly changes to North, which is now the correct answer for both readers. Judge memory by the questions it will need to answer.
</details>

## Common misconceptions and a closer look

**Does a long sequence guarantee forgetting?** A well-designed retention path can pass a number along unchanged for a long time. More steps may make it harder to learn what to retain. Length alone cannot tell you that a particular answer must be wrong.

Consider another difficulty. Suppose the early shift's record changes a little and every shift passes on only half of that difference. After one shift half remains, after two shifts one quarter, and after ten shifts less than one thousandth. During [training](../../appendix/glossary.md#term-training), the [gradient](../../appendix/glossary.md#term-gradient) traced back from the final error also passes through a chain of local multipliers. If their product is tiny, early positions receive little useful signal for making adjustments. Losing the location on the handover sheet and struggling to send feedback from the final error to the early shift are distinct problems. The memory path in an [LSTM](../../appendix/glossary.md#term-lstm) can help with the second. Learning when to open its gates still needs an appropriate objective and examples. [A recurrent network step by step](https://d2l.ai/chapter_recurrent-neural-networks/rnn.html) · [The LSTM memory path and its three sets of gates](https://d2l.ai/chapter_recurrent-modern/lstm.html)

**One more question.** Suppose the fourth shift suddenly asks, “Which shift changed the date?” Even our two columns cannot answer. Another option is to keep every shift's card, then choose which cards to consult when the question comes in. We'll try that in the next chapter.

**Chapter terms** · [RNN](../../appendix/glossary.md#term-rnn) · [LSTM](../../appendix/glossary.md#term-lstm) · [hidden state](../../appendix/glossary.md#term-hidden-state)

[← Chapter 27 · How does a sliding window find the edge of a label?](04-05-convolution.md) · [Glossary](../../appendix/glossary.md) · [Contents](../../README.md) · [Chapter 29 · Which card tells us where to collect the book? →](04-07-attention.md)
