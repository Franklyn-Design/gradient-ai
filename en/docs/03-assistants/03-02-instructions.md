# Chapter 10 · Teaching it to answer like an assistant

## It said Paris. How did it know to stop?

Remember the first question in Chapter 9? The base version named Paris and continued with a description of the city. The instruction-tuned version wrote “The capital of France is Paris.” and handed the conversation back. In the next row it finished just as neatly, but introduced itself instead of rewriting the notice. Writing a sentence, stopping at a suitable point and doing the job someone asked for turn out to be three things you can mark separately.

Suppose you're the one teaching the machine. You want it to take the edge off “Get your materials in by nine tomorrow morning or face the consequences.” You could give it a rule about being polite. You could also show it what you mean. “Please send your materials by nine tomorrow morning so we can put the packet together on time. Thank you.” Lay the two versions side by side. What stayed? The materials and the deadline. What changed? A request took the place of a threat. Where should it stop? After thanking the recipients, before trying to write their reply. A short demonstration gives three clues that “be polite” leaves open.

<a id="fine-tuning"></a>

Once you have a model trained on a broad collection of text, you can take its existing parameters as a starting point and continue training on material chosen for a new purpose. This is **[fine-tuning](../../appendix/glossary.md#term-fine-tuning)**. A method might update existing parameters or train only a subset or a small set of added parameters. There's a distinction worth making while that notice is still on the desk. If you paste your polite draft into the chat, it gives the current answer an example to follow. If you use the draft as training material, compare predictions with the demonstration and update parameters using gradients, you've made a change that can affect answers on subsequent inputs.

<a id="instruction-tuning"></a>

To teach a model to follow requests, arrange some of the training material in pairs. First comes the instruction, then a response worth imitating. Training the model to respond appropriately to such instructions is called **[instruction tuning](../../appendix/glossary.md#term-instruction-tuning)**. One common approach takes the setup you saw in Chapters 6 and 8 and calculates the loss one token at a time on the assistant’s part of the exchange. The request supplies the conditions. The demonstration supplies targets for what to write under those conditions.

| Illustrative request | One possible demonstration | What the writer protected |
|---|---|---|
| What is the capital of France? | The capital of France is Paris. | Answer the question and stop. |
| My notes say “Draft due Tuesday. Lee checks the figures. Publish Friday.” Make three action items. | Submit the draft Tuesday. Lee checks the figures. Publish Friday. | Keep the three actions and dates. Avoid inventing additional assignments. |
| What does chapter three of Marian Wetherfold’s *Fenland Sluice Rents in the Wrenmere Toll Books* say? | I have no verified contents page for that book. If you have a copy, I can help you check it. | Keep a guess from the title from turning into a claim about an actual chapter. |

We wrote these examples for this chapter. Look at the last one in reverse. Suppose the person writing demonstrations always supplies a plausible chapter summary to avoid disappointing a reader. Repeated training could make *that* pattern easier to produce too. Picking a demonstration involves a decision about what it means to have done the job well.

Where do demonstrations come from? People can write them, or models can propose candidates that are filtered or revised. Different projects make different choices. In 2022 Ouyang and colleagues described the InstructGPT procedure, which started with human demonstrations and then used preference feedback of the kind we'll see in Chapter 11. On their distribution of prompts, their evaluators preferred the outputs of a 1.3-billion-parameter model trained by the full procedure to those of the 175-billion-parameter GPT-3 comparison model. Several training steps went into the result. The study doesn't let you give demonstrations alone the credit for that comparison. Self-Instruct provides a separate example of generating instruction data with a model and filtering it. [The InstructGPT study](https://arxiv.org/abs/2203.02155) · [The Self-Instruct study](https://arxiv.org/abs/2212.10560)

## Lay the chat bubbles out in a line

Picture two bubbles on a screen. One asks “What is the capital of France?” The other replies “Paris.” You follow up with “Name a famous museum there.” Hand that last sentence to a stranger on a piece of paper and they'll probably ask where *there* is. How does the machine get the place name when you haven't typed it a second time?

In many text chat systems the application keeps messages with their roles, selects what to include from the available history and encodes it in the format the model expects. Marks in the resulting sequence of tokens can indicate who spoke, where a turn ended and where a reply should start. Imagine laying the conversation out as a series of paper slips. Our brackets are teaching symbols. Actual control tokens vary by model. [Hugging Face’s chat template documentation](https://huggingface.co/docs/transformers/chat_templating)

```text
[System] Give clear, concise answers.
[User] What is the capital of France?
[Assistant] The capital of France is Paris.[End]
[User] Name a famous museum there.
[Assistant]
```

Write a few words on the final slip. The Louvre comes readily to mind. Now cover the second and third lines with your hand. Read “Name a famous museum there” again. Where is *there* this time? The person trying to answer hasn't changed. The text available on the desk has. The attention mechanism from Chapter 8 has a small job here: the earlier city name provides a clue when the model starts writing about a museum.

Look again at the empty assistant line. It places the continuation at a position where the assistant speaks. The end mark in the earlier reply shows where that turn stopped. A model that repeatedly encounters such roles and boundaries in training can learn patterns for replying there and for ending a turn. Generation can also stop because of a length limit or another stopping condition set by an application. The base version in Chapter 9 ran into our length limit.

In a long conversation a product can select recent messages, summarize older material or add material relevant to the current question. It can also reuse earlier computations. Our slips show which content and roles are available at this step. The screen history alone won't tell you whether every old line made it into the current input or whether the program recalculated everything from scratch. We'll test in Part IV what happens to a slip you supplied yesterday.

## Why can the same model sound like a different person?

One assistant receives a task and lists three action items. Another asks what the student has tried and offers a hint. You've heard the two apps use the same underlying model. What could account for a difference that large? Look back at the top slip.

<a id="prompt"></a>

The input supplied to a [language model](../../appendix/glossary.md#term-language-model) to guide its response is called a **[prompt](../../appendix/glossary.md#term-prompt)**. The word is short, but the input can be long: a question, three formatting requirements, a worked example or the notice you'd like edited. Change “Rewrite this” to “Keep the deadline and the request for materials. Replace the threat with a polite request,” and you've changed this turn's prompt.

<a id="system-prompt"></a>

An application can also supply instructions in a separate system role to establish the assistant’s task, manner or expected behavior. This is commonly called a **[system prompt](../../appendix/glossary.md#term-system-prompt)**. The interface may omit it from the visible bubbles. One application might ask the model to draft a text message ready for the coordinator to send. Another might tell it to coach the writer, first asking what facts need to survive the edit. One can then hand you finished copy and the other ask “What has to arrive, and by when?” Both have the same original notice to work with.

There's a small detail here that's worth moving the slips around to see.

<a id="try-chat-format"></a>

| Situation | Who supplies “Answer in three sentences.”? | Same follow-up question |
|---|---|---|
| Ordinary chat box | You put the instruction at the start of your user message. | Why do we sometimes see a rainbow after rain? |
| Application with a system field | The application sends the instruction as a system message. Only the question goes in the user field. | Why do we sometimes see a rainbow after rain? |

Cover the first two columns. Suppose both replies come back in exactly three sentences. Can you tell from the replies which field contained the requirement? You'll have to look at the slips. If you type the characters “[System]” inside your own bubble, the application still supplies that bubble as a user message. The role comes from the message structure the application assigns. How the model treats a particular role also depends on training and on the application's own rules.

System instructions have limits, too. Tell an assistant to check the receipt before it answers, and it can still overlook a figure. A program that must prevent a payment without a receipt needs to check the payment condition separately. Products can also differ in model version, available documents, tools and generation settings. Two differently worded replies rarely tell you which one of these changed.

## Give the rainbow three different audiences

You can test what an opening instruction does without touching a product’s settings. Copy this core question: “Why do we sometimes see a rainbow after rain?” Use the same assistant with the same visible settings each time and start three fresh chats. The extra words in the last two belong to your **user message**.

1. Paste only the core question in the first chat. Save the reply.
2. In the second, start with “You teach science to elementary students. Use exactly three sentences, each no longer than twelve words.” Start a new line and paste the same question.
3. In the third, start with “Give a reader who has studied physics a two-point explanation. Use no analogy.” Add a new line and paste the same question again.
4. For each reply, record the sentence or point count, signs that the explanation fits the audience, and which physical processes it describes. Check the twelve-word limit yourself, counting space-separated words. Mark any statement of fact on which the replies differ.

The second reply might have exactly three sentences and run two words over the limit in one. Or it might hit the limit and suggest that raindrops somehow paint the sunlight. Give separate marks for conforming to the format and getting the explanation right. In a primary rainbow, sunlight bends on entering drops, different colors bend by different amounts, the light reflects inside, and it bends again on leaving. The positions of the Sun, the drops and the observer also matter. [The National Weather Service’s explanation](https://www.weather.gov/fgz/Rainbow)

To go a step further, return to the second conversation and ask “Why is there sometimes a second rainbow?” This time leave the reference to elementary school out. Does it keep the earlier manner? If it does, you've seen what happened on that turn. To test how reliably a particular opening works, repeat each condition in fresh chats and tally how often the requirements hold. An occasional word-count error by itself won't locate the point where things went wrong.

## Demonstrations give it a pattern. Who chooses between two decent answers?

Pick up the nine o’clock notice once more. One revision is so polite that it forgets the time. Another gets the deadline and materials right but sounds a little abrupt. Sit beside the colleague who has to send the message. You might not be able to write a version everyone loves on the spot, yet know exactly why the first one can't go out. “We need the deadline in there or we won't get the packet together.”

That's where Chapter 11 begins. Examples can teach the machine to take its turn and produce a usable response. Once you have several candidates, though, what makes one more useful or more considerate than another? Could you ask people to compare them, then turn those comparisons into something a model can learn from as well?

[Contents](../../README.md) · [Glossary](../../appendix/glossary.md) · [← Previous](03-01-pretraining.md) · [Next →](03-03-feedback.md)
