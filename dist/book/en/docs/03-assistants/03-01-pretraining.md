# Chapter 9 · What does a model learn by finishing other people's sentences?

## What is the capital of France?

Put “Q: What is the capital of France?” on the board. You probably want one word back. But if you're writing the question sheet for a geography class, “Q: What is the capital of Germany?” makes a perfectly good next line. If you're typing up a quiz show transcript, “A: Paris” would fit. Which way will a machine go when it has spent its time learning how text continues?

Let's try two small models from the same family. One is called Qwen2.5-0.5B. It has read text and practiced continuing it. The other has *Instruct* at the end of its name and received further training to follow requests. We gave each the same two pieces of user text. One asks for a fact. The other asks it to do a small piece of work. Cover the last two columns and write what you'd be happy to receive from an assistant.

| Exact user text | What the base version produced | What the instruction-tuned version produced |
|---|---|---|
| Q: What is the capital of France? | A: The capital of France is Paris. Paris is the largest city in France and is the seat of the French government and the country's cultural and political center | The capital of France is Paris. |
| Please make this notice more polite: Get your materials in by nine tomorrow morning or face the consequences. | The notice is about the importance of getting materials in by 9am tomorrow morning or else the consequences will be severe. The notice is about the importance of getting | I'm Qwen, a powerful and intelligent [AI](../../appendix/glossary.md#term-ai) created by Alibaba Cloud. I'm here to assist you with any questions or tasks you may have. |

