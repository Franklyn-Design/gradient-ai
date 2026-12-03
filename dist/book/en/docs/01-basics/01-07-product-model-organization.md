# Chapter 7 · Am I Using ChatGPT or OpenAI?

[Contents](../../README.md) · [Previous: Using an AI Assistant for the First Time](01-06-first-assistant.md)

**About 8 minutes. You can do this with pen and paper.** By the end you can record the source of a chat, judge what a historical announcement can establish, and identify the license conditions you need to check separately on a download page.

## Which name belongs at the bottom of the handover sheet?

Lin finishes preparing the book club handover sheet and adds, “Made with OpenAI.” When Qiao takes over the following week, he's stuck. Which page should he open to repeat the task? If he wants to investigate the missing row, how can he tell what Lin used last time?

Turn over a library checkout slip and draw three boxes. In the first, write who provides the service. In the second, write which tool you opened. In the third, identify the system that helped generate the answer. One name usually fills only one box.

Think about listening to an audiobook on your phone. You can separately verify who runs the platform, which player you opened, and who read a particular chapter aloud. The same book can change narrators and the player icon will still look familiar. The analogy only helps with attribution. A narrator reads existing text aloud. A chat assistant generates a reply based on the text you give it.

## Three boxes, three pieces of evidence

Give the boxes their formal names. The **organization** is the party that publishes or operates the service, such as a company or institution. The **product** is what you actually use, such as a chat service where you can enter text and look through past conversations. A **[model](../../appendix/glossary.md#term-model)** is a system that has learned to compute outputs from inputs. A chat product calls it and can provide other features such as attachments and history.

The table was checked in **December 2026**. Each row describes a historical moment identified in the cited source. Read the date along with the claim to see how far the evidence goes.

| Source date | Publisher | Product people used | Relationship the source supports |
|---|---|---|---|
| November 30, 2022 | OpenAI | ChatGPT | The system behind the chat service at the time was also called ChatGPT. It came from further [training](../../appendix/glossary.md#term-training) of a [model](../../appendix/glossary.md#term-model) in the GPT-3.5 series. [Launch announcement](https://openai.com/index/chatgpt/) |
| May 13, 2024 | OpenAI | ChatGPT | GPT-4o's text and image capabilities began rolling out in ChatGPT that day. [Announcement](https://openai.com/index/hello-gpt-4o/) |
| April 18, 2024 | Meta | [Meta AI](https://about.fb.com/news/2024/04/meta-ai-assistant-built-with-llama-3/) chat assistant | Meta explicitly said in this announcement that its assistant used Llama 3. It didn't identify the exact version used in any particular conversation. [Announcement](https://about.fb.com/news/2024/04/meta-ai-assistant-built-with-llama-3/) |

Read the first and second rows together. The product kept its name, but the technical description changed between the two dates. In the third row the product name contains the company's name. The two letters that follow it don't identify the generation of system either. You need the wording of the announcement to establish those relationships.

```mermaid
flowchart LR
    A["OpenAI · Publisher"] -->|Provides| B["ChatGPT · Chat product"]
    B -->|Capabilities began rolling out in May 2024| C["GPT-4o · Model"]
    B -->|A saved chat page supports| D["Lin used this product"]
    D --> E["Which version did a particular chat use? Check the record for that exchange"]
```

## Fill in Lin's form. Where should you stop?

Lin finds a screenshot from the day. Suppose it shows only the ChatGPT name, the shift note that was entered, and the resulting handover table. No version is visible. Lin remembers doing it on May 14, 2024, using the official service. Lay out the screenshot, Lin's recollection of the date and site, and OpenAI's two announcements from the table. Try filling in the three boxes and note beside each one which source you used.

<details><summary>Which source supports each box?</summary>

Enter ChatGPT as the product. Taken together, the official announcement and the screenshot support OpenAI as the provider. In the third box write “Specific [model](../../appendix/glossary.md#term-model) for this exchange still to be verified.” The announcement establishes that the GPT-4o rollout had begun. It can't establish that this account used it on this turn. If you find a version label attached to this reply or the corresponding service record, copy the identifier and note the source. Record separately that Lin recalled the screenshot date and which details you could actually see in it.
</details>

Qiao wants to investigate a missing row. With only “used OpenAI last time,” he'd even have to ask again which product to open. A usable handover note might say, “Lin recalls preparing the sheet in ChatGPT on May 14. Original note and reply attached. Version for this exchange unknown.” Qiao can already repeat the task with the same note and see whether a row goes missing again. If there's a difference, the [prompt](../../appendix/glossary.md#term-prompt), attachments, or the product's processing could all affect the result. The version provides just one line of inquiry.

## If you can open a chat window, can you take what's inside?

Qiao asks, “Since I can use the webpage, can I move it onto the library's own computer?” Go back to your three boxes and say what you want to move. To take your chat history with you, check the product's export function. To run a [model](../../appendix/glossary.md#term-model) on a different machine, you need software to run it, suitable hardware, and the learned numerical values. **[Weights](../../appendix/glossary.md#term-weight)** are one kind of learned value and an example of [parameters](../../appendix/glossary.md#term-parameter). Getting access to them is the step described by “[open weights](../../appendix/glossary.md#term-open-weights).” If a version is offered only as a remote service without a [weight](../../appendix/glossary.md#term-weight) download, you can use the service, but its web address alone won't let you move that version elsewhere.

Consider Meta Llama 3, released in April 2024. Its code repository explained how to apply to download the [weights](../../appendix/glossary.md#term-weight), including the step for accepting the license. The community license listed additional commercial terms separately. Seeing a download entry lets you record that “there is a way to obtain the [weights](../../appendix/glossary.md#term-weight).” To modify or distribute a version, read its terms. The [Meta AI](https://about.fb.com/news/2024/04/meta-ai-assistant-built-with-llama-3/) chat assistant, Llama 3 download materials, and community license address three separate questions. [Repository instructions from April 18, 2024](https://github.com/meta-llama/llama3/blob/7f91eaa1037954c4600d4a80126933408103aba6/README.md) · [Community license for this version](https://github.com/meta-llama/llama3/blob/7f91eaa1037954c4600d4a80126933408103aba6/LICENSE)

<a id="open-source-ai"></a>
People sometimes call all these situations “open source.” When using the term **[Open Source AI](../../appendix/glossary.md#term-open-source-ai)**, state the basis for that judgment. Under version 1.0 of the Open Source Initiative's (OSI) definition, people should be free to use, study, modify, and share the system. They also need access to a form suitable for making modifications, including sufficiently detailed information about the [training](../../appendix/glossary.md#term-training) data, the relevant code, and the [parameters](../../appendix/glossary.md#term-parameter). The definition has specific requirements for data information. Summarizing them as “every piece of original data must be publicly downloadable” would be inaccurate. Access to the [weights](../../appendix/glossary.md#term-weight) alone doesn't settle all the criteria. [OSI's original definition](https://opensource.org/ai/open-source-ai-definition)

## Try it yourself · Correct a message for the group

> “We all use Meta. People in the group can open [Meta AI](https://about.fb.com/news/2024/04/meta-ai-assistant-built-with-llama-3/), so this answer must come from a particular size of Llama 3. We can install that same thing on the library computer and pass it on to other libraries too.”

With a pen, circle the evidence for each of the message's four claims. You have only the Meta announcement in the table, the Llama 3 repository instructions, and the corresponding license. Where is that enough? Where would you need another record?

<details><summary>A correction you could post to the group</summary>

“Please record that the product was [Meta AI](https://about.fb.com/news/2024/04/meta-ai-assistant-built-with-llama-3/). The April 2024 announcement says it used Llama 3 at the time. It doesn't identify the size used for this conversation. You can apply to get the relevant Llama 3 files by following the instructions. To run them on your own machine, check the resources and software you need. To see whether you can distribute them as planned, check that version's license. Even successfully running the [model](../../appendix/glossary.md#term-model) at the library wouldn't replicate every feature of the [Meta AI](https://about.fb.com/news/2024/04/meta-ai-assistant-built-with-llama-3/) chat service.”

Read that again and you can point to evidence for who published it, what they released, and what one actual use established.
</details>

## Common misconceptions

**“The answer gave its own name, so I can enter that name in the version box.”** A reply can contain a guess. Treat the name as a lead to verify and see what label the service itself left on this request.

**“If a [model](../../appendix/glossary.md#term-model) answers accurately, every product using it will be equally accurate.”** If only one product received the shift note as an attachment, the two products may give the [model](../../appendix/glossary.md#term-model) different material. Compare the inputs, permitted functions, and requested output before explaining the difference in answers.

## Going further · How much should you record to explain a difference?

To help another person repeat the task, first save the details you know that matter most to the result: the exact note you entered, your question, the returned handover sheet, product name, date, and any visible version label. If you used an attachment, identify it. This lets you move from “it felt worse this time” to “with the same three-line note, the second row lost the owner's name this time.”

**Expert perspective.** Even if both pages show the same name, decide which level you're comparing. If the question is “Can the next person use this sheet?”, check the table delivered by the whole product. If the question is “What happens when we switch [models](../../appendix/glossary.md#term-model)?”, keep the inputs, attachment contents, available tools, and other settings as constant as possible, changing only the selected [model](../../appendix/glossary.md#term-model). If the service doesn't publish a precise version or other steps can't be fixed, describe a difference between two product experiences and list the causes you can't rule out. That leaves later investigators room to test other explanations.

## Recap and self-check

Lin's note began as “Made with OpenAI.” Now Lin can leave the next shift a product, publisher, original material, date, and an explained “unknown” in the version box. Even that blank is useful. It tells the next person exactly which conclusion still needs evidence.

<details><summary>① A colleague asks you to “open GPT-4o.” What would you ask first?</summary>

Ask which product or service they want to open and what they want to do. GPT-4o is a [model](../../appendix/glossary.md#term-model) name. It doesn't uniquely identify the page they mean.
</details>

**② Both screenshots say ChatGPT. Can you tell from that alone whether the replies used the same [model](../../appendix/glossary.md#term-model) version?**

<details><summary>Show the answer to question ②</summary>

You can identify the product. Check the dates of use, labels visible for the two exchanges, or service records. If you can't verify the version, leave it unknown.
</details>

<details><summary>③ You want the system that generated the reply to run on a library computer. Is “free trial” in an announcement enough?</summary>

Check whether the necessary files and software are available, whether the hardware can run them, and whether the license covers the intended use. A free trial addresses only part of how you can access the service.
</details>

**Chapter terms** · [Model](../../appendix/glossary.md#term-model) · [Open weights](../../appendix/glossary.md#term-open-weights) · [Open Source AI](../../appendix/glossary.md#term-open-source-ai)

[← Chapter 6: Using an AI Assistant for the First Time](01-06-first-assistant.md) · [Look up a term](../../appendix/glossary.md) · [Contents](../../README.md) · [Turn to the introduction to Part II →](../00-guide/part-2.md)
