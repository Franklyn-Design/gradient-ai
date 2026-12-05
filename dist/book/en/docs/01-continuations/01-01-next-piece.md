# Chapter 1 · Finish the sentence

## Three unfinished lines

Give yourself a second to fill in each blank.

1. “I'm hungry and I'd like to eat ___”
2. “To be or not to ___”
3. “The meeting has been moved to tomorrow afternoon at ___”

If you know the line from *Hamlet*, you probably heard “be” before you reached the blank. The meeting feels different. Two o’clock? Half past three? You can see the shape of the answer without knowing what time anyone agreed on. And dinner could go almost anywhere. What you wrote might depend on whether you passed a bakery on the way home.

Let's give those same openings to a small [model](../../appendix/glossary.md#term-model). We’ll stop exactly where the text above stops, without the space before the blank. No instruction to complete the sentence, no mention of Shakespeare. We want to see what it might put in the **very next position**. These were its three highest-scoring choices.

| Opening | Next piece and its share (top three) |
|---|---|
| I'm hungry and I'd like to eat | `␠a` 11.63% · `␠something` 11.40% · `␠some` 11.11% |
| To be or not to | `␠be` 95.56% · `␠do` 0.47% · `␠go` 0.15% |
| The meeting has been moved to tomorrow afternoon at | `␠` 26.26% · `␠the` 25.98% · `␠about` 6.34% |

