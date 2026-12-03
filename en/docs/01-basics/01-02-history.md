# Chapter 2 · From a Rulebook to an Assistant That Can Draft Replies

[Contents](../../README.md) · Part I · How Machines Learn to Decide

**About 9 minutes.** Start with [the email-sorting experiment in Chapter 1](01-01-learning.md). By the end of this chapter you can explain why “it can draft a reply” and “it sent the message” are two claims you need to verify separately.

Putting an email in the right folder, understanding an earlier arrangement it mentions, and drafting an appropriate reply feel like one continuous task to a person. Teaching a computer to do them posed different problems.

## An email about Friday

A teacher writes, “We can't get the classroom we discussed last Friday. Could we go back to the usual place?” You want an assistant to do four things. First, keep the message in your to-do folder. Find out what “the usual place” means. Draft a reply. Finally, send it once you give the go-ahead.

Looking at the finished interface, you might think someone suddenly invented an assistant that could do everything. Break down the email and you'll see that each generation of methods solved part of the problem and left another part for the next. We'll keep using the inbox as a thought experiment. Several historical milestones came from research on medicine, images, or translation. The original sources describe the actual tasks.

## First stop · Write down the experts' rules

Suppose the book club secretary hands you a duty manual. You could write, “If the sender is a teacher and the subject contains ‘change classrooms,’ add the message to the to-do list.” Encoding knowledge and rules like these to reach decisions was typical of early **[expert systems](../../appendix/glossary.md#term-expert-system)**. It's easy to ask why this message landed in the to-do folder. It matched that rule in the manual.

In the 1970s, Stanford's MYCIN research used rules supplied by experts to help assess infections and choose antimicrobial drugs. It showed how professional knowledge in a limited domain could be written as executable rules. Back in the inbox, the teacher wrote “go back to the usual place” and your manual lists only “change classrooms.” Adding one more rule is easy. Predicting every possible wording is hard. [Historical source: Stanford's MYCIN project retrospective](https://people.dbmi.columbia.edu/~ehs7001/Buchanan-Shortliffe-1984/MYCIN%20Book.htm)

## Second stop · Learn from examples which clues work

You've collected plenty of messages you sorted yourself. You can give some of them, with the correct categories, to a [machine learning](../../appendix/glossary.md#term-machine-learning) method and let it learn to judge the remaining messages. A new division of labor appears. People decide what “to-do” means. The system finds patterns in the examples.

Early on, people often chose the clues available for learning, such as whether a particular word appeared. For images, it's much harder to list every reliable way “cat ears” or “the edge of a wheel” can appear. [Deep learning](../../appendix/glossary.md#term-deep-learning) lets many layers of computation learn together how to extract and combine clues. In 2012, Krizhevsky, Sutskever, and Hinton demonstrated the approach on a large-scale image classification task. Abundant labeled images, the network design, and available computing power all contributed. The year 2012 marks an influential experiment. Researchers had already been studying [neural networks](../../appendix/glossary.md#term-neural-network) for years. [Original paper: classifying objects in photos (2012)](https://proceedings.neurips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html)

## Third stop · Where else in the email should we look?

You put the whole correspondence together. An old message says, “Last term we always met on the second floor of the library.” The new message says, “Go back to the usual place.” If a system looks only at the words close to “usual,” it will struggle to connect them to “second floor of the library” much earlier on.

Think of reading with a highlighter. When processing “the usual place,” give information at certain positions in the old message greater weight and information elsewhere less weight. This is **[attention](../../appendix/glossary.md#term-attention)**. The analogy has limits. You can show someone exactly which sentence you highlighted. The weights a [model](../../appendix/glossary.md#term-model) computes come from numerical operations. On their own they can't establish all the reasons a [model](../../appendix/glossary.md#term-model) gave a particular answer.

In 2017, Vaswani and colleagues proposed the **[Transformer](../../appendix/glossary.md#term-transformer)**, a computational architecture that uses [attention](../../appendix/glossary.md#term-attention) to connect information at different positions. The original paper demonstrated machine translation. Many later generative [language models](../../appendix/glossary.md#term-language-model) that predict text from preceding text used this approach. Back in our example, having a better way to connect distant words still leaves room for getting “the usual place” wrong. Even a [model](../../appendix/glossary.md#term-model) that's excellent at connecting text can't see an old message you didn't give it. [Original paper: how words in a sentence inform one another during translation (2017)](https://arxiv.org/abs/1706.03762)

```mermaid
flowchart TD
    A["Rule: put classroom changes in the to-do folder"] -->|Too many ways to phrase it| B["Learning: find clues in sorted messages"]
    B -->|Human-selected clues can miss relationships| C["Layered computation: learn combinations of clues from examples"]
    C -->|Need to connect distant passages| D["Attention: combine information across positions based on current content"]
    D --> E["Draft reply: ask the reader to confirm the place and date"]
    E --> F["Send: requires an authorized email tool and a send result"]
```

## Fourth stop · Write what comes next until you have a reply

Change the task again. This time the output is text. Many writing assistants use a generative [language model](../../appendix/glossary.md#term-language-model). Given the text so far, it estimates which pieces of text might follow, chooses one, and continues. Learning that task from large amounts of text makes the same computational method useful in many writing situations. To help it respond appropriately to “Please draft a short reply,” researchers also use examples of instructions and human feedback to adjust how it answers.

On November 30, 2022, ChatGPT opened for public testing as a conversational product. Being able to open a webpage and try it changed how people could access the technology. [Language models](../../appendix/glossary.md#term-language-model), dialogue systems, and [attention](../../appendix/glossary.md#term-attention) all predated that launch. [How OpenAI introduced its conversational product at the time](https://openai.com/index/chatgpt/)

The draft says, “Great, see you on the second floor of the library on Friday.” It might be exactly right. But suppose the old message also said, “The second floor will be closed for repairs on Friday.” The natural-sounding reply has missed the most important condition. Having the [model](../../appendix/glossary.md#term-model) draft, asking it to list its evidence, and checking the source are three separate operations. Fluent prose helps you judge only the first.

## Try it yourself · What does each of three changes affect?

Write two sentences on paper as the old message. “The usual place is the second floor of the library. That floor is closed this Friday.” Copy the teacher's message from the beginning of the chapter. Take a turn on duty and write the reply you would send. Then change one condition at a time.

| Change | What to look for |
|---|---|
| Cover the first sentence of the old message | Can you identify the meeting place from “the usual place” alone? You could reply to ask where it is. |
| Keep both old sentences and change the question to “next Friday” | Does the closure still apply then? What still needs checking? |
| Restore the old message and remove permission to send from the email account | You can still finish the draft. What additional evidence would show it was actually sent? |

The third change points to another recent line of work. An **[agent](../../appendix/glossary.md#term-agent)** is a system that can observe its environment and select actions to achieve a goal. For this email assistant, an action could involve a tool. It could consult the calendar, spot a conflict, draft a question, and call the email tool after you confirm. Problems with several steps have also prompted research into letting some [models](../../appendix/glossary.md#term-model) spend more computation checking intermediate results before answering. Extra computation can sometimes improve multistep judgments. It can't supply a missing old message, user authorization, or an actual send result. [ReAct's tasks and experiments](https://arxiv.org/abs/2210.03629) · [Research introduction: Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)

## Common misconceptions

**“Once there's a new generation, we can throw out the old methods.”** Blocklists, attachment size limits, and confirmation before sending are all still good uses for explicit rules. You probably wouldn't want the assistant guessing each time whether it has permission to send.

**“The assistant says it sent the message, so I can close the page.”** Check for a send record confirmed by the mail service. In a draft-only interface, “I've sent that for you” is still just a line of text.

<a id="history-depth"></a>
## Going further · Find the step where the failure occurred

If “automatic reply succeeded” is your only score, an email sent with the wrong meeting place gets a single cross. To decide what to improve, ask at least three questions. Was the old message among the materials the system could actually read? Did the place and date in the draft match those materials? Did the email tool send the authorized final version to the right person?

You can test each question with the same example. Put the old message directly in the input. If the place is now correct, investigate how the assistant finds old messages. Keep the material fixed and rephrase the question. If the results swing widely, investigate answer stability. If the draft is always correct but the send record is missing, check the tool's return value and subsequent confirmation. All the steps contribute to the result, but repairing one broken step often costs less than replacing the whole thing with a “smarter” system.

## Recap and self-check

Look again at the teacher's message. Classifying unfamiliar wording, connecting clues in a long correspondence, drafting, and actually sending each require different evidence. The history helps you choose where to start investigating when something goes wrong.

<details><summary>① The teacher rephrased a request and a fixed rule missed the message. Why will one more rule help now, but give no guarantee for next time?</summary>

The added rule covers this wording. The next sender could use yet another expression missing from the manual.
</details>

<details><summary>② Why would it be inaccurate to say the 2017 paper produced today's chat assistants?</summary>

It proposed a network architecture and tested it through translation. Dialogue-specific [training](../../appendix/glossary.md#term-training), a product interface, external materials, and tools each need their own design and testing.
</details>

<details><summary>③ The assistant has produced a perfect draft. What two things do you still need before telling the teacher that the message has been sent?</summary>

Confirm that the recipient and content are authorized, then obtain the send record returned by the mail service. Whether the recipient has read it requires further evidence.
</details>

**Chapter terms** · [Language model](../../appendix/glossary.md#term-language-model) · [Expert system](../../appendix/glossary.md#term-expert-system) · [Attention](../../appendix/glossary.md#term-attention) · [Transformer](../../appendix/glossary.md#term-transformer) · [Agent](../../appendix/glossary.md#term-agent)

[← Previous: One Email and Four Terms People Mix Up](01-01-learning.md) · [Next: A Quick Reference to 60 Essential Terms →](01-03-sixty-terms.md) · [Glossary](../../appendix/glossary.md) · [Contents](../../README.md)
