# Chapter 3 · A Quick Reference to 60 Essential Terms

[Contents](../../README.md) · [Previous: From a Rulebook to an Assistant That Can Draft Replies](01-02-history.md)

The book club wants an assistant that can read library rules and help answer emails. At a meeting, one person says, “Let's [chunk](../../appendix/glossary.md#term-chunking) the documents for [RAG](../../appendix/glossary.md#term-rag).” Someone else asks, “[Latency](../../appendix/glossary.md#term-latency) went down. What about [throughput](../../appendix/glossary.md#term-throughput)?” When you hear a sentence like that, start with the word that stopped you. Does it describe the materials, a learning method, a step in answering, or a way to judge results?

**How to use this chapter.** There are five groups of twelve terms. Under each example, “Pronunciation and full entry” takes you to the English term, a pronunciation guide, and related words. The link beside it takes you to an experiment in this book or to further reading. The examples are drawn from imaginary book club conversations so you can hear each word in a complete sentence. Compiled in December 2026.

[Foundations](#basics) · [Models](#learning) · [Language](#language) · [Applications](#application) · [Industry terms](#industry)

<a id="basics"></a>
## Foundations · What do you teach with and test on?

<a id="lookup-ai"></a>
### Artificial intelligence (AI)

**In a sentence.** The study of how to get machines to perform tasks such as perception, judgment, and choosing actions.

**Everyday analogy.** It's like adding someone to the book club desk who can judge why a message was sent.

**Where you might hear it.** “Our email software says it has smart features. What exactly can it help me decide?”

[Pronunciation and full entry](../../appendix/glossary.md#term-ai) · [Chapter 1's email-sorting experiment](01-01-learning.md#mail-exercise)

<a id="lookup-expert-system"></a>
### Expert system

**In a sentence.** A program encodes domain knowledge and rules of inference, then applies the rules whose conditions fit a situation.

**Everyday analogy.** Think of consulting the duty manual. First check who is applying, then decide which rule to look up.

**Where you might hear it.** “This borrowing approval system can list the three library rules it applied.”

[Pronunciation and full entry](../../appendix/glossary.md#term-expert-system) · [The duty manual in Chapter 2](01-02-history.md)

<a id="lookup-machine-learning"></a>
### Machine learning (ML)

**In a sentence.** A computer learns patterns from examples or experience that it can apply to new situations.

**Everyday analogy.** After seeing many sorted messages, you try sorting the next one yourself.

**Where you might hear it.** “Sellers keep switching addresses to send ads. Can we teach the computer to recognize them using emails we've already sorted?”

[Pronunciation and full entry](../../appendix/glossary.md#term-machine-learning) · [Chapter 1's email-sorting experiment](01-01-learning.md#mail-exercise)

<a id="lookup-deep-learning"></a>
### Deep learning (DL)

**In a sentence.** Multiple layers of adjustable computation learn together from examples how to combine useful clues.

**Everyday analogy.** When sorting mail, you first notice individual phrases, then combine clues from different places to make a judgment.

**Where you might hear it.** “‘Discount’ can show up on an invoice too. We need to take the surrounding sentences into account.”

[Pronunciation and full entry](../../appendix/glossary.md#term-deep-learning) · [The comparison in Chapter 1](01-01-learning.md)

<a id="lookup-dataset"></a>
### Dataset

**In a sentence.** A collection of data brought together for a particular task.

**Everyday analogy.** Imagine a binder of incoming messages collected according to the same criteria.

**Where you might hear it.** “Are this year's emails from new students and last year's member emails part of the same collection?”

[Pronunciation and full entry](../../appendix/glossary.md#term-dataset) · [Google's Machine Learning Glossary](https://developers.google.com/machine-learning/glossary)

<a id="lookup-example"></a>
### Example

**In a sentence.** A record treated as one observation in an analysis or experiment.

**Everyday analogy.** If each message counts as one record, a thread of five messages contains five observations.

**Where you might hear it.** “Is one record here an email or a whole conversation?”

[Pronunciation and full entry](../../appendix/glossary.md#term-example) · [Google's Machine Learning Glossary](https://developers.google.com/machine-learning/glossary)

<a id="lookup-feature"></a>
### Feature

**In a sentence.** Information taken from a record to help make a judgment.

**Everyday analogy.** When sorting email, the sender's address is one clue. A reminder in the body to pay by a certain date is another.

**Where you might hear it.** “If we hide the sender's address, can the computer still sort it correctly?”

[Pronunciation and full entry](../../appendix/glossary.md#term-feature) · [Google's Machine Learning Glossary](https://developers.google.com/machine-learning/glossary)

<a id="lookup-label"></a>
### Label

**In a sentence.** The target answer supplied with an example, such as a category or numerical value.

**Everyday analogy.** It's like an answer slip stuck to the back of a practice email that you turn over after sorting.

**Where you might hear it.** “One person labels this promotion an ad, another labels it a to-do. Whose standard should we use?”

[Pronunciation and full entry](../../appendix/glossary.md#term-label) · [Google's Machine Learning Glossary](https://developers.google.com/machine-learning/glossary)

<a id="lookup-training"></a>
### Training

**In a sentence.** Using data and a learning objective to adjust a [model](../../appendix/glossary.md#term-model) so that it better meets the requirements of a task.

**Everyday analogy.** During practice, you keep checking the answers and revising your method for sorting mail.

**Where you might hear it.** “Will this correction be included in the next round of learning, or does it only fix this one result?”

[Pronunciation and full entry](../../appendix/glossary.md#term-training) · [Google's Machine Learning Glossary](https://developers.google.com/machine-learning/glossary)

<a id="lookup-inference"></a>
### Inference

**In a sentence.** The stage in which a [model](../../appendix/glossary.md#term-model) applies what it learned to produce a result for an input. The term can also mean logical reasoning, depending on context.

**Everyday analogy.** You use the method you've practiced to handle today's mail.

**Where you might hear it.** “Is this bill charging for each actual answer or for training the system again?”

[Pronunciation and full entry](../../appendix/glossary.md#term-inference) · [Google's Machine Learning Glossary](https://developers.google.com/machine-learning/glossary)

<a id="lookup-training-set"></a>
### Training set

**In a sentence.** The portion of the examples used to learn and adjust the [model](../../appendix/glossary.md#term-model).

**Everyday analogy.** It's like a workbook you're allowed to revisit, checking the answers as often as you like.

**Where you might hear it.** “Was this test email ever included in the practice material?”

[Pronunciation and full entry](../../appendix/glossary.md#term-training-set) · [Google's Machine Learning Glossary](https://developers.google.com/machine-learning/glossary)

<a id="lookup-test-set"></a>
### Test set

**In a sentence.** Data set aside to estimate how a method performs on new examples after you've chosen the method.

**Everyday analogy.** It's like a sealed exam paper. Once you've revised your method against it many times, you'll need a fresh exam.

**Where you might hear it.** “We've changed several versions to do better on these questions. Do we have any independent questions left for a final test?”

[Pronunciation and full entry](../../appendix/glossary.md#term-test-set) · [Google's Machine Learning Glossary](https://developers.google.com/machine-learning/glossary)

<a id="learning"></a>
## Models · What changes during learning?

<a id="lookup-model"></a>
### Model

**In a sentence.** A computational method that converts input information into a judgment, a number, or another output.

**Everyday analogy.** Think of a sorting method. Different methods can sort the same email differently.

**Where you might hear it.** “These inboxes look alike. Do they use the same method underneath to make decisions?”

[Pronunciation and full entry](../../appendix/glossary.md#term-model) · [Google's Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-parameter"></a>
### Parameter

**In a sentence.** A numerical value inside a computational method that helps determine the result. Learning can adjust such values.

**Everyday analogy.** It's like the weight you give different clues when sorting mail.

**Where you might hear it.** “Did the internal numbers change, or just the buttons users see?”

[Pronunciation and full entry](../../appendix/glossary.md#term-parameter) · [Google's Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-hyperparameter"></a>
### Hyperparameter

**In a sentence.** A setting that controls learning or the design of a [model](../../appendix/glossary.md#term-model), usually chosen by a person or a separate search procedure.

**Everyday analogy.** Before practice, you decide how many emails to read at once and how big an adjustment to make each time.

**Where you might hear it.** “The two experiments read different numbers of emails at once. We should record that when we compare them.”

[Pronunciation and full entry](../../appendix/glossary.md#term-hyperparameter) · [Google's Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-neural-network"></a>
### Neural network

**In a sentence.** A series of connected, learnable computations that gradually transform inputs into results.

**Everyday analogy.** Picture a conveyor belt connecting a series of mail-sorting stations.

**Where you might hear it.** “Can it consider two clues several lines apart in the same email together?”

[Pronunciation and full entry](../../appendix/glossary.md#term-neural-network) · [Google's Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-loss-function"></a>
### Loss function

**In a sentence.** A function that turns the difference between a prediction and a target into a number to guide learning.

**Everyday analogy.** Imagine a practice scorecard that deducts more points for missing a payment notice than for missing an ad.

**Where you might hear it.** “Both sorting mistakes cost one point. Does that reflect what the person on duty is most worried about?”

[Pronunciation and full entry](../../appendix/glossary.md#term-loss-function) · [Google's Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-gradient"></a>
### Gradient

**In a sentence.** It describes the direction and rate at which a result changes when each adjustable value moves slightly. In the sorting exercise, the result could be the number of points deducted.

**Everyday analogy.** Think of how steep the ground is in different directions where you're standing. That tells you about your current position.

**Where you might hear it.** “Which knob, turned just a little, would change the current penalty the most?”

[Pronunciation and full entry](../../appendix/glossary.md#term-gradient) · [Google's Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-gradient-descent"></a>
### Gradient descent

**In a sentence.** A method that adjusts numerical values in small steps in the direction that locally reduces loss.

**Everyday analogy.** You check the slope again after each downhill step. You might never reach the lowest point on the whole mountain.

**Where you might hear it.** “This change made the penalty bigger. Could the step have been too large?”

[Pronunciation and full entry](../../appendix/glossary.md#term-gradient-descent) · [Google's Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-learning-rate"></a>
### Learning rate

**In a sentence.** A setting that controls step size in an update rule.

**Everyday analogy.** It determines whether you turn the knob half a turn or just one notch at a time.

**Where you might hear it.** “We overshot. Let's try a smaller step and hold everything else steady.”

[Pronunciation and full entry](../../appendix/glossary.md#term-learning-rate) · [Google's Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-batch"></a>
### Batch

**In a sentence.** A group of examples processed together.

**Everyday analogy.** One stack of letters goes through the sorting desk together, with the next stack to follow.

**Where you might hear it.** “The screen says eight emails at a time. Are all eight processed together?”

[Pronunciation and full entry](../../appendix/glossary.md#term-batch) · [Google's Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-epoch"></a>
### Epoch

**In a sentence.** Under the usual convention for a finite [dataset](../../appendix/glossary.md#term-dataset), one complete pass through the [training](../../appendix/glossary.md#term-training) material counts as one epoch.

**Everyday analogy.** You finish the workbook from the first page to the last. Dividing the pages into stacks doesn't change the fact that you've made one pass.

**Where you might hear it.** “We've gone through this collection of emails from start to finish three times. Is another pass worthwhile?”

[Pronunciation and full entry](../../appendix/glossary.md#term-epoch) · [Google's Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-overfitting"></a>
### Overfitting

**In a sentence.** Learning fits accidental details of existing data so closely that performance suffers on new data.

**Everyday analogy.** You memorized one bookstore's footer and then struggled to sort messages from other sellers.

**Where you might hear it.** “Practice scores keep improving, but it does worse and worse on new sellers' emails. What should we check first?”

[Pronunciation and full entry](../../appendix/glossary.md#term-overfitting) · [Google's Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-generalization"></a>
### Generalization

**In a sentence.** The ability of a learned method to keep working on new examples that weren't used in learning.

**Everyday analogy.** Try a different day with senders you've never seen. You can still sort the messages correctly.

**Where you might hear it.** “We've only tested bookstore emails. Can we claim it sorts recruitment emails too?”

[Pronunciation and full entry](../../appendix/glossary.md#term-generalization) · [Google's Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

<a id="language"></a>
## Language · How does a sentence go in and come out?

<a id="lookup-large-model"></a>
### Large model

**In a sentence.** A [model](../../appendix/glossary.md#term-model) considered large in its field. Ask what the comparison is when someone calls it large.

**Everyday analogy.** Comparing a big sorting center with a mailroom makes more sense when you know how much mail each handles.

**Where you might hear it.** “Does this job need such a big system? Can we test the small option too?”

[Pronunciation and full entry](../../appendix/glossary.md#term-large-model) · [The comparison in Chapter 1](01-01-learning.md)

<a id="lookup-language-model"></a>
### Language model

**In a sentence.** It models patterns in sequences of text. A common way to generate text is to choose successive pieces based on the text already present.

**Everyday analogy.** When drafting a reply, you choose a plausible opening from several options and then keep writing.

**Where you might hear it.** “It sounds like our library rules. Where is the actual rule?”

[Pronunciation and full entry](../../appendix/glossary.md#term-language-model) · [Hugging Face LLM Course](https://huggingface.co/learn/llm-course/chapter1/1)

<a id="lookup-token"></a>
### Token

**In a sentence.** A discrete unit a [model](../../appendix/glossary.md#term-model) uses to process text. It may be a word, part of a word, a symbol, or another piece.

**Everyday analogy.** Imagine cutting an email into slips of paper. Each slip needn't contain exactly one Chinese character.

**Where you might hear it.** “Why do two systems bill for different numbers of pieces in the same Chinese email?”

[Pronunciation and full entry](../../appendix/glossary.md#term-token) · [Hugging Face LLM Course](https://huggingface.co/learn/llm-course/chapter1/1)

<a id="lookup-tokenizer"></a>
### Tokenizer

**In a sentence.** A tool that encodes text as [token](../../appendix/glossary.md#term-token) IDs according to a set of rules and usually can decode IDs into text again.

**Everyday analogy.** Think of cutting paper with a fixed die and numbering the pieces. Change the die and the pieces change.

**Where you might hear it.** “Did we measure length with the same splitting rules as the service we'll actually use?”

[Pronunciation and full entry](../../appendix/glossary.md#term-tokenizer) · [See how a line of text becomes pieces and then IDs](https://huggingface.co/learn/llm-course/chapter2/4)

<a id="lookup-embedding"></a>
### Embedding

**In a sentence.** A set of numbers representing a word, sentence, or other object that lets us compute relationships.

**Everyday analogy.** Imagine placing emails on a map of topics. Nearby messages may be related, but you still need to read them.

**Where you might hear it.** “These questions use different words. How can we tell that both ask about event refunds?”

[Pronunciation and full entry](../../appendix/glossary.md#term-embedding) · [Guide to embeddings](https://platform.openai.com/docs/guides/embeddings)

<a id="lookup-attention"></a>
### Attention

**In a sentence.** When processing one position, it assigns different weights to information elsewhere based on the current content, then combines that information.

**Everyday analogy.** When you read ‘the usual place,’ you look back at the room mentioned in an old email.

**Where you might hear it.** “Does ‘it’ mean the library card or the projector? Which earlier sentence would tell us?”

[Pronunciation and full entry](../../appendix/glossary.md#term-attention) · [The original translation experiment](https://arxiv.org/abs/1706.03762)

<a id="lookup-transformer"></a>
### Transformer architecture

**In a sentence.** A family of computational architectures that make extensive use of [attention](../../appendix/glossary.md#term-attention) to exchange and integrate information across positions.

**Everyday analogy.** Clues at different places in a mailroom can refer directly to each other without passing messages only between neighbors.

**Where you might hear it.** “Did this paper propose an architecture, or a product that could already send and receive email?”

[Pronunciation and full entry](../../appendix/glossary.md#term-transformer) · [The original translation experiment](https://arxiv.org/abs/1706.03762)

<a id="lookup-context-window"></a>
### Context window

**In a sentence.** The amount of text that can be processed at once, usually measured in [tokens](../../appendix/glossary.md#term-token). How inputs and outputs share the allowance depends on the system.

**Everyday analogy.** Only so much material fits on your desk, and you may also need space to write your answer.

**Where you might hear it.** “If we put the whole manual and chat history in, will there still be room for the reply?”

[Pronunciation and full entry](../../appendix/glossary.md#term-context-window) · [Google glossary: how much text fits at once](https://developers.google.com/machine-learning/glossary#context-window)

<a id="lookup-pretraining"></a>
### Pretraining

**In a sentence.** Learning broadly useful patterns from large amounts of material to provide a starting point for later tasks.

**Everyday analogy.** Before taking a shift, you read a wide range of messages to get familiar with the language people use.

**Where you might hear it.** “The [model](../../appendix/glossary.md#term-model) has read lots of public writing. Has it read the library rule revised just this week?”

[Pronunciation and full entry](../../appendix/glossary.md#term-pretraining) · [Hugging Face LLM Course](https://huggingface.co/learn/llm-course/chapter1/1)

<a id="lookup-fine-tuning"></a>
### Fine-tuning

**In a sentence.** Starting with an existing [model](../../appendix/glossary.md#term-model) and using selected data to further adjust some or all of its [trainable](../../appendix/glossary.md#term-training) values.

**Everyday analogy.** Someone who already knows how to write letters practices the library's reply format using examples.

**Where you might hear it.** “To get a consistent tone, should we continue learning from examples, or give it a sample letter each time?”

[Pronunciation and full entry](../../appendix/glossary.md#term-fine-tuning) · [Hugging Face LLM Course](https://huggingface.co/learn/llm-course/chapter1/1)

<a id="lookup-decoding"></a>
### Decoding

**In a sentence.** In text generation, the process for choosing the actual output sequence from candidates and scores supplied by the [model](../../appendix/glossary.md#term-model).

**Everyday analogy.** After each small piece you write, you pick the next from several plausible continuations.

**Where you might hear it.** “Why can it word the same invitation two ways? Please record how it chose between possibilities.”

[Pronunciation and full entry](../../appendix/glossary.md#term-decoding) · [Examples of generation strategies](https://huggingface.co/docs/transformers/generation_strategies)

<a id="lookup-temperature"></a>
### Temperature

**In a sentence.** A sampling setting that controls how concentrated the [probabilities](../../appendix/glossary.md#term-probability) of candidates are. Higher values generally give lower-[probability](../../appendix/glossary.md#term-probability) candidates a greater chance.

**Everyday analogy.** Imagine evening up the odds in a draw between a handful of popular choices and the long shots.

**Where you might hear it.** “If we want consistent date extraction, why compare results from different randomness settings first?”

[Pronunciation and full entry](../../appendix/glossary.md#term-temperature) · [Sampling settings and temperature](https://huggingface.co/docs/transformers/main_classes/text_generation)

<a id="application"></a>
## Applications · Looking things up, answering, and taking action

<a id="lookup-prompt"></a>
### Prompt

**In a sentence.** The input to a [model](../../appendix/glossary.md#term-model), which may include task instructions, examples, source material, and output requirements.

**Everyday analogy.** It's like a shift handover note explaining what to do, which page to consult, and how to reply.

**Where you might hear it.** “What if we change ‘handle my email’ to ‘list the three messages that need a reply from me’?”

[Pronunciation and full entry](../../appendix/glossary.md#term-prompt) · [OpenAI text generation guide](https://platform.openai.com/docs/guides/text)

<a id="lookup-api"></a>
### Application programming interface (API)

**In a sentence.** An agreement that lets one program request services or data from another in a specified format.

**Everyday analogy.** Like handing a form across a counter, you need the correct fields and permissions to get a result.

**Where you might hear it.** “I can look up rooms on the website. Can the calendar program look them up through an interface?”

[Pronunciation and full entry](../../appendix/glossary.md#term-api) · [Introduction to APIs](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction)

<a id="lookup-rag"></a>
### Retrieval-augmented generation (RAG)

**In a sentence.** Find material relevant to the question first, then give the material and question to a generative [model](../../appendix/glossary.md#term-model) to answer.

**Everyday analogy.** It's like an open-book question. Turn to the refund page and use the rule to draft a reply.

**Where you might hear it.** “Once the new rules take effect, can it consult the original text before answering?”

[Pronunciation and full entry](../../appendix/glossary.md#term-rag) · [The retrieval-augmented generation paper](https://arxiv.org/abs/2005.11401)

<a id="lookup-chunking"></a>
### Chunking

**In a sentence.** Breaking long documents into smaller passages for storage, retrieval, and citation, while preserving enough context.

**Everyday analogy.** When making index cards for a manual, try to keep the refund conditions and their exceptions on the same card.

**Where you might hear it.** “If we take only this paragraph, will we lose ‘except on public holidays’ on the next line?”

[Pronunciation and full entry](../../appendix/glossary.md#term-chunking) · [Guide to retrieval](https://platform.openai.com/docs/guides/retrieval)

<a id="lookup-retrieval"></a>
### Retrieval

**In a sentence.** Finding items in a collection that may relate to the current question.

**Everyday analogy.** You pull several candidate rules from the archive before reading each one.

**Where you might hear it.** “Did it get the answer wrong because it never found the refund clause, or did it find it and still answer incorrectly?”

[Pronunciation and full entry](../../appendix/glossary.md#term-retrieval) · [Guide to retrieval](https://platform.openai.com/docs/guides/retrieval)

<a id="lookup-vector-database"></a>
### Vector database

**In a sentence.** A database that stores objects represented by lists of numbers and supports operations such as searching by similarity.

**Everyday analogy.** Think of filing cards by position on a topic map and taking the nearby cards when a question comes in.

**Where you might hear it.** “We're asking about refunds for late arrivals. Why are the nearest passages all about the general refund procedure?”

[Pronunciation and full entry](../../appendix/glossary.md#term-vector-database) · [Guide to retrieval](https://platform.openai.com/docs/guides/retrieval)

<a id="lookup-reranking"></a>
### Reranking

**In a sentence.** Applying another scoring method to reorder the first set of candidates.

**Everyday analogy.** You pull ten books off the shelf, then read the contents pages to pick the closest match.

**Where you might hear it.** “The right clause is already among the candidates. Can we move it ahead of the expired one?”

[Pronunciation and full entry](../../appendix/glossary.md#term-reranking) · [Two-stage retrieval example](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html)

<a id="lookup-hallucination"></a>
### Hallucination

**In a sentence.** Content generated in an answer that sounds plausible but conflicts with facts or the supplied materials, or lacks supporting evidence.

**Everyday analogy.** A reply confidently quotes a refund deadline in days, but you can find no rule supporting that number.

**Where you might hear it.** “It says refunds arrive within seven days. Which paragraph of the library rules gives that deadline?”

[Pronunciation and full entry](../../appendix/glossary.md#term-hallucination) · [Google glossary: what an answer can invent](https://developers.google.com/machine-learning/glossary#hallucination)

<a id="lookup-tool-calling"></a>
### Tool calling

**In a sentence.** A [model](../../appendix/glossary.md#term-model) specifies an external function and its inputs. An actual result comes after the host program validates and executes the request.

**Everyday analogy.** You fill in a room-inquiry form, but someone still has to take it to the calendar desk for processing.

**Where you might hear it.** “It generated a send request. Did the email service actually accept it?”

[Pronunciation and full entry](../../appendix/glossary.md#term-tool-calling) · [Function calling guide](https://platform.openai.com/docs/guides/function-calling)

<a id="lookup-agent"></a>
### Agent

**In a sentence.** A system that can observe its environment and choose actions based on a goal. An email assistant might check a calendar or send mail.

**Everyday analogy.** A staff member sees that a meeting room is occupied and goes to check another one.

**Where you might hear it.** “After the first room search failed, who decided to look at next week instead?”

[Pronunciation and full entry](../../appendix/glossary.md#term-agent) · [The sending experiment in Chapter 2](01-02-history.md)

<a id="lookup-workflow"></a>
### Workflow

**In a sentence.** An arrangement of connected steps that specifies how results determine what happens next.

**Everyday analogy.** First take the application, then check the date, then have the person on duty confirm it.

**Where you might hear it.** “If the room can't be found, can the process hand the request to a person?”

[Pronunciation and full entry](../../appendix/glossary.md#term-workflow) · [Predefined steps and agents](https://www.anthropic.com/engineering/building-effective-agents)

<a id="lookup-evaluation-set"></a>
### Evaluation set

**In a sentence.** A collection of questions or cases used to measure particular capabilities or qualities. State its purpose and how it will be scored.

**Everyday analogy.** Build a test packet with four types of messages: borrowing, refunds, closures, and questions the materials can't answer.

**Where you might hear it.** “How many questions in this set ought to get the answer ‘insufficient information’?”

[Pronunciation and full entry](../../appendix/glossary.md#term-evaluation-set) · [Choosing evaluation cases and scoring criteria](https://developers.openai.com/api/docs/guides/evaluation-best-practices)

<a id="industry"></a>
## Industry terms · Reading a specification sheet

<a id="lookup-llm"></a>
### Large language model (LLM)

**In a sentence.** A large [model](../../appendix/glossary.md#term-model) built on learning patterns of language. Common uses include generating or understanding text.

**Everyday analogy.** Like a letter writer familiar with many styles, it still needs the library's own text to verify private rules.

**Where you might hear it.** “Besides choosing a [model](../../appendix/glossary.md#term-model), what material must we supply so it can answer according to our library's rules?”

[Pronunciation and full entry](../../appendix/glossary.md#term-llm) · [Google's Machine Learning Glossary](https://developers.google.com/machine-learning/glossary)

<a id="lookup-parameter-count"></a>
### Parameter count

**In a sentence.** How many [parameters](../../appendix/glossary.md#term-parameter) a [model](../../appendix/glossary.md#term-model) contains. When comparing architectures, ask whether the count is the total or the number used each time.

**Everyday analogy.** Counting adjustable knobs in a sorting center won't tell you how many it uses on one letter.

**Where you might hear it.** “The specification says 7B. That means about seven billion adjustable numbers here, right?”

[Pronunciation and full entry](../../appendix/glossary.md#term-parameter-count) · [Google's Machine Learning Glossary](https://developers.google.com/machine-learning/glossary)

<a id="lookup-open-weights"></a>
### Open weights

**In a sentence.** The publisher makes a [model](../../appendix/glossary.md#term-model)'s learned numerical values available. Its license governs use, modification, and distribution.

**Everyday analogy.** You can get the complete sorting settings, but the authorization terms determine whether you can use them to run another mailroom.

**Where you might hear it.** “The files are downloadable. Does the license allow us to use them for a paid service?”

[Pronunciation and full entry](../../appendix/glossary.md#term-open-weights) · [Model cards and licenses](https://huggingface.co/docs/hub/model-cards)

<a id="lookup-multimodal"></a>
### Multimodal

**In a sentence.** Involving multiple forms of information, such as processing both text and images. The types of inputs and outputs depend on the system.

**Everyday analogy.** A staff member reads an email and also looks at the attached floor plan.

**Where you might hear it.** “It can look at photos. Can it also generate them, or can it only reply in text?”

[Pronunciation and full entry](../../appendix/glossary.md#term-multimodal) · [Google's Machine Learning Glossary](https://developers.google.com/machine-learning/glossary)

<a id="lookup-moe"></a>
### Mixture of experts (MoE)

**In a sentence.** Part of the computation is divided among subnetworks. A selection mechanism assigns one or more subnetworks to an input.

**Everyday analogy.** A sorting desk routes different messages to different windows. The windows needn't correspond to specialties a person can name.

**Where you might hear it.** “The total looks large. Which parts are actually used for each piece of text?”

[Pronunciation and full entry](../../appendix/glossary.md#term-moe) · [An illustrated guide to mixture of experts](https://huggingface.co/blog/moe)

<a id="lookup-quantization"></a>
### Quantization

**In a sentence.** Using fewer discrete values to represent numbers that were originally more precise. This can reduce storage. Quality and speed need testing.

**Everyday analogy.** Replace fine scale markings with coarser ones. Your notes get shorter, but small differences may disappear.

**Where you might hear it.** “Now the file is smaller, does it still get the tricky questions about amounts of money right?”

[Pronunciation and full entry](../../appendix/glossary.md#term-quantization) · [Guide to quantization](https://huggingface.co/docs/transformers/quantization/overview)

<a id="lookup-gpu"></a>
### Graphics processing unit (GPU)

**In a sentence.** A processor designed to execute many computations in parallel, often used to train and run [models](../../appendix/glossary.md#term-model).

**Everyday analogy.** Think of rows of sorting desks working simultaneously. They're easier to keep busy when similar work can be split up.

**Where you might hear it.** “Are we really waiting on computation, or waiting for the manual to be read from disk?”

[Pronunciation and full entry](../../appendix/glossary.md#term-gpu) · [Introduction to parallel computing](https://developer.nvidia.com/blog/even-easier-introduction-cuda/)

<a id="lookup-latency"></a>
### Latency

**In a sentence.** The waiting time for one request between a defined start and end. Time to first text and time to a complete reply are different measures.

**Everyday analogy.** At a service counter, measure both how long it takes to be called and how long it takes until everything is done.

**Where you might hear it.** “When you say ‘one second faster,’ did the first word appear earlier or did the whole letter finish earlier?”

[Pronunciation and full entry](../../appendix/glossary.md#term-latency) · [Google's Machine Learning Glossary](https://developers.google.com/machine-learning/glossary)

<a id="lookup-throughput"></a>
### Throughput

**In a sentence.** Work completed per unit time. Specify the unit, such as requests, [tokens](../../appendix/glossary.md#term-token) processed, or something else.

**Everyday analogy.** The number of cases a counter handles in an hour doesn't directly tell you how long any one visitor waited.

**Where you might hear it.** “When serving many people at once, how many replies can we finish per minute?”

[Pronunciation and full entry](../../appendix/glossary.md#term-throughput) · [NVIDIA example: computing throughput in completed requests per second](https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/perf_analyzer/docs/measurements_metrics.html#how-throughput-is-calculated)

<a id="lookup-benchmark"></a>
### Benchmark

**In a sentence.** A relatively fixed set of tasks and measures used as a reference for comparing methods.

**Everyday analogy.** It's like a qualification exam everyone takes. A high score still calls for a test on the library's own incoming mail.

**Where you might hear it.** “Do the leaderboard questions include the kinds of requests our library should decline?”

[Pronunciation and full entry](../../appendix/glossary.md#term-benchmark) · [Dimensions of evaluation](https://crfm.stanford.edu/helm/)

<a id="lookup-deployment"></a>
### Deployment

**In a sentence.** Putting software and a [model](../../appendix/glossary.md#term-model) into a real operating environment and configuring dependencies and access so people or programs can use them.

**Everyday analogy.** Move the sorting station into the mailroom and connect the conveyor belt so real mail can reach it.

**Where you might hear it.** “It runs on a laptop. Can it reliably receive requests in the system we use on duty?”

[Pronunciation and full entry](../../appendix/glossary.md#term-deployment) · [Google's Machine Learning Glossary](https://developers.google.com/machine-learning/glossary)

<a id="lookup-alignment"></a>
### Alignment

**In a sentence.** Bringing system behavior closer to intended goals, values, or constraints. Be clear whose goals they are and how you'll evaluate them.

**Everyday analogy.** You teach staff to give helpful answers and protect member records, with principles for handling conflicts.

**Where you might hear it.** “If it leaks borrowing records in the pursuit of answering more messages, what behavior have we mistakenly rewarded?”

[Pronunciation and full entry](../../appendix/glossary.md#term-alignment) · [Learning from human feedback](https://arxiv.org/abs/2203.02155)

## Put three terms into everyday language

Try explaining this to someone on duty. “Use [retrieval-augmented generation](../../appendix/glossary.md#term-rag) to answer refund questions. On the [evaluation set](../../appendix/glossary.md#term-evaluation-set), check both the evidence for each answer and the [latency](../../appendix/glossary.md#term-latency).”

<details><summary>One way to say it</summary>

First find the library's refund rules, then give the relevant clauses to the assistant so it can write the reply. Take questions prepared in advance and check each reply. Did it cite the right clause? How long did you wait? If something went wrong, check the clause it found first and then the answer it wrote.
</details>

[← Chapter 2](01-02-history.md) · [Next: Making Sense of a Product Pitch →](01-04-product-claims.md) · [Look up a term in English or Chinese](../../appendix/glossary.md) · [Contents](../../README.md)
