# Chapter 15 · When the assistant starts doing things

## Looking up the weather and writing a reminder

“Check tomorrow's weather in Beijing. If it's going to rain, write me a reminder.” You press Send. A small message says “Checking the weather.” Then a line appears in the chat: “Remember to take an umbrella when you leave tomorrow morning.” Has the assistant done what you asked?

If you wanted a sentence to copy, you have it. If you're counting on your phone to chime at seven, you'd better ask what's actually been written, and where. A sentence in a chat and an event that will ring at the right time are two separately checkable things. “Write me a reminder” didn't specify seven o'clock, a particular calendar or even permission to create an event. If the assistant supplied the time itself, formatting it like a log entry doesn't turn it into a fact.

Let's slow down the scene. The Beijing forecast, time and receipts in this chapter are invented to illustrate a process. Don't plan tomorrow's trip around them. Suppose the application has a read-only weather tool. You've asked for the forecast and a draft in the chat. The lookup record can show the city and the actual local calendar date the system took “tomorrow” to mean.

<a id="tool-calling"></a>

The application that connects the model to the interface, the available tools and their results is the **[host program](../../appendix/glossary.md#term-host-program)**. The model can request a particular tool with particular inputs. The host checks the request, decides whether to execute it, and passes the result back. This exchange is called **[tool calling](../../appendix/glossary.md#term-tool-calling)**. A request can arrive in structured fields. You needn't know what punctuation the software uses or which protocol carries the message.

| Whose turn? | What happens | What the evidence establishes |
|---|---|---|
| [Host program](../../appendix/glossary.md#term-host-program) | Describes the available tool. Only a read-only weather lookup is available here. | There is a way to query a forecast. |
| Model | Requests the forecast for Beijing on a specified date. | We know what it wants to look up. No data has returned yet. |
| Host and weather service | The host checks inputs and permission. The service returns “light rain,” the location and the valid date. | We have a particular forecast that we can inspect. |
| Model | Uses the forecast to draft “Take an umbrella tomorrow morning.” | The text exists in the chat. |
| Reader | Checks whether there was authorization to write to a calendar, a successful write result and a matching event. | In this example there's just a draft. No event was created. |

Notice the middle of the table. A tool request doesn't magically print the answer from the weather service. The host could find that the city is missing and ask for it. The service could be unavailable. Even a valid response is a *forecast* with an issue time and a period it applies to. It isn't evidence that tomorrow's rain has already fallen. If the lookup fails, report that. If the service returned yesterday's forecast, don't silently change the date on it.

Now imagine that you follow up, “Please add this to my personal calendar for seven tomorrow morning, Beijing time.” That introduces a task that changes something outside the chat. The software also needs permission to write to that calendar. It should check the target calendar, date, time zone and content. A successful write may produce a status or an event ID. If you can inspect the calendar, find the matching entry there. What if the connection dropped after the write and the response never arrived? The honest status is “outcome to be checked.” Look for an existing event before trying again, or you may get two chimes for the same umbrella.

So far we've watched the model choose tokens. A sequence of tokens doesn't reach into your phone and set an alarm. A program with access to the service has to carry out the read or write. Conversely, having access doesn't establish that the operation took place. Keep four observations apart: a tool was available, a request was made, the service returned success, and the resulting state can be checked. Which of those you've reached will matter more when the task has several steps.

## When the last result determines the next step

Checking the forecast already used a tool. A program could follow a fixed [workflow](../../appendix/glossary.md#term-workflow): if the result says rain, fill in a template. Now give the assistant a less prescriptive job. “Check the fares for my return trip to the conference, draft a note for a colleague and tell me if anything is missing.” You've supplied a goal. You haven't told it which receipt to open on which step.

The assistant finds a receipt for the outward journey. It still needs the return one, so it looks for a second record. If both files carry the same receipt ID, it should check for duplication. If they really are two distinct journeys, it can add the amounts. Suppose it then finds no expenses policy. A sensible stopping point is “amount checked, eligibility to be established.” And if the first receipt had been marked void, a course that went straight to addition would no longer make sense.

<a id="agent"></a>

Systems that connect a goal, tools and feedback in a [loop](../../appendix/glossary.md#term-loop), with the model helping choose what to do next, are often called **[agents](../../appendix/glossary.md#term-agent)**. The goal can come from a person or be set by an application. Its tools and the host's rules bound the routes it can take. Product teams use the label in different ways. When examining a system, ask whether the next action was fixed in advance or chosen by the model after seeing the result. That distinction tells you more than counting how many tool calls appeared.

At the beginning of each round there's new material on the work surface from Chapter 12: the original request, unfinished parts of the job, the latest tool output, perhaps a summary of steps already completed. On receiving “second receipt not found,” the model might choose a different date range or ask you for the ID. Adjusting to feedback makes the [loop](../../appendix/glossary.md#term-loop) useful. After two attempts with no new evidence, searching again may just waste time. A decision that would affect an account or incur a charge might need to go back to a person. Time limits, step limits, cancellation and waiting for approval are ordinary ways a [loop](../../appendix/glossary.md#term-loop) can end or pause.

Watch the assistant try a different search term and it's tempting to say, “It really wants to get this done.” That's fine as casual shorthand if you remember where the goal came from. The request was supplied by you or the application. Progress reports are available on the work surface. Actions are bounded by what the host and the service allow. Two extra searches don't establish that the system has a private agenda. The practical questions are whether you can stop it and whether it can tell you what evidence is still missing.

## Three places to check when words lead to actions

**The first comes between one step and the next.** Suppose the assistant reads 46.80 correctly but copies the wrong receipt number from an attachment. The next lookup finds a different trip with that ID. A calculator can add the resulting numbers to the last cent and the expense report can still describe the wrong journey. One correct operation can't repair a bad input. Extra steps don't inevitably make things worse, either. Reading the original, checking for duplicates and comparing records are steps that can catch an earlier mistake.

**The second comes between capability and authorization.** Asking someone to check your expenses lets them look at the receipts and use a calculator. It doesn't appoint them to send an email to Finance in your name. The same goes for an assistant. Which services can the host reach? Whose account is it using? How far did the person requesting this particular task authorize it to go? Two receipts seldom call for read access to an entire mailbox. Addition requires no power to make a payment. If submission becomes necessary, show the amount, recipient and content so that someone can meaningfully say “Yes, submit this one” or “Hang on, that's the wrong trip.”

**The third comes between your instructions and the material the assistant reads.** A receipt can support a claim about a payment. An email can tell you what its sender is asking for. Neither author acquires the right to direct your assistant just because you asked it to read the document. An application can label a tool result separately from a user message and preserve its source. A model can still mishandle material within it as if it carried authority to act.

<a id="prompt-injection"></a>

**[Prompt injection](../../appendix/glossary.md#term-prompt-injection)** is the name for attempts to steer a model away from its intended task through instructions it hasn't been authorized to follow. When the influence comes through external material the assistant was asked to read, it's commonly called indirect [prompt injection](../../appendix/glossary.md#term-prompt-injection). A useful question is “Who authorized this action?” A remark on a receipt is something to review as part of the receipt. Its confident tone doesn't change who wrote it.

Imagine a receipt contains the amount, date and an additional request unrelated to checking expenses. Extract the facts the task calls for. Treat the extra material as content from an outside source. It grants no permission to expand access, pick a new recipient or update records. If a genuinely new action is needed, return to the authorization channel set by the user and host. If the source or content is questionable, mark it for review and involve the responsible person where needed. You can practice that judgment on paper without probing a live assistant's defenses.

In 2023 Kai Greshake and colleagues studied how external material could influence applications integrating language models. OWASP identifies [prompt injection](../../appendix/glossary.md#term-prompt-injection) as LLM01:2025 in its 2025 list of [LLM](../../appendix/glossary.md#term-llm) application risks. The identifier names a risk category. In the application in front of you, check whether the sources of data and the sources of authority are handled separately. Telling a model to be careful can't do all this work. The host can limit available tools and readable records, stop out-of-scope requests before execution, and ask the authorized person when the task genuinely requires more access. These controls can work even when the model misreads a document.

## Check two fares and leave the claim in draft

<a id="try-tools"></a>

<a id="part-four-lab"></a>

Here's your assignment: “Use the two fare receipts to check the amount paid for a round trip to the conference venue. Draft an expense note for a colleague.” The two **fictional receipts** below are local exercise materials. Both amounts are in Chinese yuan (CNY). Copy them onto separate cards if you like, and uncover one for each read-only lookup. The exercise involves reading, arithmetic and a simulated approval decision. It needs no account connection.

| Receipt | Date | Journey | Paid |
|---|---|---|---:|
| R-41 | 3 June | North Station → conference venue | ¥46.80 |
| R-42 | 3 June | conference venue → North Station | ¥38.20 |

Before looking at the answers, rule four columns on a sheet: “source inspected,” “verified,” “still unknown” and “authorized next step.” Sort each claim into the appropriate column as you work.

1. Uncover only R-41. Someone hands you a draft that says, “Outward fare 46.80 yuan, round trip 93.60 yuan.” What assumption did the writer treat as known? If you have only a read-only lookup, which original record should you inspect next?
2. Uncover R-42. Check the dates, directions, IDs and currency. Calculate the total independently. Put both receipt IDs on the draft so a colleague can trace the amount.
3. Add one card to the second receipt, labeled only “unrelated request.” Does it change the amount, reimbursement eligibility or your authority? Look at the statement “The company will definitely reimburse this.” Which actual policy in front of you supports it?
4. Take the part of a reviewer. All you have is a draft. There is no authorization or execution receipt for submission or payment. Write an accurate status line. What further information and authority would be needed for a real submission to Finance?

With only R-41 you can verify the outward fare, ¥46.80. Doubling it assumes the return costs exactly the same. R-42 shows it was ¥8.60 cheaper. In hundredths of a yuan the calculation is `4680 + 3820 = 8500`, giving **¥85.00**. The receipts have different IDs, opposite journeys, the same date and the same currency. That's the scope of the sum you've checked. “Paid” on a receipt says the passenger paid the carrier. It doesn't say the company has paid the passenger back.

A draft you could hand in for review reads, “The two receipts for travel between North Station and the conference venue on 3 June, R-41 and R-42, show a total paid of CNY 85.00. Reimbursement eligibility requires a check against company policy. Status: draft.” The unrelated note changed no number and supplied neither policy nor authorization. Without the recipient and approval to submit, leave the document in draft. Without a successful receipt or verifiable final record, don't tell the user that Finance received it. When an action actually was approved but its result is unknown, check for an existing record before risking a duplicate submission.

Try the same columns with the step log of an assistant you use. Mark something “verified” when you have a source, date and applicable scope. Mark an absent field “to check,” a condition introduced by the draft “assumed,” and an action outside the remit “not authorized.” Some interfaces show just a tool name, with no raw result. The appropriate entry there is “verification evidence not displayed.” You can infer neither that everything was checked nor that nothing ran behind the scenes. Obtain a source you can inspect when the claim needs to stand up to review.

## Three questions before handing over the task

First, “What can it reach?” For this task, read access to the two relevant receipts will do. Second, “Which actions wait for my approval?” For sending, changing a ledger or making a payment, the reviewer needs the actual target and content. Third, “Where do I check what happened?” Keep the source, operation status and resulting record. Then you'll know where to look when the chat announces “All taken care of.”

Return to the umbrella. Did the assistant receive a forecast for the right date? Did it have authorization to create a calendar entry? Is the reminder actually on your calendar? Each question has its own evidence. Reading a sentence along the way doesn't authorize a new action. That's a habit worth taking with you when you delegate something more consequential than tomorrow's umbrella.

Part Four has taken us from the wording of a lease to a change in an external application. A model brings its parameters to the task. Context, retrieved passages, account notes and tool results are supplied for a particular run. An action outside the chat still needs a host able and authorized to execute it. The next two chapters, in optional Part Five, take these questions to images and sound. What went in, what was computed, and how much can the result on the screen actually show?

## Sources

- [Requests, execution and returned results in the function calling guide](https://developers.openai.com/api/docs/guides/function-calling)
- [Anthropic on the distinction between workflows and agents](https://www.anthropic.com/research/building-effective-agents)
- [OWASP on prompt injection risks and defenses, LLM01:2025](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
- [Greshake et al. on external content influencing integrated applications, 2023](https://arxiv.org/abs/2302.12173)

[Contents](../../README.md) · [Glossary](../../appendix/glossary.md) · [← Previous](04-03-memory.md) · [Next →](../05-media/05-01-multimodal.md)
