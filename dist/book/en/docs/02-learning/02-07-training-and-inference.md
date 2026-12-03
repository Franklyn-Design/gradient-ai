# Chapter 14 · Has the assistant learned again just by reading my letter?

[Contents](../../README.md) · [Previous chapter · How can a computer learn when nobody marks each answer?](02-06-learning-signals.md)

**About 7 minutes. Prepare two sheets of paper.** On one write “rule we kept,” and on the other “letter we received this time.” In a moment you'll swap sheets yourself to see how many ways there are to change an answer.

## Same letter, different decision. What changed?

“Please move my booking to the next session.” The book club's shift assistant files the request under “other.” Lin adds a note. “The member means changing their event slot. We call that a request to reschedule.” The assistant reads the letter again and files it under “reschedule.” It looks as though you've just taught it something. If you open a blank ticket and give it only the original request, will it make the same decision?

Check two things first. What did the assistant see this time? And did anyone update the decision method shared across all letters? Observing a different decision on the second attempt can't tell you which changed.

Imagine a new staff member practicing at school. A teacher marks a stack of old letters, and the trainee uses them to revise a sorting handbook. On the job, the trainee consults the handbook for a new letter and can read an attached note if anything is unclear. The analogy has a limit. A real person may carry a lasting impression away from one shift. Whether a computer retains information depends on whether the system saves a record, retrieves it next time and arranges any new learning.

## Use old letters to choose a rule sheet

For now, reduce the club's task to two categories, “reschedule” and “other.” Three old letters arrive with the staff's original decisions clipped to the side of the desk.

| Old letter | Category when processed |
|---|---|
| I'd like to reschedule and switch to Saturday's session. | Reschedule |
| Please help me switch to a later session. | Reschedule |
| I'd like to renew a book. | Other |

The desk also holds two candidate rules. A says that whenever the text contains “reschedule,” mark it reschedule. Put everything else under other. B marks a letter reschedule if it contains either “reschedule” or “switch to” and marks everything else other. Draw a circle for each correct decision. Keep whichever rule sheet gets more circles.

A gets the first and third letters right, earning two circles. B gets all three right, earning three. Keep B and put away the old letters. You've simulated **[training](../../appendix/glossary.md#term-training)** on paper by [selecting a method](../../appendix/glossary.md#term-training) for future use from its performance on known examples. Real [language models](../../appendix/glossary.md#term-language-model) typically compute errors across many batches of material and adjust large numbers of [parameters](../../appendix/glossary.md#term-parameter). Our two settings let you see exactly what happened to the sheet labeled “rule we kept.”

## Take the next shift with the same rule sheet

Copy B onto a card you can't rewrite. A new letter arrives. “Can you help me switch to Sunday morning next week?” Circle “switch to” and output “reschedule.” This is **[inference](../../appendix/glossary.md#term-inference)**, [using the selected method on an input](../../appendix/glossary.md#term-inference) to produce a prediction or answer. You handled a new letter because the old rule still applies.

Now put the opening letter back, “Please move my booking to the next session.” To make the experiment reproducible on paper, agree that the assistant checks all the text in the letter and any accompanying note. Use B for each of the following three trials and begin each with a blank ticket.

| Ticket | Text visible to the assistant this time | Category under rule B |
|---|---|---|
| One | Original letter only | Other. Neither trigger phrase appears |
| Two | Same letter, with a note saying “Ticket note: the member wants to reschedule” | Reschedule. The attachment contains “reschedule” |
| Three | Same original letter, attachment removed | Other. The input again contains neither trigger |