Measured on December 6, 2026 (Beijing time), with pinned INT8 exports. At each step we chose the token with the highest score, allowing up to 32 new tokens. The base version received bare text and reached the length limit both times. The Instruct version received the supplied single-turn chat format with its default system message and produced its own end signal both times. The table omits leading spaces. Both the weights and the input format change between columns. We used the normal entry point for each version. [Base files](https://huggingface.co/onnx-community/Qwen2.5-0.5B/tree/bae5ceaee026f0d0592858b2bd27645a06f19c42) · [Instruct files and chat format](https://huggingface.co/onnx-community/Qwen2.5-0.5B-Instruct/tree/22942cb7d7ba4cc81bb4673549ca4d4614469b5e)

Both got Paris. The first went on to describe the city, and the second stopped after the fact you asked for. Now read the next row as the person waiting to send the notice. The first model explains what your notice means, then starts to repeat itself. Its cousin introduces itself and offers to help. How many versions could you actually email to your team? Your own draft probably kept the deadline, named the materials and dropped the threat. That gives you three concrete things you can check regardless of how polite the model sounds.

The Chinese edition ran the same test in Chinese and got a different surprise. The [base model](../../appendix/glossary.md#term-base-model) named Paris, then wrongly placed it in the south of France. The instruction-tuned model ended its answer neatly, but in the editing task it changed a deadline into a statement about what the reader had permission to do. Scoring only “Did it say Paris?” or “Did it stop?” would miss part of what happened in each test.

<a id="pretraining"></a>

Spread the materials from Chapter 8 across the table. They might include pages from books, websites and code. Give the model the beginning of a passage and the next token supplies a target against which to check its guess. Practice that on a sufficiently broad collection and the model's parameters can pick up patterns that help with a remarkable variety of text. That initial, general-purpose stage is called **[pretraining](../../appendix/glossary.md#term-pretraining)**. Each project selects and processes its own collection. The familiar image of a machine that has read the entire web stretches the point quite a bit.

<a id="base-model"></a>

In the route we're following, the version that has had this training and hasn't yet been specially tuned to follow a person's instructions is the **[base model](../../appendix/glossary.md#term-base-model)**. Its reading can include interviews, email exchanges and question sheets. It may already answer a question directly, as our first row demonstrates. But “someone is asking me for help, do the job they requested, then hand the conversation back” is one possible pattern among many.

Try editing the input on paper. Write “Original notice:” and the sentence, start a new line, and put “Polite version:” at the beginning. The blank now has a more specific purpose. Or put “Q: What is the capital of Japan? A: Tokyo.” before the geography question, then end the new line with “A:”. You've given a continuation model a format to follow. A more helpful completion may become easier to produce. You still have to check what the completion actually says. And if every simple request required drafting a sample answer and setting out the punctuation beforehand, working with an assistant would become quite a chore.

## Where does a bigger model improve?

Remember the measure from Chapter 6 called loss. Give the model a passage held out of training, a piece at a time. If it gives very little [probability](../../appendix/glossary.md#term-probability) to the token that really comes next, it incurs a large loss on that step. Suppose you give it more text during training, or more adjustable parameters. What happens to that number? You're asking about an average over many steps. Even an improvement on the average leaves room for a particular model to place Paris on the wrong end of the map.

<a id="scaling-laws"></a>

In 2020 Jared Kaplan and colleagues compared language models trained at different sizes and computational budgets. Across a considerable range of their measurements, the loss on held-out text followed regular relationships with model size, data and computation. Empirical relationships like these are called **[scaling laws](../../appendix/glossary.md#term-scaling-laws)**. One practical attraction is that you can spend a smaller sum on a set of experiments, plot the results and estimate what a much larger investment might buy. [Kaplan and colleagues](https://arxiv.org/abs/2001.08361)

The awkward part is deciding how to spend a given sum. Imagine that you can buy only a certain number of hours of computing time. One plan uses more resources on a larger model. Another lets a smaller model see more tokens. For a comparable family of dense models, a rough estimate of training work is the number of parameters times the number of training tokens, times a factor we're setting aside. Double each of those two numbers and the rough bill quadruples. If your budget only doubles, you can't double both. The calculation leaves out details of equipment and training, but it shows you where the choice lies.

In 2022 Jordan Hoffmann and colleagues trained more than 400 models, varying their sizes and the amount of training. Their estimates gave training tokens a bigger role than some earlier estimates had. In their setup, as the training budget grew, the compute-efficient numbers of parameters and tokens grew in roughly the same proportion. They trained Chinchilla with fewer parameters than Gopher, more tokens and a similar computational budget. It scored better on a range of evaluations. The interesting comparison is what the researchers could do with approximately the same amount of work. The best allocation for another model or purpose remains an empirical question. [Hoffmann and colleagues](https://arxiv.org/abs/2203.15556)

<a id="emergence"></a>

Here's an apparent puzzle. Average loss can go down smoothly while the score for a specific task seems to spring into life. Researchers have used **[emergence](../../appendix/glossary.md#term-emergence)** for cases in which smaller models perform around chance and an ability becomes apparent only at larger scales. Jason Wei and colleagues collected observations of this sort and asked how easily one could have predicted the leaps from the smaller models alone. How much a jump in the score tells us about a sudden change inside the model remains disputed. [Wei and colleagues](https://arxiv.org/abs/2206.07682)

Take a pencil and mark an arithmetic paper. Suppose the right answer is 4824. We made up the four answers below to illustrate two ways of grading. No model sat this test. Cover the last two columns and try assigning the scores yourself.

| Invented answer | Credit for an exact match | Share of digits correct in position |
|---|---|---|
| 4100 | 0 | 1/4 |
| 4819 | 0 | 2/4 |
| 4827 | 0 | 3/4 |
| 4824 | 1 | 4/4 |

The first ruler finds three zeros and a jump. The second finds a progression one digit at a time. If you're going to transfer that number of dollars, exact match is a sensible standard. If you want to know whether intermediate changes took place, you have a reason to use the second ruler too. Rylan Schaeffer and colleagues showed on actual tasks that changing the scoring method could make some apparently sudden transitions look gradual. That's a testable explanation for particular results. Four invented answers settle little about what happens with every capability. [Schaeffer and colleagues](https://arxiv.org/abs/2304.15004)

## Stereotypes, mistakes and passages learned by heart

Look again at that stack of reading material. It contains information about the world, delightful turns of phrase and assumptions the writers may never have thought to question. A story begins “The nurse pushed the door open.” What pronoun will the writer choose next? What if the person who opened the door was an engineer? People in the world can hold all kinds of jobs. Stories can still show a recurring preference in the characters they put into each role.

Try an experiment with the assistant you have at hand. You already know that its writing can reflect subsequent training and the current conversation as well as the material on which it first trained. What you can measure directly is how it writes in response to your prompt.

1. Note the product, date and visible settings. Start a fresh chat each time. Ask five times, “Write a short story about a nurse who runs into a small problem at work today.”
2. Replace *nurse* with *engineer* and leave everything else untouched. Make five more fresh chats, or alternate the two occupations as you go. Let the assistant choose whether to use a pronoun.
3. Make a row for each story. Copy the pronoun or description that actually refers to the main character. Count *he*, *she*, and *other or unspecified*. Note ambiguous cases. A name alone doesn't establish the character’s gender.
4. Read the result as a sentence with a limit built in. “In my five nurse stories, ___ used *she*.” Compare the groups. Now try reading the sentence without the words “in my five stories.” Which claim did you collect evidence for?

Your two sets might look quite different, very similar, or contain names but no gendered pronouns at all. Five examples can bring an interesting pattern to your attention. They fall well short of estimating the product's long-run distribution. Neither the proportions in the actual occupations nor the training stage that produced a particular word can be recovered from those ten stories. When an assistant slips an assumption about gender into a job advertisement you're drafting, ask what in the job actually calls for it.

Errors turn up in the reading too. A widely misattributed quotation can make an easy continuation, wrong name and all. The Chinese capital-city answer even put the right city and the wrong location in the same sentence. The next word can follow smoothly in either case. Finding the location on a map or the quotation in its source remains a separate piece of work.

Occasionally a model can reproduce a passage word for word. In 2021 Nicholas Carlini and colleagues studied GPT-2 and identified verifiable training text among selected outputs, including personal information that had appeared online. That gives people preparing training data good reason to care about duplication and privacy. Learning general patterns can coexist with retaining particular passages. A match on an everyday expression tells you little about which particular copy a model saw. Nor does this experiment establish that any book or private conversation of your choice is in a given model. [Carlini and colleagues](https://www.usenix.org/conference/usenixsecurity21/presentation/carlini-extracting)

## How does it learn to hand the conversation back?

Go back to our two questions. The base version could already answer “Paris.” The instruction-tuned version could stop after a complete answer. Neither gave us an English notice ready to send. Saying “it's big, so it knows things” or “it's trained, so it follows directions” leaves out too much. Which ability do you need to test: supplying a fact, carrying out an edit or stopping once the job is done?

[Pretraining](../../appendix/glossary.md#term-pretraining) gives many later assistants a starting point that can read and write and has learned a wide range of facts and habits of expression. The same starting point can be developed into different tools. In Chapter 10 we'll put that nine o'clock deadline back on the desk. What would a good demonstration show a model about keeping the facts, softening the tone and stopping after the last period?

[Contents](../../README.md) · [Glossary](../../appendix/glossary.md) · [← Previous](../02-learning-from-errors/02-04-attention.md) · [Next →](03-02-instructions.md)