Measured on 5 December 2026 with Qwen2.5-0.5B (base [model](../../appendix/glossary.md#term-model), INT8 ONNX export, no chat template). Each percentage covers a single next [token](../../appendix/glossary.md#term-token), rounded to two decimals. ␠ marks a space.

The [model](../../appendix/glossary.md#term-model) gave “be” over 95% here. A familiar quotation made one continuation stand out. Now look at dinner. If you wrote “a sandwich,” the [model](../../appendix/glossary.md#term-model) hasn't even reached *sandwich* yet. Its first choice is just “ a,” including the space before the letter. In the meeting sentence, the most likely next piece is a space all by itself. You've probably never answered the question “What time?” with a space. The [model](../../appendix/glossary.md#term-model) is answering a smaller question than you were.

The Chinese edition repeats the experiment with a familiar line by Li Bai. A reader who knows the poem can supply the character for *frost*. The [model](../../appendix/glossary.md#term-model)’s top three next pieces for that [prompt](../../appendix/glossary.md#term-prompt) were all different from that character. A strong prediction can line up with a correct answer, as it did for Shakespeare, but predictions do not settle what the poet wrote. Telling the [model](../../appendix/glossary.md#term-model) to recite the poem or giving it the title would be a different experiment.

How can a machine take part at all? The program inside a chat assistant that learns patterns in text and uses them to score possible continuations is a **[language model](../../appendix/glossary.md#term-language-model)**. A product can also look things up. The table alone tells us nothing about whether the product searched a web page.

Think of the complete list of possible next pieces, each with its share of the total. Together they get 100%. The name for that arrangement is a **[probability distribution](../../appendix/glossary.md#term-probability-distribution)**. In the dinner sentence the three leaders each get about eleven percent. Most of the total is still spread among pieces you can’t see in the table. In the quotation, almost all of it goes to one. Those are different shapes a distribution can have.

We’ll sometimes say “word” to keep the description readable. The actual unit, a **[token](../../appendix/glossary.md#term-token)**, can be a word, part of a word, punctuation or even a space. And a high percentage is about which piece of text comes next. If you ask when your landlord must return a deposit, the date still needs checking against the lease.

## How a whole answer grows

Completing a quotation is one thing. Ask a chat assistant what to look for in a rental agreement and it may give you several well-organized paragraphs. How does a program that only scores the next piece get from a blank to a page?

Slow it down. On paper, suppose you continue “I'm hungry and I'd like to eat” with “noodles.” This is a made-up continuation so that we can pick our own route. Write the word down at the end of the opening. That small movement of your pen is the important part. The next question is now “What fits after *I'd like to eat noodles*?”

You could write “with,” then “ginger.” Or you could put a period after “noodles” and start asking where to buy them. Now go back to the original opening and try “hot pot.” You might find yourself talking about broth or asking a friend to join you. Both routes might eventually contain the word “with.” The histories leading up to that word will still be different.

Select a piece, append it, score candidates in light of the longer text. Repeating that cycle to produce text is called **[generation](../../appendix/glossary.md#term-generation)**. A [model](../../appendix/glossary.md#term-model) can also select a special end signal. An app can impose an output length limit, and you can press Stop yourself. Seeing an unfinished sentence doesn't tell you which of those things happened.

Sometimes an answer appears a few characters at a time. The next accepted piece depends on the pieces already selected, but the interface can display several at once. Some systems also speed things up by proposing several pieces and checking them together. Watching the cursor won't tell you how many computations took place.

Suppose you and your roommate each send the same lease and ask about the deposit. One answer opens with “Under this agreement,” the other with “First, look at the move-out conditions.” As soon as those openings differ, the next piece has different text to follow. That helps explain why the wording can drift apart. Whether either answer gets the date right is a separate question.

## What a phone keyboard can show you

Type “The weather today is” in a note on your phone. You might get suggestions such as “nice” or “cold.” Tap one and the suggestions change. Try accepting the first suggestion twenty times. Read the result aloud. Did you get stretches that sound perfectly ordinary, even if the sentence as a whole lost its way? Different keyboards will do different things. The result describes what yours did on this occasion.

Here is a comparison you can control. Cover a line of text with a slip of paper so that a friend can see only the ending: “After a long day, I'd like to eat ___.” Now uncover the beginning: “Tonight all I really want is soup.” The ending on the page hasn't changed. Your friend might choose “a bowl of noodles in broth” on the second pass. The extra words gave them something to go on.

A chat assistant can use earlier material too: a request, a passage from a file, even its own opening sentence. There’s a limit to how much text can be available at once, and a product may supply only part of a file. Even an instruction that is still in view can be overlooked.

Try asking, “Explain why the sky looks blue to a ten-year-old. Use two sentences and no technical terms.” When the answer comes back, count the sentences and circle any words the child might ask you to explain. You have just separated two questions: could the assistant use the instruction, and did it actually follow it? Tapping predictions on a keyboard is a good introduction to continuation. It doesn't measure how much history a specific keyboard can use, or how well another system will follow a long list of instructions.

## Choose the next piece yourself

<a id="try-choices"></a>

Open the [continuation experiment](https://gradient.franklyn.design/en/?read=docs/01-continuations/01-01-next-piece.md#try-choices). The opening is “I'm hungry and I'd like to eat.” Each button shows one of the three highest-ranked next pieces for the text currently on screen. Its percentage is measured against the full list of candidates. You get to do the choosing.

1. Select “a.” Read the new ending before looking at the next row of buttons. What kind of word can follow it?
2. Make six choices. Reset and pick “some” first this time. Compare the options immediately after your first choice. Six steps is the length of this demonstration, so you may finish halfway through a sentence.
3. On a third run, repeat your first two choices exactly and change just the third. Locate the first place the two passages differ. Notice whether any later options overlap.

On paper you can follow a real fork, too. After “a,” the measured choices were “lot,” “meal” and “piece”; after “some,” they were “food,” “fish” and “of.” The button you press changes the menu you’ll get next. There’s no promise that two menus will have nothing in common.

To check your observation, reset and repeat the same sequence. The experiment uses saved measurements, so the same choices always bring back the same result. Then change just one. This gives you more information than comparing two finished answers and trying to guess where they first parted company.

## Is the whole reply already written somewhere?

If an answer opens neatly and its final sentence echoes its first, it's tempting to picture a finished page backstage, with the interface pretending to type. But a later sentence can refer to something already in the text. A tidy ending by itself is no evidence that the entire paragraph was written out before the first word appeared.

There is an interesting wrinkle. Researchers asked Claude 3.5 Haiku to write rhyming poetry and traced some of its internal computations. In the examples they studied, they found signals associated with possible end rhymes before the [model](../../appendix/glossary.md#term-model) reached the end of the line. Intervening on some of those signals changed the rhyme the [model](../../appendix/glossary.md#term-model) produced. Having a rhyme in prospect leaves many possible ways of getting there. It’s quite different from having every word of the poem fixed in advance. This experiment concerned a particular [model](../../appendix/glossary.md#term-model) doing a particular task.

The useful thing to take away is something you can test with the buttons: every piece that makes it into the answer becomes part of what the [model](../../appendix/glossary.md#term-model) has to continue. That leaves one question. The menu might offer “a,” “something” and “some,” but only one appears in that position in the reply. What decides which one? That’s where the next chapter begins.

## Sources

- [Model files and pinned revision](https://huggingface.co/onnx-community/Qwen2.5-0.5B/tree/bae5ceaee026f0d0592858b2bd27645a06f19c42)
- [How text is generated](https://huggingface.co/docs/transformers/en/generation_strategies)
- [Verifying several proposed pieces at once](https://proceedings.mlr.press/v202/leviathan23a.html)
- [How position affects use of long inputs](https://aclanthology.org/2024.tacl-1.9/)
- [Planning in Poems (Claude 3.5 Haiku)](https://transformer-circuits.pub/2025/attribution-graphs/biology.html)

[Contents](../../README.md) · [Glossary](../../appendix/glossary.md) · [← Previous](../opening/preface.md) · [Next →](01-02-sampling.md)
