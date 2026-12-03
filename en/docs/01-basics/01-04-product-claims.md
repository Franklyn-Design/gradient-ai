# Chapter 4 · Making Sense of a Product Pitch

[Contents](../../README.md) · [Previous: A Quick Reference to 60 Essential Terms](01-03-sixty-terms.md)

The book club wants an assistant that can read library rules and reply to email. At a meeting, someone points to “72B” in the product name and says, “It can read over seventy billion characters. Our manual will easily fit.” You see the number too. Before counting characters in the manual, ask one question. Over seventy billion **what**?

In this chapter we'll read a few real product documents, then unpack a claim you might hear at a project meeting. Start with the question you most want to ask. [How much text can it read?](#capacity) · [How much computation does it use at once?](#experts) · [Can it take action for me?](#actions) · [How much better are the results?](#evidence) Sources checked in December 2026.

<a id="capacity"></a>
## What do “72.7B” and “128K” each count?

Developers usually provide a document about a [model](../../appendix/glossary.md#term-model) called a **[model card](../../appendix/glossary.md#term-model-card)**. Think of a camera specification sheet. Some lines describe the camera itself, others describe what it can capture. Here are two lines from the [model card](../../appendix/glossary.md#term-model-card) for Qwen2.5-72B-Instruct.

> Number of Parameters: 72.7B  
> Context Length: Full 131,072 tokens and generation 8192 tokens

| Original wording | In everyday language | Where to look closer |
|---|---|---|
| 72.7B | B stands for billion. There are about 72.7 billion adjustable numerical values. | [Parameter count](../../appendix/glossary.md#term-parameter-count) |
| 131,072 tokens | The context capacity of this [model](../../appendix/glossary.md#term-model), measured in the pieces it divides text into. A Chinese character, a page, and a piece are three different units. Counting 1,024 per K, 131,072 is 128K. | [Context window](../../appendix/glossary.md#term-context-window), [token](../../appendix/glossary.md#term-token) |
| generation 8192 tokens | A single answer can contain up to 8192 [tokens](../../appendix/glossary.md#term-token). The actual length also depends on the service limits and the space remaining after reading the input. | [Context window](../../appendix/glossary.md#term-context-window) |

Read a little further and you'll find something more useful than a big number. “The current `config.json` is set for context length up to 32,768 tokens.” The authors' default configuration sets the context length to 32,768. The card has separate instructions for enabling longer context. If you're buying a service, ask **which configuration it actually enables**. [The Qwen team's model card, pinned to a specific revision](https://huggingface.co/Qwen/Qwen2.5-72B-Instruct/blob/495f39366efef23836d0cfae4fbe635880d2be31/README.md)

**The whole passage in everyday language.** This computational method has about 72.7 billion adjustable numbers. There are separate limits on the material you can spread out on the desk and the reply you can write. To check whether the rules fit, use the actual [tokenizer](../../appendix/glossary.md#term-tokenizer) to count the rules, the question, the conversation so far, and any instructions the program adds. Leave room for the answer. Even if everything fits, test whether it can find a particular refund exception buried in the middle by asking about that exception.

<a id="experts"></a>
## Does “multiple experts” mean someone checks my draft?

Look at another source. The Mixtral 8x7B paper's abstract says that, for each piece of text, each relevant layer chooses two “experts” and combines their outputs. The authors report that a piece can use about 13B active [parameters](../../appendix/glossary.md#term-parameter) out of about 47B total [parameters](../../appendix/glossary.md#term-parameter). [Original Mixtral paper, abstract](https://arxiv.org/abs/2401.04088)

| Original wording | In everyday language | Where to look closer |
|---|---|---|
| two experts | At the relevant layers in this design, the system chooses two of several computational branches. An “expert” here is part of the computation. | [Mixture of experts](../../appendix/glossary.md#term-moe) |
| 47B parameters | The overall size reported by the authors, about 47 billion [parameters](../../appendix/glossary.md#term-parameter). It's tempting to multiply the numbers in “8x7B,” but branches share some computation. Look up the total in the original source. | [Parameter count](../../appendix/glossary.md#term-parameter-count) |
| 13B active parameters | About 13 billion are actually used to process one piece of text. The next piece may take a different set of branches. | [Parameter](../../appendix/glossary.md#term-parameter) |

**The whole passage in everyday language.** Picture a library with several service counters. Borrowing a book doesn't require visiting every one. The analogy helps distinguish all the counters the library has from the ones used on a single visit. The actual computational branches may have no recognizable specialty. Fewer active [parameters](../../appendix/glossary.md#term-parameter) don't translate directly into a certain number of seconds saved per email. To see how long club staff would wait, time the systems on the same hardware with the same message lengths and number of simultaneous users.

If the person recommending it adds, “It's downloadable, so we're free to modify it and sell it,” check two things. Which files does the download page offer? What does that version's license permit, and which notices must you retain? **[Open weights](../../appendix/glossary.md#term-open-weights)** means you can obtain the learned values. Read the license separately and check these details for the particular product you've chosen. [Hugging Face on model cards and licenses](https://huggingface.co/docs/hub/model-cards)

<a id="actions"></a>
## It “supports function calling.” Does the email go out as soon as I agree?

You ask an assistant to send a renewal reminder to a member. A request appears on screen with a recipient and body filled in. Two records are easy to confuse here. One says what the assistant wants to do. The other comes from the mail service and says what it received.

| Stage in a custom function call | In everyday language | Evidence to check |
|---|---|---|
| [function calling](../../appendix/glossary.md#term-tool-calling) | With [function calling](../../appendix/glossary.md#term-tool-calling), the [model](../../appendix/glossary.md#term-model) puts the function it wants to use and the required inputs into a request for your program. Think of filling in an application form. | Does it ask to send an email or write a draft? Are the recipient and body correct? |
| application executes the function (the gist of this step) | The application uses permissions and rules to decide whether to execute. To send mail, the application has to contact the email service. | Does the program have permission to send? Did the user approve this version? |
| tool result (the result returned by the tool) | The service may accept the request or reject it because an address is invalid or the service is temporarily unavailable. | Check the result for this specific call. Acceptance for sending still doesn't establish that the recipient has read it. |

**The whole passage in everyday language.** This feature lets an assistant express what it wants to do as a request a program can handle. If the club has only authorized drafting, the word “supported” on the specification page won't make a draft send itself. [Official custom function calling flow](https://developers.openai.com/api/docs/guides/function-calling)

<a id="evidence"></a>
## “We added RAG and an agent, and hallucinations went down.” What's missing?

Consider this **mock project update**. “We connected [RAG](../../appendix/glossary.md#term-rag) and an [agent](../../appendix/glossary.md#term-agent) to our email assistant and its [hallucination](../../appendix/glossary.md#term-hallucination) rate fell.” It squeezes three different questions into one sentence.

| Phrase | What the book club actually does | What to ask next |
|---|---|---|
| [RAG](../../appendix/glossary.md#term-rag) | Look up library rules, then ask the [model](../../appendix/glossary.md#term-model) to reply using the clauses it found, like an open-book exam. | Which version of the refund clause did it actually find? |
| [Agent](../../appendix/glossary.md#term-agent) | The assistant chooses the next step based on its goal and the previous result. If the clause has expired, for example, it may decide to look for a new one. | Which step can it really choose for itself? How does it stop if [retrieval](../../appendix/glossary.md#term-retrieval) finds nothing? |
| Lower [hallucination](../../appendix/glossary.md#term-hallucination) rate | Count answers containing unsupported or factually incorrect content, then compare using the same criteria. | Who judges an error? Do you count by whole email or sentence? How do you count unanswered messages? |

Suppose both versions answered the same 100 emails. Count a whole reply if it contains at least one unsupported factual claim. The old version had 12 such replies and the new version had 6. You can now say, “On this set of messages, the rate fell from 12% to 6%, a drop of 6 percentage points or one-half in relative terms.” But suppose 30 replies from the new version just said “Can't determine.” How many of those questions could have been answered from the rules? An assistant that answers fewer questions can also post an attractive error rate.

Even if things improved after both features launched together, you can't yet give either one the credit. If a purchase decision depends on it, use the same questions, rules, and scoring criteria to try four options: lookup alone, autonomous steps alone, both, and neither. Laying out sample answers and reasons for missed answers will often reveal differences more quickly than asking for another overall score. [Original retrieval-augmented generation paper](https://arxiv.org/abs/2005.11401) · [Designing evaluation cases and metrics](https://developers.openai.com/api/docs/guides/evaluation-best-practices)

## Your turn to translate the pitch

A colleague says, “This 70B assistant can use tools. Our manual is 90,000 [tokens](../../appendix/glossary.md#term-token), so we can have it reply to members right now.” Write down **one number you can calculate, one setting you need to check, and one record you need to wait for**.

<details><summary>One way to restate the claim</summary>

70B translates to about 70 billion [parameters](../../appendix/glossary.md#term-parameter). To see whether 90,000 [tokens](../../appendix/glossary.md#term-token) fit in one request, check the actual service's context capacity. Include instructions, the question, message history, and the reply to be generated. If the service only enables 32,768, putting in the whole manual at once exceeds the limit. You could retrieve only the relevant clauses, then test whether you found the right ones. To actually send on someone's behalf, you also need authorization and must check the mail service's send result.

</details>

[← Chapter 3: A Quick Reference to 60 Essential Terms](01-03-sixty-terms.md) · [Next: One Notice, Four Ways to Ask “Can It Answer?” →](01-05-capabilities.md) · [Appendix: Look up a term](../../appendix/glossary.md) · [Contents](../../README.md)