A real assistant can use richer clues than keywords and might give different answers from the table. This little device establishes a narrower point. **Changing the visible material is enough to change the output of the same rule.** If you want the note to appear next time, a product can store it and attach it to a new ticket. Retrieving a record and changing a [model](../../appendix/glossary.md#term-model)'s internal [parameters](../../appendix/glossary.md#term-parameter) are two distinct operations.

```mermaid
flowchart LR
    A["Previously sorted letters"] --> B["Compare candidates and keep B"]
    B --> C["Fix rule B in place"]
    C --> D["Use the current letter and any visible notes"]
    D --> E["Assign the category"]
    E --> F["Save subsequently confirmed errors separately"]
    F --> G["Start another round of learning and testing"]
```

## Try it · What would it take to change the rule you keep?

Get the original three letters out again. Add one newly processed example, “I want to move my booking to next week's session,” confirmed by staff as reschedule. Give B a competitor, C. C keeps B's two triggers and also recognizes the word “move.” First draw the circles for both rules on the four letters. Then ask which one would file “Please move my booking to the next session” under reschedule without an attached note.

<details><summary>Check the two scores and the final trial</summary>

B gets three out of four right, and C gets four. If you keep C based on these old letters' scores, you've replaced the rule sheet used for everyone. Now “move” triggers reschedule even without an attachment. All that winning says is that C beat these candidates on these old letters. If a new letter says “Please move the projector to the entrance,” C will also mark it reschedule. The keyword fails to distinguish moving an event booking from moving an object. To find out whether changing rules is worthwhile, you still need fresh letters resembling actual shift work.
</details>

## Common misconceptions

**“It changed its mind once, so it'll remember from now on.”** Open a ticket without the message history and record what material it sees. That comparison can help identify the effect of the note. To establish that the underlying [model](../../appendix/glossary.md#term-model) was updated, inspect the version or [training](../../appendix/glossary.md#term-training) records.

**“Learning is finished, so an answer costs nothing to compute.”** Even with fixed rules, processing a new letter requires reading the input and computing the result. When a chat [model](../../appendix/glossary.md#term-model) generates a reply, it usually calculates the next [token](../../appendix/glossary.md#term-token) repeatedly from the text so far until it finishes. A long reply takes many more steps. [Hugging Face's guide to text generation](https://huggingface.co/docs/transformers/llm_tutorial)

## Go further · Which costs more, a single large job or repeated use?

[Training](../../appendix/glossary.md#term-training) can involve reading large quantities of material repeatedly, retaining intermediate results needed for updates, and computing adjustments for each [parameter](../../appendix/glossary.md#term-parameter). When using a fixed [model](../../appendix/glossary.md#term-model), you can usually skip the work needed to update its [parameters](../../appendix/glossary.md#term-parameter). Input length, amount of generated output and the number of simultaneous requests can still affect the cost.

Try a pure arithmetic problem. Suppose the club calls a predefined amount of computation “one unit.” One [training](../../appendix/glossary.md#term-training) run costs 600 units. Classifying each letter costs 3 units on average. Then 200 classifications cost 600 units and 2,000 cost 6,000 units. This imaginary ledger uses no electricity prices or vendor fees. Even if a single use is much cheaper, the long-term total depends on how many calls you make. If the job changes to writing long replies, estimate its usage afresh before borrowing the “3 per call” figure.

**An expert's perspective.** Ask whether work has to wait for the letter to arrive. You could classify the entire library catalog before dawn each day, leaving readers to look up the results when they open the page. To classify a freshly written letter, you have to receive it first. Computing in advance shifts the time spent to an earlier moment and raises the question of when the results need refreshing. Recording when a result was served, which version was used and which material was visible is more reliable than guessing what happened behind the scenes from one fast or slow response. [Google's explanation of precomputed and on-demand inference](https://developers.google.com/machine-learning/crash-course/production-ml-systems/static-vs-dynamic-inference)

## Recap and self-check

Distinguish updating the shared decision method, preparing the material visible on this occasion and producing an answer with the method. When an assistant's answer changes, you have concrete things to check, including the rule version, the current input and whether past records were retrieved.

<details><summary>① If you use B on a hundred different letters, will it acquire more triggers on its own?</summary>

Under this chapter's rules, no. B is a fixed card. Reusing it on many letters leaves it the same card.
</details>

<details><summary>② You open another ticket and yesterday's note is still visible. Can you conclude that the internal settings changed?</summary>

Not yet. The system might have retrieved yesterday's saved record and included it with the letter. You need additional evidence to distinguish these situations.
</details>

<details><summary>③ One job costs 3 units per use and another costs 30. Which is bound to cost more over a month?</summary>

You also need to know how many times each job was done. Multiply its average usage per call by its own number of calls for the cumulative usage.
</details>

**Chapter terms** · [Training](../../appendix/glossary.md#term-training) · [Inference](../../appendix/glossary.md#term-inference) · [Parameter](../../appendix/glossary.md#term-parameter) · [Token](../../appendix/glossary.md#term-token)

[← Chapter 13 · How can a computer learn when nobody marks each answer?](02-06-learning-signals.md) · [Look up a term](../../appendix/glossary.md) · [Back to contents](../../README.md) · [Chapter 15 · Two mail sorters each got eight letters right. Which would you choose? →](02-08-classification-metrics.md)
