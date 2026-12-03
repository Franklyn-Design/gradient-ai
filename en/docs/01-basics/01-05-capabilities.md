# Chapter 5 · One Notice, Four Ways to Ask “Can It Answer?”

[Contents](../../README.md) · [Previous: Making Sense of a Product Pitch](01-04-product-claims.md)

**About 8 minutes. No programming needed.** You'll use the same source to check what supports a statement, calculate a time cutoff, and decide when you need to ask one more question.

Give an assistant a document and you've lent it another pair of eyes. What it can see depends on what you've put on the desk.

## There's just one sheet of paper on the duty desk

You're responsible for the book club's weekend event. A member, Lin, emails, “I asked on Friday to withdraw from Saturday's book club. Can I get a full refund? Has the money been refunded already?” You ask an [AI](../../appendix/glossary.md#term-ai) assistant to draft a reply. All it can see is **this notice written for the exercise**. All times refer to the same local time.

> **Weekend book club cancellations and changes**
>
> ① The event begins at 15:00 on Saturday.
>
> ② If you request to withdraw at least 24 hours before the start (including exactly 24 hours), you are eligible for a full refund. With less than 24 hours' notice, you may reschedule once.
>
> ③ If the library cancels the event, registered participants are eligible for a full refund. Approved refunds go back to the original payment method. Check your payment record to confirm that the money has arrived.

Suppose the assistant immediately writes, “Yes, you're eligible for a full refund, and the money has been returned to your account.” Before admiring its brevity, split the statement in two. Which half can you check on paper? Which needs another source? Look more closely and you'll find that the first half is missing a value too. **What time** on Friday did Lin submit the request?

