# Chapter 36 · If You Can Finish a Notice, Can You Answer a Reader?

[Contents](../../README.md) · [Part V introduction](../00-guide/part-5.md)

How far is it from finishing a sentence to doing what someone asked? Take another shift at [the lost-and-found desk from Chapter 35](05-04-pretraining.md). Cover the two replies below and decide what you would write.

> Log entry: The blue umbrella is at the east gate office. Visitor: Where can I pick it up? Just the location, please.

**A** writes “East gate office. Please bring ID when collecting it.” **B** writes “East gate office”. Which one could go straight into the pickup-location field on a phone? A got the place right and still gave the visitor an extra job. Nothing in the entry says to bring ID. Copying another page of old notices would give the desk clerk little indication of what went wrong.

<a id="learning-from-replies"></a>
## What Would You Leave for the Next Clerk?

First, leave a book of old notices. Give the new clerk half a sentence and she can probably finish it in the house style. The [pretraining](../../appendix/glossary.md#term-pretraining) in the previous chapter helps a system acquire much the same fluency. A [model](../../appendix/glossary.md#term-model) that has been through that stage and has yet to be adapted for assistant work is our **[base model](../../appendix/glossary.md#term-model)**. A illustrates how a [base model](../../appendix/glossary.md#term-model) might continue the text. B illustrates how a conversational assistant taught to follow instructions might answer. We wrote both replies for this comparison. Either system could give the right answer on a real attempt.

Now leave a stack of folded cards. On the front, copy the entry and the visitor’s exact request. On the back, have an experienced clerk write a reply she could hand straight to the visitor. The new clerk can turn the card over after reading “just the location”. “Please bring…” may be a familiar way to finish a notice, yet it spoils this particular field.

Start with an existing [model](../../appendix/glossary.md#term-model) and adjust the internal numbers that govern its output by practising on selected examples: that is [fine-tuning](../../appendix/glossary.md#term-fine-tuning). When each exercise comes with a target answer to imitate, the method is **[supervised fine-tuning](../../appendix/glossary.md#term-sft) ([SFT](../../appendix/glossary.md#term-sft))**. “Supervised” tells us where the learner gets its reference answer. Pair many different instructions with good responses to teach the system to carry out requests, and you have the kind of **[instruction tuning](../../appendix/glossary.md#term-sft)** we explore here. [Supervised fine-tuning](../../appendix/glossary.md#term-sft) can serve other purposes too, such as assigning parcel notes to a fixed list of categories.

A human clerk can call the previous shift to ask why a note was phrased that way. In this exercise the machine gets a sequence of target words. Add “please bring ID” to every demonstration and it may pick up that habit just as readily.

<a id="change-one-thing"></a>
## Change One Thing. What Should Change in the Answer?

Make three cards from the umbrella entry. Write a reply to each before you turn it over. Changing one thing at a time lets you see which part of the front you used.

1. **Original card.** The log says east gate office. The visitor wants just the location. The back reads “East gate office”.
2. **Change only the entry.** The umbrella has gone to the west gate office. Keep the question word for word. The back should now read “West gate office”. Someone who writes “East gate office” has produced exactly the right shape of answer with the wrong destination.
3. **Change only the request.** Go back to the east gate entry. The visitor asks, “Give me a complete sentence I can forward to my family telling them where to collect the blue umbrella.” One suitable answer is “Please collect the blue umbrella at the east gate office.” The place hasn’t moved. A bare place name now leaves the job unfinished.

Rereading an old notice gives the learner more practice with its original wording. One way to make the two uses easier to learn is to put both requests into the exercises and change the target reply to match. Could the learner also handle a request it has never practised? That calls for a separate test. Give the examiner two boxes to tick: “place agrees with the entry” and “form fits the request”. Now a wrong gate on the second card and a bare place name on the third card show up as distinct mistakes.

```mermaid
flowchart TD
 A["Where is the item? What kind of reply does the visitor need?"] --> B["Show the entry and request"]
 B --> C["Use the text so far to predict the next piece of the reply"]
 C --> D["Compare with the demonstration and adjust internal numbers"]
 D --> E["Try an unseen card with the back covered"]
 E --> F["Check the place and the requested form separately"]
```

## How Does a Card Become a Practice Question?

Divide the third demonstration into three pieces for a paper exercise: “Please collect | the blue umbrella at | the east gate office.” These pieces are large enough to cover with your hand. The [tokens](../../appendix/glossary.md#term-token) a real machine handles can be smaller than a place name. Hide all three pieces, show the learner the entry and the request, and let it assign chances to possible openings. The demonstration starts with “Please collect”. The smaller the chance the learner gave that opening, the larger the penalty at this step.

Reveal “Please collect” from the demonstration and ask for the second piece. Then reveal the first two and ask for the third. Even if the learner guessed the wrong opening, it gets the demonstrated opening as the starting point for the second question. The machine compares its predictions with the targets across positions to work out how to adjust its internal numbers, called [parameters](../../appendix/glossary.md#term-parameter). Many cards can influence how it answers a new visitor. When that visitor arrives, there is no demonstration to uncover: the second piece has to follow the opening the machine itself produced.

In this exercise we score only the reply on the back. The machine still reads “east gate” and “just the location” on the front. They determine what it should write, even though it gets no marks for guessing the question word for word. Other setups score the whole sequence. To reproduce a result, ask both which cards were used and which parts of the text were scored. [TRL documentation, Train on completion only](https://huggingface.co/docs/trl/sft_trainer#train-on-completion-only)

## Try It: What Can a Blank Field Reveal?

Set aside an entry that has never been used for practice: “Green scarf received. Pickup location: pending.” The visitor says, “Give only the pickup location. If none is recorded, reply ‘Unrecorded’.” A writes “East gate office”, B writes “Unrecorded”, and C writes “Unrecorded. Please call for details.” Use the two boxes from earlier, then choose the reply you could paste straight into the field.

<details><summary>Check the record, then check the request</summary>

B is ready to use. A looks like a place, yet the record gives no such location and the visitor explicitly specified what to do with a blank. C spots the missing information and invents no destination, but adds advice the visitor never requested. Replace “pending” with “library desk” and the appropriate reply becomes “Library desk”. Someone who writes “Unrecorded” regardless of what is on the card has simply found a new stock answer.
</details>

## A Common Mix-up: Does Pasting an Example Teach the Assistant for Good?

You can try a similar-looking trick during one conversation. Paste a sample reply above a fresh request, then ask the assistant to follow its pattern. In ordinary use it can read your sample while composing this answer. Open a fresh conversation without the sample and that cue is gone, assuming no saved memory. Learning from the folded cards is a separate operation: the adjustments travel with the trained system, even to a desk that has never seen your conversation. A single neat answer tells you little about which route produced it.

## Going Further: Is the One Answer on the Back the Only Good One?

“Please collect the blue umbrella at the east gate office” and “The blue umbrella is ready for pickup at the east gate office” would both do the job for the visitor’s family. Suppose the card gives only the first demonstration. The score at the opening depends on how much [probability](../../appendix/glossary.md#term-probability) the learner gives “Please”. The card gives no separate credit for a useful alternative starting with “The”. Comparing one position at a time gives a learner a concrete direction for improvement. At the desk, the test is whether someone can actually use the reply. Exact wording alone would rule out perfectly good paraphrases. Checking only the place would let made-up collection requirements slip through.

Have another clerk look after a separate set of exam cards. Put the locations into notices the learner has never seen, rephrase the requests as a relative might, and keep some entries with the place left blank. Check each group separately. Ten perfect answers on ten cards that all ask for a known place tell you little about how the clerk handles missing information. If the umbrella moved this morning, supply the new entry too. Teaching a system to read a card gives it no way to verify what is physically at the desk today.

Researchers have made a similar division of labour. In Section 3 and the first step of Figure 2 of the 2022 InstructGPT paper, labelers write demonstrations for particular requests, and an existing system learns from them. In the second step, people see several candidate replies to a single request and judge which they prefer. The paper’s results for its final assistant include the effects of later steps. They cannot all be credited to demonstrations alone. [Ouyang et al., Training language models to follow instructions with human feedback, Section 3 and Figure 2](https://arxiv.org/pdf/2203.02155)

If either sentence will get the umbrella back to the family, which is clearer or more natural? Writing one good answer and choosing the better of two are different jobs. The next chapter starts with the second one.

[← Chapter 35 · Pretraining](05-04-pretraining.md) · [Contents](../../README.md)
