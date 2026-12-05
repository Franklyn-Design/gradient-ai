# Chapter 3 · What a Model Sees When It Reads

## A minute to spare? Try a spelling test

At the end of Chapter 2 we left an odd question hanging. An assistant can explain a rental agreement clause by clause. What happens if you give it something a child could check with a pencil, such as counting the letters in a paragraph?

Try it with the assistant you use. Write something fresh. A quotation that's all over the internet makes it hard to tell what a correct answer shows. For the first question, stick to plain English letters, spaces and punctuation so that you and the assistant count the same thing.

1. Write a short account of an ordinary day, about two hundred letters long. Keep a copy, cross out the spaces and punctuation, and mark off the remaining letters in groups of ten. Give the assistant the original paragraph. Ask, “How many letters are in this paragraph? Exclude spaces and punctuation. Just give the number, without using tools.”
2. In a fresh chat, ask, “Spell `recommendation` backwards. Give just the result, without using tools.” For a second word, try `misunderstanding`. Copy the original from right to left to check the answer one position at a time.
3. Open another chat for a different task. Ask how many times the letter `r` occurs in `strawberry`. Then give it a spelling of your own, such as `strawberrry`, and ask it to count the same letter. Repeat each test in a fresh chat and see which answers hold up.

For reference, the reversals are `noitadnemmocer` and `gnidnatsrednusim`. The berry spellings contain three and four r's respectively. It's easy to concentrate on the cluster at the end and overlook the one tucked away in the opening `str`.

You've changed the task in a small but important way. In a summary the assistant can trade one word for another and still get the point across. Swap two neighboring letters in the middle of a reversal and the entire answer is wrong. Your assistant may pass every test. If it slips, look at what sort of slip it makes.

One possibility is a remarkably plausible count. Suppose your paragraph has just under two hundred letters. The assistant comes back with a number in the high one-nineties. Would you have caught an error without the copy you marked up? Try “Are you sure?” It may stand by the answer or confidently give a different one. The check is still your original paragraph.

You might see the assistant lay out `r-e-c-o-m-m-e-n-d-a-t-i-o-n` and work back along the row. Some products can run a small program. If yours shows the code it ran, check its input. Did it count just the paragraph? Did it include punctuation or accidentally count the question as well? A generic “thinking” indicator tells you little about the method. Record any steps the product actually shows.

The two berry spellings are especially revealing if the assistant gets the familiar one right and keeps the same answer after you add a letter. It may equally well pass both. The made-up spelling lets you see whether its answer survives a change to the task. The result alone can't tell you where or when it might have encountered the original spelling.

