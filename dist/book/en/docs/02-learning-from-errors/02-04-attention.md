# Chapter 8 · The answer is already on the page

## How a weather report writes its own practice questions

We ended Chapter 7 with a network, a way to learn its parameters and two unanswered questions. If every review needs someone to mark it positive or negative, where can we possibly get enough exercises for an entire language? Even if we get the exercises, how does the network bring an earlier clue to bear on the word it's processing now?

For the first question, get a piece of paper and use it to cover the end of a newspaper sentence. Here's a little weather report we can use: “A cold front is moving in overnight. Temperatures tomorrow morning will drop sharply. Residents heading out should bring a coat.”

Cover everything after “temperatures tomorrow morning will.” You might guess “fall” or “dip.” There's no need to hire someone to decide what answer belongs in this particular exercise. What the writer actually said is already on the page. Slide the paper along to reveal “drop.” Now what's next? The choice has narrowed. Move on to “residents heading out should,” and here comes another exercise, with another answer waiting under your hand.

For ease of reading, the table treats whole words as pieces. In a real run, each piece is one token from the [tokenizer](../../appendix/glossary.md#term-tokenizer) we met in Chapter 3. There's no guarantee that a printed English word, together with its leading space, takes just one token.

| Visible end of the passage | What's actually under the paper | What the next exercise gets to see |
|---|---|---|
| …temperatures tomorrow morning will | drop | …temperatures tomorrow morning will drop |
| …temperatures tomorrow morning will drop | sharply | …temperatures tomorrow morning will drop sharply |
| …residents heading out should | bring | …residents heading out should bring |

Watch the distinction between “what comes next in this article” and “what a writer could sensibly say.” If the editor changes “drop sharply” to “fall considerably,” the forecast still makes sense, but the first target has changed. Lower loss at this position means more [probability](../../appendix/glossary.md#term-probability) went to the original continuation. It can't tell you whether it really did get colder the next morning.

In Chapter 5 someone supplied a review with a label from outside the sentence. Here we can take a sequence of tokens, copy it onto two lines and shift the lower line by one place. Try just A, B, C, D. Put A, B, C on the top line and B, C, D underneath. The first question can see A, the second A and B, the third A, B and C. Twenty tokens give nineteen such pairs of a prefix and its next token if we don't add any start or end markers. All those exercises can share the same piece of writing.

Chapter 6's correction procedure still works. For each included position, the model calculates a distribution over the next token. The smaller the [probability](../../appendix/glossary.md#term-probability) it gives the actual ID, the larger the loss there. Suppose the original next token is “drop” and two distributions give it probabilities of 0.4 and 0.1. The second incurs the larger loss at that position. It would still incur the larger loss if both distributions ranked “rise” first. Training can score the [probability](../../appendix/glossary.md#term-probability) assigned to the target directly. It doesn't need to sample a guess and decide whether its meaning sounds close enough.

<a id="self-supervision"></a>

Combine the losses from many positions and passages, work back through the network for the gradients, then update the parameters. **[Self-supervised learning](../../appendix/glossary.md#term-self-supervised-learning)** is the name for the idea of deriving the target from the material itself. People still design the objective. In this case a one-position shift supplies all the individual answers. There's still work in finding suitable material, removing duplicates and dealing with poor-quality text. What we saved was the job of attaching a fresh human label at every position.

Now a much bigger library can provide practice. A line of verse, the next instruction in a manual, a change of direction in a weather report, and the second mention of a party to a lease can all produce a correction signal. Remembering a familiar line may help on one occasion. Learning what sorts of things can “drop,” or what tends to follow “however,” is useful in many more places. Repeated factual associations can be picked up along the way. So can the wording of a passage whose author made a mistake. Matching the next token doesn't entail checking the source.

## How an earlier clue gets to the current position

“Ming gave the keys to his mother because she had to get up early.” Stop at “she.” The word just before it is “because.” A word that helps you decide who “she” refers to is further back. Leases offer a more expensive version of the same problem. Near the bottom of the page you read “Party B shall pay the above charges.” Two paragraphs earlier you were told who Party B is and which party owes which expenses. The last few words alone don't get you very far.

One earlier way for a network to process text was to carry a running state from one position to the next. To get a clue from position 2 to position 50 along that route takes many updates. The clue could survive quite well, or it could get crowded out by more recent information. And when each position needs the one before it to finish, calculations along the chain have to queue. Could we give distant positions a shorter route to each other?

Circle the word you've reached on your piece of paper. Imagine giving a share to each position you're allowed to see, with all the shares adding up to one. Multiply the numbers those positions have to contribute by their respective shares and add the results. The current position has received a mixture. If this calculation gives a good share to a position ten places back, the numbers from ten places back enter the sum directly. At the next position the inputs change, and the shares can be worked out again.

<a id="attention"></a>

This mechanism for computing shares from the representations at the current and visible positions, then combining information according to those shares, is called **[attention](../../appendix/glossary.md#term-attention)**. Here, paying attention is an operation you can do with arithmetic. A share of 60 percent multiplies that position's contribution to this particular mixture by 0.6. It doesn't reveal a subjective experience of concentrating, or establish that the word caused sixty percent of the final answer.

Consider the two uses of “bank” from Chapter 7. By the time you reach “bank” in “after depositing her pay, she left the bank,” the deposit is already available as a clue. In “she tied the canoe to the river bank,” the canoe and river are already available. If you started a sentence with “Bank” and only supplied a clue three words later, the *earlier* position couldn't have used that future clue. A later position could use both. Move the paper from left to right and you can check the ordering for yourself.

<a id="transformer"></a>

Combine attention with layers of computation at individual positions, connections for carrying signals onward, and other components, and you have the basic idea of a **[Transformer](../../appendix/glossary.md#term-transformer)**. Many next-token language models are built on variants of this architecture. In the kind of model we're discussing, each position can use itself and the permitted earlier positions. It can't look ahead at the token it's supposed to predict. How far back the available [context](../../appendix/glossary.md#term-context) extends, and which positions can connect directly, depend on the particular design and input.

That restriction still lets the hardware work on many exercises side by side during training. The newspaper article already exists in full. At a given layer, the system can process many positions at once, each with its *own* cutoff. Position 5 has one patch of paper over its future, position 50 another. The next layer uses the results of the previous one. Losses across positions can contribute to the same parameter update. Now imagine generating a passage live. Until token 51 has been chosen, we don't know which text token 52 will follow. Parallel work on the positions of a known training passage and ordinary step-by-step generation have different dependencies.

> **What was the 2017 paper trying to do?**
>
> In *Attention Is All You Need*, Ashish Vaswani and seven coauthors introduced the Transformer. Their experiments were machine translation, from English to German and from English to French. They showed strong translation results and improved parallelism during training without relying on the previous position-by-position chain of recurrent states. The architecture also contained components such as computations at each position. The networks we now use for text continuation developed from that work. A modern chat window is a long way from the original translation task.

## Try drawing the connections you can use

<a id="try-attention"></a>

<a id="part-two-lab"></a>

Write out “Ming gave the keys to his mother because she had to get up early.” We'll draw two pictures. First put your finger on “she” and cover the rest of the sentence. Then go back to “keys” and cover what's to its right. You've kept the sentence and changed only the place where you stop, yet some clues have disappeared.

This is a **teaching illustration**. To make it fit on a sheet of paper, group the text in readable pieces and pool the unlisted visible positions under “other.” The percentages are choices made for the exercise. We haven't measured the weights inside any model. Each row is a separate distribution.

| Current position | Ming | keys | mother | Other visible positions | Total |
|---|---:|---:|---:|---:|---:|
| she | 10% | 10% | 60% | 20% | 100% |
| keys | 30% | 50% | 0% (still covered) | 20% | 100% |

1. Starting at “she,” draw lines to the first three named positions. Make bigger shares thicker. The current “she” position is itself visible and sits in the “other” group in that row. Where does the thickest line go? Which connections skip intervening words?
2. Move to “keys.” Why is the “mother” entry zero now? If you gave it 20 percent and took an equal share away elsewhere, the row would still add up to a hundred. What rule would you nevertheless break?
3. Give each position just one number to send. Let Ming send 1, keys 4 and mother 10. All the other visible positions send zero. Calculate the mixture for each row. Finally, in the “she” row, move twenty percentage points from mother to keys and calculate again.

Check the first row: `0.1 × 1 + 0.1 × 4 + 0.6 × 10 = 6.5`. The second uses only what is visible there: `0.3 × 1 + 0.5 × 4 = 2.3`. The revised first row gives `0.1 × 1 + 0.3 × 4 + 0.4 × 10 = 5.3`. You took a share away from a value of 10 and handed it to a value of 4, so the mixture fell. Just looking at how thick a line is misses something. The number being carried along it also helps determine the outcome.

Real networks carry lists of numbers, and many calculation paths across many layers contribute to a result. Our exercise shows how information from a distance *can* enter the current computation when that information is visible. It offers no evidence that a particular model gives “mother” sixty percent in this sentence, or that a single thick line guarantees a correct answer. Even if you as the reader have identified who “she” means, how a trained system uses this clue to continue the sentence is a further question.

## The second boundary: what changes when you chat?

Since Chapter 5 we've followed a [language model](../../appendix/glossary.md#term-language-model) through training. A batch of material goes through the network and produces a loss. Gradients are calculated on the way back and many parameters are updated. A model that made poor use of the clues around “she” and “mother” may get better at it. Now suppose training pauses and the team puts that version at your disposal. You open a chat and tell it something it couldn't possibly have known before.

<a id="inference"></a>

**[Inference](../../appendix/glossary.md#term-inference)** means running an already trained model on an input to obtain an output. In ordinary conversation an *inference* might be a conclusion you've reached from evidence. The engineering use here applies just as much to naming a ginger cat, translating a sentence or finishing a weather report. Whether the model is solving a problem that requires a chain of logical reasoning is a separate matter.

| What to compare | Training | Ordinary chat inference |
|---|---|---|
| Aim of the operation | Improve parameters using known targets | Produce a result with the given input and current parameters |
| Computation | Predict, calculate loss, backpropagate and change parameters on an update step | Compute an output and, in generation, append the chosen token for the next step |
| What varies | The batches, intermediate results and parameters being updated | The input, generated tokens, intermediate state and next-step distribution |
| What you can observe | Compare loss and performance on fresh examples before and after updates | Change one line of [context](../../appendix/glossary.md#term-context) and the answer can change immediately |

Try a thought experiment. In the morning you tell an assistant, “For this story, assume pure water boils at 50 degrees Celsius at one standard atmosphere.” It may happily keep writing within your fictional world. Should someone asking an ordinary physics question in the afternoon suddenly get your fifty degrees? Your sentence would need an actual route into that other person's session. The same fixed parameters with two different inputs are already enough to account for different replies. In the real world pure water still boils at about 100 degrees Celsius at one standard atmosphere.

The thought experiment distinguishes two mechanisms. It can't diagnose a server. Even if you asked a friend to try the same question in the afternoon, one reply wouldn't tell you whether training took place. Your friend might phrase it differently. The system might supply different material, or sampling might choose different tokens. Establishing that parameters were updated calls for evidence about the operation that ran.

You can do a gentler test with your own cup. Make up an unlikely name for it, perhaps “Bluebell Seven.” In a chat, say “My blue mug is called Bluebell Seven,” then ask for its name. If your product allows it, open a fresh chat and ask the question again. Note whether cross-chat memory was on, and whether you copied across any of the earlier text. A correct answer in the original chat is consistent with the name being available in the input. A correct or incorrect answer in the fresh chat is another observation to record.

Some products store information and later supply an old note as part of a new input. Some services, depending on their data-use rules, may use material later in a separate training process. Those are operations with different times and different effects. For a particular product, check its settings and documentation. **During ordinary chat inference, what you just said can change the answer while the parameters of the version generating it stay fixed.** That's our second boundary.

## From completing text to answering a question

Part Two started with a handful of scores on takeout reviews. We can finally revisit a question from Part One. Where does a particular table of next-token probabilities come from? The representations of the tokens, the transformations through the layers and the use of clues from the available text together bring this particular input to the output. The parameters were shaped by many practice questions. Today's distribution is calculated for today's prefix. All those original next tokens made practice possible even on writing that nobody had ever labeled as questions and answers.

There's still some distance between a machine that can continue text and an assistant you'd like to work with. Suppose we give a model trained mainly on continuation the opening “Question: What is the capital of France?” The person at the keyboard is waiting for “Paris.” The fragment on the page, however, could belong to more than one kind of document. “Answer: Paris” would fit. A geography quiz could just as well continue “Question: What is the capital of Germany?” and later add “Ten points per question.” These are illustrations of different possible passages, not a measured ranking of what a particular product will write.

A model has picked up many associations that could help it answer. How do we get it to take the role of the person *answering* when you address it with a question? That's where Part Three begins.

## Sources

- [Hugging Face on training a model to predict the next token from its prefix](https://huggingface.co/docs/transformers/tasks/language_modeling)
- [Vaswani et al., Attention Is All You Need, 2017](https://arxiv.org/abs/1706.03762)
- [Dive into Deep Learning on the computations in a Transformer](https://d2l.ai/chapter_transformers/transformer-block.html)
- [Jain and Wallace on limitations of attention weights as explanations](https://aclanthology.org/N19-1357/)

[Contents](../../README.md) · [Glossary](../../appendix/glossary.md) · [← Previous](02-03-layers.md) · [Next →](../03-assistants/03-01-pretraining.md)