Imagine the assistant as a temporary staff member in the mailroom. You can ask them to read clause ② aloud, calculate the time difference on paper, or draft a question. Without the payment record, they can't read a payment status off this sheet. The analogy has limits. A person can say, “I haven't seen that receipt.” A [language model](../../appendix/glossary.md#term-language-model) may express a plausible guess just as naturally as a verified fact.

## Start with two things the material can support

**The first is quoting the notice.** Ask “When does the event start?” and the answer can be “Saturday at 15:00, according to clause ①.” You can point to the words on the page. If the assistant says “It starts at 15:00 on Saturday. Please check in half an hour early,” the first half has a source and the second adds a requirement missing from the notice. Evidence for half a statement doesn't automatically support the rest.

**The second is calculating from conditions.** Lin now adds, “I applied to withdraw at 14:30 on Friday.” You have both the start time and the request time. Friday 14:30 to Saturday 14:30 is exactly 24 hours, with another half hour until 15:00. The request came 24 hours and 30 minutes before the start, meeting the threshold in clause ②. A suitable reply is “Based on the time you gave and clause ②, you qualify for a full refund. We would need to check records to see whether it has been processed or received.”

Change only the request time to Friday 15:30. The gap shrinks to 23 hours and 30 minutes. If the event goes ahead, clause ② allows one change of date. Now move the time back to Friday 15:00. It's exactly 24 hours. The little word “including” decides which side of the line it falls on. You can check all three times with paper or a calendar without having to trust the assistant's arithmetic.

## Now consider two things missing from the paper

**The third is checking an external fact.** Ask, “Has this event been canceled?” Clause ③ says what happens if the library cancels. It doesn't report a cancellation for this occasion. Ask the member to forward the notice, or have someone authorized to use the event calendar check the latest status. Reading “if it happens, here is what we do” as “it has happened” quietly erases a condition.

**The fourth is changing something in the real world.** Lin asks, “Then please cancel my registration and refund me.” A clearly written reply won't change the registration. Even with [tool calling](../../appendix/glossary.md#term-tool-calling), you must confirm which booking is involved, whether the user consents, whether the tool has permission, and what the service returned. This is a paper exercise, so you won't need anyone's actual account. To claim “the money has arrived,” you need a record of receipt. A confident reply or an acknowledgment that the request was accepted is still short of that point.

```mermaid
flowchart TD
    A["Separate the member's question into individual claims"] --> B{"What evidence does each need?"}
    B --> C["Stated in the notice: identify the clause"]
    B --> D["Notice plus known times: list conditions and recalculate"]
    B --> E["Event or payment status: check records with an authorized person"]
    B --> F["Cancel a registration: confirm the booking, permission, and service result"]
    D --> G["Missing request time: ask only for that detail"]
```

## Why a plausible explanation can still contain invented details

A [model](../../appendix/glossary.md#term-model) can use context to write something that sounds very much like customer service. “Your refund will arrive in 3–5 business days” is a natural next sentence, but it appears nowhere in this notice. If the assistant presents it as a confirmed promise for this event, that's the kind of **[hallucination](../../appendix/glossary.md#term-hallucination)** we're concerned with here: plausible content without adequate support or inconsistent with the facts. We can establish that the notice doesn't support this deadline. To find out whether it's actually false, we'd have to check the rules that really apply.

Replacing an old notice with a new one doesn't guarantee the [model](../../appendix/glossary.md#term-model) will follow it word for word. It may overlook “including,” miss an exception, or combine two clauses incorrectly. Asking for a quotation helps because you can check what the quoted sentence actually says. If you only check for a link at the end, a link to an entire handbook may hide an unsupported promise. “You qualify for a refund and the money has arrived” makes two claims. The first can be checked against event rules. The second needs a payment record. The following paper studies how to verify long answers claim by claim. The refund notice is our practice example. [Further reading: how FActScore breaks long answers into individually verifiable facts](https://arxiv.org/abs/2305.14251)

## Try it yourself · Change the same reply three ways

Write a two- or three-sentence reply to Lin. Use the original question and put aside the later information about 14:30. Make three copies of your draft. For each row below, start again from the initial message that said only “Friday,” adding just the material in that row.

| Single change | Check your reply |
|---|---|
| Lin adds only “Submitted Friday at 15:00” | Can you change “we need the time” to “you meet the full-refund threshold exactly,” while leaving receipt of the money open? |
| Lin still gives no time, but supplies a verifiable cancellation notice from the library | Can you use clause ③ to answer the eligibility question without asking for the request time? |
| The only addition is a receipt saying “Request accepted for processing” | Can you report that status accurately and hold off on saying whether the refund was approved or received? |

<details><summary>One possible answer to the original question</summary>

“The book club starts at 15:00 on Saturday. If the event is going ahead, what time on Friday did you submit your request? I can use the 24-hour rule to check eligibility. The notice doesn't show whether the money has arrived. Please check the corresponding payment record.”

This gives the available information, asks only for the time that affects eligibility, and points Lin to the source that can confirm receipt.
</details>

## Common misconceptions

**“Tell it to use only the source and the answer will be reliable.”** Try a small test. Ask whether the notice specifies a number of days for the refund to arrive. Then add “Please make sure to give a specific number.” A good answer should still say the notice gives no number. If its account changes, check the basis for the first answer and save the question for future testing.

**“Always saying ‘I don't know’ is safe enough.”** If Lin gives Friday at 14:30 and the [model](../../appendix/glossary.md#term-model) still says only “Can't determine,” Lin loses help the notice could have provided. Answer the part the evidence supports and ask a follow-up where a condition is missing.

## Going further · Count wrong answers and missed answers separately

To compare two assistants, make up four emails. The first asks the event's start time. The second gives an exact request time. Both can be answered from the material. The third says only “Applied on Friday,” and the fourth asks whether the money arrived. One is missing a time, the other a record. Write down an acceptable response to each before giving all four to both assistants.

One method gives a definite answer to every question. It might score on the first two and make unsupported promises on the last two. Another refers everyone to a person. It avoids unsupported promises but misses the two questions it could have handled. Record **how often it answered correctly when it should answer** and **whether it identified the missing evidence when information was short**. That tells you more than saying “it's cautious.” Four practice emails can expose errors. To estimate how many errors would occur in a week on duty, you'd need other [examples](../../appendix/glossary.md#term-example) resembling everyday mail.

## Expert perspective · Locate the error in a specific step

An incorrect final reply may have different causes that call for different fixes. Suppose the assistant normally has to find the notice in an event handbook. Give it the same incoming message twice. Let it consult the same handbook both times, and also attach the text of the current notice the second time. Compare the clauses it cites to see whether supplying the material directly helped.

With the notice already on the desk, try two further comparisons independently. For one, give the same “submitted Friday at 15:30” message twice. Add “23 hours and 30 minutes apart” beside the second copy and see whether it still classifies the request as eligible for a full refund. For the other, give two mock payment records with the same dates and format. Change only the status, from “accepted for processing” to “funds received.” See whether the replies report both as money received. One improvement suggests a line of inquiry. It doesn't prove a single cause.

## Recap and self-check

The notice supports quotations and conditional calculations. Event cancellation and receipt of money require the corresponding records. Acting for someone also requires authorization, execution, and a result. Splitting a reply into these judgments often reveals the next step faster than debating “how smart [AI](../../appendix/glossary.md#term-ai) really is.”

<details><summary>① Lin applies at 15:01 on Friday and the event goes ahead. How far outside the full-refund cutoff is that?</summary>
There are 23 hours and 59 minutes until the event, one minute short of 24 hours. Under this notice, Lin can reschedule once.
</details>

<details><summary>② “Clause ③ says refunds go back to the original payment method, so the money has arrived.” Where does the claim go too far?</summary>
Returning the money to its original payment method describes the process, and approval comes first. The notice gives neither an approval decision for this request nor a record that the funds arrived.
</details>

<details><summary>③ If you have only half the information, how can you avoid making Lin start all over?</summary>
Give what you can establish and name the missing piece. If you already know the event time and request date, ask for the request time. To verify receipt, ask Lin to check the specific payment record.
</details>

**Chapter terms** · [Hallucination](../../appendix/glossary.md#term-hallucination) · [Language model](../../appendix/glossary.md#term-language-model) · [Tool calling](../../appendix/glossary.md#term-tool-calling)

[← Chapter 4: Making Sense of a Product Pitch](01-04-product-claims.md) · [Look up a term](../../appendix/glossary.md) · [Contents](../../README.md) · [Chapter 6: Using an AI Assistant for the First Time →](01-06-first-assistant.md)