Now think of a more practical assignment. You need a headline that fits in fifteen characters. The assistant writes three good ones, each in a different voice, and one runs two characters over. How can writing headlines and meeting their length limit come apart so easily? It helps to see what happens to the line of text on its way to the [model](../../appendix/glossary.md#term-model).

## From pieces of text to numbers

<a id="tokens-and-vocabulary"></a>

Before the [language model](../../appendix/glossary.md#term-language-model) can calculate what might come next, the text you type goes through a procedure that splits it into pieces and gives each piece a number. The unit you get from that procedure is called a **[token](../../appendix/glossary.md#term-token)**. A [token](../../appendix/glossary.md#term-token) can cover a word, part of a word, a space together with what follows it, or only part of the bytes needed to display a character.

Consider English first. Under the scheme used in this chapter, `apple`, `book` and `the` each take one [token](../../appendix/glossary.md#term-token) when you enter them on their own. The fourteen letters of `recommendation` take just two, `recommend` and `ation`. The sixteen letters of `misunderstanding` break into three, `mis`, `under` and `standing`. That looks like a lesson in roots and suffixes. Before you decide where to draw the next boundary, try `refrigerator`. Its middle piece is `riger`. Few English teachers would introduce a refrigerator by teaching you that root.

Chinese gives us a particularly good way to see pieces of different sizes. The pairs 明天 (“tomorrow”), 下午 (“afternoon”) and 合同 (“contract”) each get a whole [token](../../appendix/glossary.md#term-token) in Qwen2.5-0.5B, the [model](../../appendix/glossary.md#term-model) whose [tokenizer](../../appendix/glossary.md#term-tokenizer) we'll use. In 去年的租房合同 (“last year's rental agreement”), the little linking character 的 takes one [token](../../appendix/glossary.md#term-token) on its own. 租房 (“rent a place”) and 合同 next to it each take one as well. Go the other way and a single printed character, 龘, takes two tokens. The three bytes that store it are split across a boundary right inside the character.

The program needs a fixed list so that it can look up the number for a piece, and so that a sequence of chosen numbers can be turned back into text. The list of tokens and their IDs is called the **[vocabulary](../../appendix/glossary.md#term-vocabulary)**. Its entry for 合同 tells you the ID of the piece. To find out what makes a contract binding, you'll need something other than its [vocabulary](../../appendix/glossary.md#term-vocabulary) entry. A bigger ID doesn't mean a longer word or a more important concept.

<a id="tokenizer"></a>

The program that applies the splitting rules and looks up the IDs is called a **[tokenizer](../../appendix/glossary.md#term-tokenizer)**. Here's an actual input to the [tokenizer](../../appendix/glossary.md#term-tokenizer) that goes with our Chapter 1 [model](../../appendix/glossary.md#term-model). The Chinese sentence 我饿了，想吃面 means “I'm hungry and I want noodles.” Enter it without the English translation or quotation marks. The [tokenizer](../../appendix/glossary.md#term-tokenizer) returns `35946, 103048, 34187, 3837, 99172, 99405, 27091`. Look them up in order and you get 我, 饿, 了, the Chinese comma ，, 想, 吃 and 面. Six Chinese characters plus a comma happen to make seven tokens here. You can forget every one of those numbers once you know where they came from.

Think back to the table of next-step probabilities from Chapter 2. We can now put more precise labels on the rows. The table scores the IDs for pieces that can come next. Selecting a decodable ID determines the piece the program appends. Two IDs can be close together numerically without their pieces belonging next to each other in a sentence. For the [model](../../appendix/glossary.md#term-model) to write “rental agreement” naturally, it has to learn which pieces go well with the text so far.

Why put an awkward boundary in the middle of a character when we could just give each character its own ID? Or go to the opposite extreme and assign IDs to “agreement,” “rental agreement” and “early termination of a rental agreement”? That last one would save quite a few steps whenever it came up.

| How we split the text | What the list has to hold | What happens to a sentence |
|---|---|---|
| Use individual bytes | There are 256 byte values. A list of characters would be a different proposition. Chinese alone has far more than 256 characters. | An ordinary English letter uses one byte in UTF-8. A common Chinese character often uses three. The line of positions can get long. |
| Give every complete word its own entry | Each name, compound or newly coined word you add makes the list longer. | A long familiar word takes one step. An unlisted name still needs a way in. |
| Store frequent combinations and assemble the rest | Set a [vocabulary](../../appendix/glossary.md#term-vocabulary) size and keep pieces small enough to build unfamiliar strings. | Common expressions take fewer steps, and the system can spell a new name from pieces it already knows. |

Both extremes have a cost. Read and write in bytes and a few dense pages of a contract can turn into a long sequence of positions. Producing the same passage can require many more choices. Include every name, place and phrase instead and the list keeps growing. Scoring all those alternatives takes resources, and some occur so rarely in the [training](../../appendix/glossary.md#term-training) material that there's little to learn about them individually. It's not even obvious where complete words begin and end in a Chinese phrase such as 提前解除租房合同, roughly “terminate a rental agreement early.”

The compromise leaves the designers with a choice of scale. Our public [tokenizer](../../appendix/glossary.md#term-tokenizer) file has 151,643 entries in its base [vocabulary](../../appendix/glossary.md#term-vocabulary) and 22 separately registered entries, for a total of 151,665. Chapter 2 counted 151,936 score positions in the [model](../../appendix/glossary.md#term-model) output. These include 271 padding positions with no corresponding text piece. To find what an ID decodes to, count the entries that the [tokenizer](../../appendix/glossary.md#term-tokenizer) actually registers. The Gemma 2 technical report describes a different choice, a [vocabulary](../../appendix/glossary.md#term-vocabulary) of about 256,000 entries. To find what a piece contains, how big the list is, or which number a piece gets, you have to specify the [tokenizer](../../appendix/glossary.md#term-tokenizer). A universal conversion from letters or characters to tokens would miss the point.

What if someone types a rare historical character, an unfamiliar spelling or an emoji with no entry of its own? Our scheme keeps all 256 basic byte values. If the symbol can be written as a string of UTF-8 bytes, the existing entries can represent it. Take 龘 again. Its bytes in hexadecimal are `E9 BE 98`. The first two bytes alone won't display the character. Put `98` after them and it's complete. You'll see both pieces in the experiment. With another [tokenizer](../../appendix/glossary.md#term-tokenizer) you would need to check how it handles unlisted characters.

<a id="byte-pair-encoding"></a>

> **Did someone choose a hundred thousand pieces by hand?**
>
> One widely used method is called **[byte-pair encoding](../../appendix/glossary.md#term-byte-pair-encoding) ([BPE](../../appendix/glossary.md#term-byte-pair-encoding))**. When building the [vocabulary](../../appendix/glossary.md#term-vocabulary), start with small units, count pairs of pieces that frequently sit side by side, merge a frequent pair, and repeat with the revised pieces. Stop at the chosen [vocabulary](../../appendix/glossary.md#term-vocabulary) size. By the time you type a sentence, the merge order has already been learned. The program applies those rules to your text. This helps explain why so many English tokens come with a leading space. Spaces and the common words that follow them have had ample opportunity to turn up together.

## What changes when you use an assistant?

Start with the assistant that wrote a fine paragraph and missed the letter count. For `recommendation` its input in this experiment contains the IDs `66589` and `367`. Neither position is explicitly marked “second m.” Use that word in a reference letter and the meaning of the whole is likely what you care about. Spell it backwards and the task suddenly reaches inside those two pieces. You have to recover fourteen letters, keep both m's, and deliver them one by one in reverse order.

A [model](../../appendix/glossary.md#term-model) can learn the spelling of a piece from examples. The CUTE study, published in 2024, tested whether that knowledge carries over to tasks that require manipulating the letters. Many of the models tested showed evidence of knowing how their tokens were spelled and still had difficulty with the manipulation tasks. Try saying a familiar word to yourself, then copying it backwards from the middle. The demands are different even when you know the spelling perfectly. The study describes particular models on particular tasks. Run the opening test on the assistant you have today and you may see a different outcome.

This also explains the appeal of first writing out `r-e-c-o-m-m-e-n-d-a-t-i-o-n`. There's now a row of positions you can check and a place to point to if one goes missing. The row can itself be copied incorrectly. For a fifteen-character headline, ask for five alternatives, decide which ones read well, and run a count on the finalists. If the publication counts spaces and punctuation, apply that rule. For an invoice total or a head count, give a calculation tool the original data and check which rows it included.

The second consequence is how much you can put in a conversation and what it costs. Many text [model](../../appendix/glossary.md#term-model) APIs quote prices per million tokens, sometimes with different rates for input and output. A chat product might charge a subscription or give you a number of messages instead. Check the unit in the terms you're reading. If the [model](../../appendix/glossary.md#term-model) limits input by tokens, a page of prose and a page of copied webpage source may fill the same amount of paper and consume different amounts of the allowance. URLs, markup, indents and table separators go through the [tokenizer](../../appendix/glossary.md#term-tokenizer) too.

Suppose the contract you're sending is near a limit. Keep two versions, the entire copied page and a copy containing the body, clause numbers and any tables you need. Run both through the same [tokenizer](../../appendix/glossary.md#term-tokenizer). Look at how many tokens you saved, then compare the documents to make sure nothing important disappeared. A repeated navigation menu may take quite a few positions. A run of spaces can sometimes collapse into one. The only reliable way to find the difference for this contract is to count. Earlier messages and instructions that the product adds can also make its input longer than the text you just pasted.

A third consequence comes into view when you translate. If the material used to build a [vocabulary](../../appendix/glossary.md#term-vocabulary) is mostly English, frequently adjacent English pieces get plenty of chances to earn an entry together. Change the spelling system or the language and you may change both the common pieces and the byte lengths. A translation can give the [model](../../appendix/glossary.md#term-model) a much longer sequence to handle, or a shorter one, while saying much the same thing.

Aleksandar Petrov and colleagues compared parallel translations in a study published at NeurIPS 2023. In some of the language and [tokenizer](../../appendix/glossary.md#term-tokenizer) comparisons they tested, the encoding lengths differed by as much as a factor of fifteen. At a fixed price per input [token](../../appendix/glossary.md#term-token) a length difference carries through to the input cost. It also affects how much material fits under a fixed limit. The [model](../../appendix/glossary.md#term-model) and the system running it matter to elapsed time, so fifteen times the tokens is no formula for fifteen times the wait. And that extreme comparison gives you no estimate for a particular translated lease. For that, use the actual text and [tokenizer](../../appendix/glossary.md#term-tokenizer).

We've reached a correction promised at the start of Chapter 1. To get the idea of continuing a sentence across, we loosely called each piece a “word.” We can now say more precisely what gets predicted on each step.

**A [language model](../../appendix/glossary.md#term-language-model) reads and writes tokens. At each prediction step it assigns probabilities to the candidate IDs for the next [token](../../appendix/glossary.md#term-token).**

The next time you hear “predict the next word,” you'll know what was left out. A fluent poem shows that the pieces can be joined skillfully. Ask for a poem with exactly fifteen characters per line, the same third letter in each, and a rhyme at the end, and you've added quite a set of constraints to check letter by letter. Knowing where the pieces lie helps you decide which parts of an assignment deserve a second look.

## Try it with a sentence of your own

<a id="try-tokens"></a>

Open the [tokenizer experiment](https://gradient.franklyn.design/en/?read=docs/01-continuations/01-03-tokens.md#try-tokens). Type a line or choose a preset. Each colored piece shows its ID, and you'll see the total under the input. The experiment uses the public Qwen2.5-0.5B [tokenizer](../../appendix/glossary.md#term-tokenizer) at revision `bae5cea`. The splitting happens in your browser on the text you enter, with no chat template around it.

1. Start with `Meeting at 2 PM tomorrow. Please bring last year's lease agreement.` First draw the boundaries where you'd expect them. Where did you put the space before `2`? What about the one before `PM`?
2. Choose the Chinese version, 明天下午两点开会，请把去年的租房合同带上。 The comma marks the break before the request to bring the agreement. Is the comma a piece of its own? Try the mixed-language button to see what happens when English letters and Chinese appear in the same announcement.
3. Enter `apple`, then ` apple` with one ordinary leading space, then `Apple`. Check the number of pieces, then the ID on each piece. Move on to nine digits, `184930275`, followed by two versions of a date, `2026-12-05` and `2026年12月5日`.
4. Finally compare the rare character 龘 and the keyboard sequence `asdfghjkl`. Before you try them, guess which string will take more pieces and which one has a boundary inside a visible character.

You can compare the results right here, too. The browser and the [Python](../../appendix/glossary.md#term-python) reference implementation (`tokenizers` 0.23.3) use the same pinned [tokenizer](../../appendix/glossary.md#term-tokenizer). In the table, `␠` marks one ordinary space, and the upright lines mark boundaries. When you try a row, enter just the original text.

| Input or preset | Tokens | Boundaries or IDs to check |
|---|---:|---|
| English meeting notice | 15 | Meeting｜␠at｜␠｜2｜␠PM｜␠tomorrow｜.｜␠Please｜␠bring｜␠last｜␠year｜'s｜␠lease｜␠agreement｜. |
| Chinese meeting notice | 12 | 明天｜下午｜两点｜开会｜，请｜把｜去年｜的｜租房｜合同｜带上｜。 |
| 明天下午 2 PM 开会。 | 8 | 明天｜下午｜␠｜2｜␠PM｜␠开｜会｜。 |
| `apple`, ` apple`, `Apple` | 1 each | IDs 22377, 23268 and 26567 respectively |
| `184930275` | 9 | 1｜8｜4｜9｜3｜0｜2｜7｜5 |
| Both dates | 10 each | One uses two hyphens. The other uses the characters for year, month and day. Their IDs differ. |
| 龘 | 2 | Bytes E9 BE (ID 82912)｜byte 98 (ID 246) |
| `asdfghjkl` | 4 | asdf｜gh｜j｜kl |

Look at the English sentence again. The space sticks to `PM` but stands alone before the digit `2`. With the three apples, you recognize the word in all three spellings and each costs one step, but the three IDs are different. When replicating a test, check what came along for the ride on the clipboard. A stray space or a curly apostrophe in place of the straight one can change the input.

The Chinese notice has nineteen Chinese characters, a comma and a full stop. That's twenty-one visible characters and just twelve tokens. Some boundaries look quite natural even to a human reader. Tomorrow and afternoon each get one piece. Others cut across the way people would explain the sentence. The comma and 请, the character for “please,” share a single piece. Both that unexpected boundary and the perfectly sensible one around “contract” come from the same set of rules.

For the long number, this [tokenizer](../../appendix/glossary.md#term-tokenizer) separates each digit before its merge rules even get a chance to act. Nine digits produce exactly nine pieces. The two dates tie at ten apiece, though different pieces occupy their positions. Even when every digit is visible on its own, adding two long numbers still requires you to line up the digits and handle carries. And a sequence that looks like random typing to you may contain a familiar whole piece like `asdf`. Change a letter and count again. Appearances make a poor substitute for the [tokenizer](../../appendix/glossary.md#term-tokenizer) in front of you.

## A harder kind of error to catch

We now have a precise name for the “word” that stood in for part of the process in the first two chapters. Between “I'm hungry and I want noodles” in Chinese and the [model](../../appendix/glossary.md#term-model)'s seven input numbers sit a [tokenizer](../../appendix/glossary.md#term-tokenizer) and a fixed [vocabulary](../../appendix/glossary.md#term-vocabulary). Each step chooses another available piece. The system saves positions on familiar expressions and can still spell things it's never seen. The edge of a printed character can land in the middle of a step, or one step can carry several characters at once.

A miscount or a missing letter is relatively easy to catch. Ask for a headline, read the candidates, then check the one you like with the publication's character counter. In seconds you know by how much it clears or exceeds the limit. There's little to gain by arguing with an assistant about whether it knows how to count when you have the same measuring stick your editor will use.

The lease from the preface left us with a harder question. Sometimes there are no rare characters to deal with and no spelling to reverse. The assistant writes a perfectly fluent sentence and supplies the author, title and publication year of a book to support it. Then you go looking for that book. Or it explains what a clause in your lease requires, you turn back to the page, and the clause simply isn't there.

At that point you could draw every [token](../../appendix/glossary.md#term-token) boundary correctly and still be no closer to finding the missing clause. What lets a system continue a sentence so smoothly with a provision that doesn't exist? In Chapter 4 we'll go back to the lease to find out.

## Sources

- [Pinned Qwen2.5-0.5B tokenizer used for the measurements](https://huggingface.co/onnx-community/Qwen2.5-0.5B/blob/bae5ceaee026f0d0592858b2bd27645a06f19c42/tokenizer.json)
- [Gemma 2 technical report, including vocabulary size and tokenizer](https://arxiv.org/html/2408.00118v3)
- [Sennrich et al. on using byte-pair encoding for rare words](https://aclanthology.org/P16-1162/)
- [Edman et al., CUTE character-manipulation experiments, EMNLP 2024](https://aclanthology.org/2024.emnlp-main.177/)
- [Petrov et al. on tokenizer length disparities, NeurIPS 2023](https://arxiv.org/abs/2305.15425)
- [An example of pricing by input and output tokens](https://developers.openai.com/api/docs/pricing)

[Contents](../../README.md) · [Glossary](../../appendix/glossary.md) · [← Previous](01-02-sampling.md) · [Next →](01-04-hallucinations.md)
