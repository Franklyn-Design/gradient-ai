# Chapter 2 · Why do I get different answers to the same question?

## Six fresh chats

At the end of Chapter 1, we left three pieces jostling for first place after “I'm hungry and I'd like to eat.” The [model](../../appendix/glossary.md#term-model) gave “ a,” “ something,” and “ some” about eleven percent each. Plenty of room for all three on a table, but only one can go into the sentence. How does it choose?

Try a small experiment with a chat assistant.

1. Open a new chat and type “Give my new orange cat a name.” Write down the name it suggests.
2. Open two more new chats and ask exactly the same question in each. If it gives you lists, keep the order of the names.
3. Open three more chats. This time ask “At one standard atmosphere, at what [temperature](../../appendix/glossary.md#term-temperature) does pure water boil?” once in each.
4. Lay out the six replies. For the cat, compare names, order, and reasons. For the water, circle the number and unit in each answer. Then compare the surrounding words.

Why open a new chat each time? If you keep asking in the same thread, the assistant can see the names it has already offered. It may read the next request as “I didn't like those. Try again.” Starting fresh removes that bit of conversation. Use the same assistant and mode, and keep any memory or personalization settings the same.

Perhaps the first list starts with Marmalade and the second with Pumpkin or Cheddar. Even if Marmalade turns up twice, one reply might mention the color of the cat's fur, while the other tells you that *Marmie* sounds good shouted from a doorstep. Now look at the boiling point. One answer might give just “about 100 degrees Celsius.” Another might explain why water boils at a lower [temperature](../../appendix/glossary.md#term-temperature) in the mountains. The numbers you circled may agree even when the replies sound quite different. If you got the same cat name three times, or an incorrect boiling point, keep those results too.

Think back to the [probability distribution](../../appendix/glossary.md#term-probability-distribution) from Chapter 1. An orange cat can have any number of good names. There are also plenty of ways to begin the suggestion. Pure water has a measurable boiling point of about 100 °C at one standard atmosphere, and there are several paths through a sentence that arrive at that number. You can see where the answers agreed. The chats don't show the [probability](../../appendix/glossary.md#term-probability) the [model](../../appendix/glossary.md#term-model) assigned to any one piece along the way.

That still leaves half the puzzle. Suppose the scores were identical from one run to the next and the program always picked the leader. Even if first and second place were almost tied, the same one would win. One way to get different answers lies in what happens *after* the scores are in.

## Draw a piece according to its share

Why give anything to the runner-up? Think about what the “regenerate” button would do if the [model](../../appendix/glossary.md#term-model) always picked the leader. Keep the opening, the [model](../../appendix/glossary.md#term-model), its scores, and its way of breaking ties fixed. You might want a better name for your cat, but pressing the button would get you the same suggestion. And in a long paragraph, the likeliest phrase after one cliché can lead straight back to another. The sentence starts going around in circles.

Picture a draw in which the candidates get different numbers of tickets. Suppose A gets four tickets in ten, B gets three, C gets two, and the remaining candidates share the last ticket's worth of [probability](../../appendix/glossary.md#term-probability). A has the best chance on any one draw. Even if you repeat the draw ten times with the same odds every time, you needn't get exactly four As, three Bs, and two Cs.

<a id="sampling"></a>

Choosing a candidate at random according to the shares in a [probability distribution](../../appendix/glossary.md#term-probability-distribution) is called **[sampling](../../appendix/glossary.md#term-sampling)**.

Put the chosen piece back at the end of the sentence. One reply starts with “Call” and grows into “Call her Marmalade.” Another starts with “How” and turns into “How about Cheddar? He's already the right color.” Those are possible phrases. Even a name may take several pieces to write. As soon as one draw goes differently, the next piece has different text to follow. Fifty pieces later the suggestions, reasons, and tone can all be different.

The route can fork and still lead to the same boiling point. “At standard atmospheric pressure” and “Generally speaking” could both be followed by an answer of about 100 °C. Or suppose you and your roommate upload the same lease. One reply opens with “Under the terms of the lease,” and the other with “Your agreement says.” [Sampling](../../appendix/glossary.md#term-sampling) can account for that sort of difference in wording. To settle whether the deposit comes to one or two months’ rent, you'll still need the lease.

## Turn the temperature up or down

When you're writing a story, dreaming up an ad, or naming an orange cat, you might welcome a suggestion from further down the list. Ask how much you'll owe if you break a ten-page lease, and you'd really like the assistant to stick to the clause. Can the same [model](../../appendix/glossary.md#term-model) concentrate the chances on its leading candidates for one task and spread them out for another?

<a id="temperature"></a>

The setting for this is called **[temperature](../../appendix/glossary.md#term-temperature)**. In our experiment, a [temperature](../../appendix/glossary.md#term-temperature) of 1 uses the [model](../../appendix/glossary.md#term-model)'s original distribution. Lowering it increases the advantage a higher-scoring candidate has over a lower-scoring one. If the leader is already well ahead, it may get nearly all the draws. If several candidates are neck and neck, all of them can still show up frequently. Raise the [temperature](../../appendix/glossary.md#term-temperature) and the advantage shrinks. There may now be thousands of unlikely choices with a sizable share of the total between them.

A higher [temperature](../../appendix/glossary.md#term-temperature) can bring an unexpected line to a story, or an odd word that breaks the spell. A lower one can make a phrase easier to reproduce. Whatever the setting, the evidence you need for the lease question is still in the clause. A product can also narrow the pool before drawing, for instance by keeping just enough of the highest-ranked pieces to reach a chosen share of the [probability](../../appendix/glossary.md#term-probability). You may see that setting called `top-p`. Our experiment keeps the whole pool.

If your chat interface has no [temperature](../../appendix/glossary.md#term-temperature) control, use the experiment below. Support varies by product and [model](../../appendix/glossary.md#term-model). For instance, Google's developer documentation specifies which models support a custom [temperature](../../appendix/glossary.md#term-temperature). Check the [model](../../appendix/glossary.md#term-model) you're using if you need to know whether a setting takes effect.

What if you turn the [temperature](../../appendix/glossary.md#term-temperature) all the way down to zero? Here, zero has its own rule. The demo always picks the highest of a fixed set of scores, so you do get the same piece every time. For an online service to reproduce an entire reply word for word, the [model](../../appendix/glossary.md#term-model) and the calculations at each step also matter. Computers round numbers. The order of operations can change those tiny rounding differences, and a calculation grouped with others can differ slightly from one run on its own. In a near tie that can change the winner. Two replies by themselves don't tell us which part of the system produced a difference.

<a id="try-sampling"></a>

Open the [temperature and sampling experiment](https://gradient.franklyn.design/en/?read=docs/01-continuations/01-02-sampling.md#try-sampling). The opening is still “I'm hungry and I'd like to eat,” with no trailing space. Guess how many times “ a” will turn up if you fill just the next position ten times.

1. Move the [temperature](../../appendix/glossary.md#term-temperature) slider to 0.2. Make your guess, then select “Draw ten samples.”
2. Move it to 1.0 and draw ten more. Did you get a piece from outside the five shown on the chart?
3. Move it to 1.8 and draw again. The three batches stay on screen for you to compare. Try zero if you'd like to see the same piece every time.

Each draw goes back to the same opening. The ten draws are independent. They don't make a ten-piece sentence. The bars show the five leading candidates. Every percentage and every draw uses all 151,936 scored positions. Of these, 271 are padding with no corresponding piece of text. The experiment shows the ID if one of those positions is drawn. The scores were measured on 5 December 2026 using the same Qwen2.5-0.5B base [model](../../appendix/glossary.md#term-model) as Chapter 1, with the INT8 ONNX export and no chat template.

| [Temperature](../../appendix/glossary.md#term-temperature) | Leader, `␠a` | All pieces outside the top five |
|---|---|---|
| 0.2 | 32.96% | 0.07% |
| 1.0 | 11.63% | 50.25% |
| 1.8 | 1.25% | 94.30% |

“ a” leads at every [temperature](../../appendix/glossary.md#term-temperature) shown. Even at 0.2 it has only about one chance in three. At that setting “ something” has 29.84% and “ some” has 26.22%. You could easily see all three in ten draws. At 1.8 it's quite possible to get ten pieces without seeing the leader once. The gap at the top matters as much to your expectations as the name in first place.

## When answers disagree, what should you check?

Variation is part of the appeal when you're writing invitations or brainstorming names. A **factual question** gives you a different use for that variation.

What year did a particular income-tax rule take effect? What revenue did a public company report last year? Who pays for repairs under that awkwardly worded paragraph in your lease?

Open two or three fresh chats, give each the same material, and repeat the question. Write down the numbers, names, dates, and conditions side by side. One answer says 2019, the next 2021. One says the landlord pays, another the tenant. Circle the disputed claim and pull up the tax authority's notice, the company's annual report, or the repairs clause. If you rephrase the question, check that you kept the conditions the same. “Who pays the early termination fee?” and “When can the tenant leave without paying a fee?” ask for slightly different things.

Researchers have also tried repeated [sampling](../../appendix/glossary.md#term-sampling) on reasoning tasks. In a paper released in 2022 and published at ICLR 2023, Xuezhi Wang and colleagues sampled several reasoning paths for the same problem, then chose the final answer that turned up most often. That improved performance on several arithmetic and commonsense reasoning benchmarks in their study. Back at your kitchen table, if two of the three answers say “two months’ rent,” their votes don't amend the lease.

What if all three agree, right down to the number? The same mistaken job title might have appeared next to a person's name in many articles. A deposit clause that crops up in countless leases might be different from the one you signed. A plausible mistake can come back three times in a row. You've observed the assistant three times. The clause itself supplies the evidence. Chapter 4 will return to how a [model](../../appendix/glossary.md#term-model) can make a mistake in such a confident voice.

## From which piece to what counts as a piece

Look back at those six chats. The cat's name can vary, and so can the wording around a boiling point. You can now separate a change of phrasing from a disagreement about a fact. You can also go back to Chapter 1, pick a different piece, and watch an answer start to take a different route.

One loose end remains. We've often said “guess the next word.” Yet the [model](../../appendix/glossary.md#term-model) can pick “ a” complete with its space. In the meeting sentence it picked a space all by itself. What sort of word is that?

Give an assistant a longish word and ask it to spell the word backward. Or, if you read Chinese, give it a paragraph of about two hundred characters and ask it for a count. An assistant that can write a whole page of analysis can stumble over either task. In the next chapter we'll look at the units it actually reads and writes.

## Sources

- [Model files and pinned revision](https://huggingface.co/onnx-community/Qwen2.5-0.5B/tree/bae5ceaee026f0d0592858b2bd27645a06f19c42)
- [Hugging Face on greedy selection and sampling](https://huggingface.co/docs/transformers/en/generation_strategies)
- [Normal boiling point of water in the NIST Chemistry WebBook](https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Type=TBOIL)
- [Google on generation settings and model support](https://firebase.google.com/docs/ai-logic/model-parameters)
- [PyTorch on numerical accuracy and batched computations](https://docs.pytorch.org/docs/stable/notes/numerical_accuracy.html)
- [Wang et al., Self-Consistency Improves Chain of Thought Reasoning in Language Models](https://research.google/pubs/self-consistency-improves-chain-of-thought-reasoning-in-language-models/)

[Contents](../../README.md) · [Glossary](../../appendix/glossary.md) · [← Previous](01-01-next-piece.md) · [Next →](01-03-tokens.md)
