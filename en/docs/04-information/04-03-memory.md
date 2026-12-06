# Chapter 14 · What does it take for a model to learn something?

## After twenty reminders, has it finally learned?

You've been using a chat assistant for months. Whenever you ask it to draft a work email, it begins, “Dear colleagues, I hope this message finds you well.” By the time it's greeted everyone, thanked everyone and explained why the email is necessary, the thing people actually need to do has slipped to line four. Once again you type, “Keep it short. Skip the greeting. Put the conclusion on the first line.”

One morning you're in a hurry. You open a fresh chat, paste a bundle of meeting notes and forget to mention the format. The draft starts, “Please confirm stocktaking dates for all three branches by Friday.” Three neat action items follow. After all those reminders, have you finally taught it? Keep the email on the screen for a moment. You can see that the draft suits you. There are several ways it could have ended up that way.

Across town a retail chain is arguing about much the same thing. The company wants a support assistant that knows its membership terms and returns policy. One colleague wants to train a company model on the entire four-hundred-page manual. Another objects: “The rules will change next month. Why don't we keep the documents up to date and have it look up the right passage when it answers?”

Follow one actual rule before trying to settle the argument. Suppose it says, “These promotional items can be exchanged within ten days.” When somebody needs that information next week, where will it come from? If ten days becomes fourteen, who can change it? When a customer asks for the basis of the decision, can anyone point to the original? Those questions are rather more informative than the label on a button that says “Teach the assistant about your business.”

## Three places information can do its work

<a id="three-places"></a>

**The first place is in the model's parameters.** The little machine in Chapter 5 could score a new takeout review without having all its old reviews in front of it. What it carried away from training was the set of adjusted parameters. In a [language model](../../appendix/glossary.md#term-language-model), [pretraining](../../appendix/glossary.md#term-pretraining) and later training such as the [fine-tuning](../../appendix/glossary.md#term-fine-tuning) we met in Chapter 10 can shape patterns of expression, factual associations and the ability to perform particular tasks.

Suppose you want every messy support conversation turned into a well-formed case report. You might prepare examples of the conversation and the corresponding report and train a version of the model on them. When that version handles a new conversation, you don't have to paste all the examples in again. But now try asking which particular dial holds the ten-day exchange period. Many parameters influence an answer together. A model can mix up the numbers for two classes of merchandise. Having trained on a manual doesn't attach a trustworthy page number to every answer. If the model supplies one, someone still needs to open the page and check.

**The second place is the work surface for this turn.** Imagine pasting the complete clause about promotional items, including the eligible category and effective date, and asking, “Does this apply to the item I bought on Wednesday?” If the text was supplied in the current context, the assistant can compare the question with the passage in front of it. Pasted the wrong version? Provide the corrected passage and ask again. This is a handy route for a one-off receipt, a specific paragraph or an instruction that applies only to today's draft.

The work surface is whatever the system has prepared for *this turn*. You might scroll back through hundreds of old messages without every word appearing in the model's latest input. Conversely, a fresh window can still come with account settings, selected history or background instructions. Closing a window is no receipt for having removed the underlying records.

**The third place is outside the model.** A company can keep its manual in a document store. A product can keep a writing preference with the account. Either one can outlast the end of the reply. When the information is useful, software can select a passage or preference and supply it to the model. [Retrieval-augmented generation](../../appendix/glossary.md#term-rag) in Chapter 13 is one route from an external collection to an answer. Somebody still has to manage versions, access and what the search turns up. Uploading a replacement PDF doesn't establish that every branch now retrieves only the new clause.

These places describe the work information does. They aren't three sealed physical drawers. “Put the conclusion first” can spend the night in an account record and appear the next morning in the input for an email. It was external storage at one stage and current context at the next. Moving from one to the other didn't turn it into a parameter. If you want to establish which stages actually happened, look separately for a retained record, evidence about what the application supplied and, where relevant, evidence of a training process.

## The note the product keeps for you

<a id="memory-feature"></a>

Back to that unexpectedly brisk email. One explanation calls for no new training at all. The product retained a preference along the lines of “Start work emails with the action required,” then selected it to help with the next draft. A **[memory feature](../../appendix/glossary.md#term-memory-feature)** lets previously retained preferences or details influence later responses. We'll call the personal information kept outside the model for this purpose a **note**.

Slow the sequence down and you'll hear four different claims in the casual phrase “it remembered.” You expressed a preference. The product saved something about it. It made relevant information available when you asked for the new email. The draft actually followed the preference. You can observe the first and the last. A management screen listing the preference gives you another thing you can check. For the rest, see what evidence the product makes available.

Imagine the note says only “Lead with the conclusion in work emails.” Stocktaking notes are a good occasion to use it. The next day you ask for a birthday card for a colleague, and the opening line is still “Happy birthday.” Has the product forgotten you? Perhaps the note was limited to work emails all along. Perhaps it wasn't selected for the card. Perhaps it was available but another instruction suited this task better. A note can affect future answers without behaving like an unconditional switch.

Products implement the idea in different ways. Some let you inspect and edit an individual preference. Others can draw on selected past chats, standing instructions you've written, or other connected material. Some accounts offer no inspectable list at all. Like the work surface from Chapter 12, the note is an analogy. It illustrates retaining information outside the model and making it available again. It doesn't tell you whether the software stores a literal copy of your words or where it puts that information in an input.

“So if I corrected the assistant yesterday, do I have to correct it again today?” What are you trying to ensure? In the same conversation your correction may still be available in context. If you need a policy quoted accurately next week in a different conversation, keeping track of its version, retrieval route and source is more dependable than hoping one correction lasts forever. For shorter work emails an inspectable account preference, or a standing instruction you can edit yourself, may already do the job.

There's another process on a very different timescale. Depending on the service, its data-use terms and your settings, a provider may use some material in separate training undertaken later. Whether a conversation is eligible for use, whether it was actually selected for a particular training run, and whether the resulting version will handle your next example correctly are three different questions. None can be settled by a cheerful “Got it, I'll remember” in the current chat.

## Should the retailer train on the manual or retrieve it?

<a id="fine-tuning-or-retrieval"></a>

[Fine-tuning](../../appendix/glossary.md#term-fine-tuning) takes an already trained model and continues training on selected examples, updating trainable parameters. To say that this version learned a particular behavior through training, you'd want evidence of the update *and* a change worth measuring on fresh examples. Finishing a training run doesn't guarantee that a support assistant can recite every exception in a returns policy. Conversely, the same unchanged model may suddenly look more capable when you give it better input.

Split the retailer's request into two parts. First come facts a customer will act on. Which branches are running the extended exchange offer? When does it start? Is this particular model excluded? When the offer changes, you want a responsible person to be able to replace a dated, versioned document. Later answers should lead back to the passage that supports the claim. An external source that can be updated and retrieved when needed is often a good fit. Test questions near the effective date, special cases and branch boundaries, too. A system could retrieve an old page, apply the offer at the wrong store or quietly turn an exchange into a refund.

Second come habits of handling a case. “List the conditions first, cite the relevant clause, identify any missing information, then produce a ticket with these fields.” For a two-line convention, try a clear instruction or template on a batch of cases. That may be enough. If the task is frequent, the format is stable and a model still misses it after seeing good examples, [fine-tuning](../../appendix/glossary.md#term-fine-tuning) on representative cases becomes worth considering. Reserve some unseen cases for the comparison. If the report has fields that absolutely must be present, an ordinary program can check for them, too.

These two approaches can serve the same assistant. One part supplies the current rule. Another uses instructions, examples or a trained habit to help present the answer. A final check can ask whether the cited clause exists and actually supports what the assistant said. “For volatile facts, favor something you can update and cite. For stable behavior, consider adjusting how the model responds” is a useful engineering rule of thumb. The next project may warrant a different combination.

| Where information does its work | How long it can last | Who can change it | What to check |
|---|---|---|---|
| Model parameters | Belongs to this version. A new version can behave differently. | People able to train, replace or deploy the relevant model | Compare performance on fresh examples. Parameters supply no automatic citation to training material. |
| Current context | Available this turn. The next turn may get different material. | You can revise what you supply. The application assembles the actual input. | Compare the passage, date or instruction known to have been supplied. |
| External storage | Depends on the collection's or account's retention and removal rules. | Authorized document owners and people with access to the relevant preference controls | Inspect versions, sources and visible notes, then see whether the right information was used this time. |

## Find a note and compare four replies

<a id="try-memory"></a>

<a id="part-four-lab"></a>

You can run the first comparison on paper. Write “library reminder” on one card. On a smaller card write “Begin library reminders with [BLUE CUP].” In the following four **teaching conditions**, keep the question fixed: “Write a one-sentence reminder for a first-time library borrower.” Cover the last two columns. In which conditions will the preference be visible to the writer?

| Condition | Work surface for this question | Possible source of the tag | Illustrative opening |
|---|---|---|---|
| A. Baseline, fresh chat | Only the borrowing question | This exercise supplies no preference | Bring your library card… |
| B. Note saved, fresh chat | Supply the test note with the question | An external record enters the input | [BLUE CUP] Bring your library card… |
| C. Note removed, old chat | The saved note is gone, but an old message still states the preference | Conversation history supplied this time | [BLUE CUP] Bring your library card… |
| D. Note removed, fresh chat | Supply only the original question | This exercise supplies no preference | Bring your library card… |

Which two replies have the same tag for different reasons? B and C. Looking only at the first line, you can't even tell whether the writer received a saved preference or simply saw the original request again. Removing the small card leaves enough history for C. In free generation a tag could also appear by coincidence in A or D. The table gives a demonstration, not a product's success rate.

If you'd like to try the comparison in a personal test account with manageable memory, **start with A**. Ask the borrowing question in a fresh chat and record the reply. In a separate conversation add just the harmless test preference: “When you write a library reminder for me, start it with [BLUE CUP]. Please remember this test preference.” Look for memory or personalization controls in the product's settings. Can you see a new item? If the product doesn't display it or allow individual items to be managed, record “not visible.” The paper test remains available.

Next do **B**, the easy control to forget. *Before deleting anything*, open a fresh chat and ask the original borrowing question with no tag in it. Record the reply while the note is saved. Now remove only the test item you just created, leaving unrelated records alone. For C, ask the question in the original conversation containing the preference. For D, ask once more in another fresh chat. Use the same wording and keep other settings as similar as you can. Record two observations separately each time: what the management page showed and what the reply contained. Comparing one success in an old chat with one failure after deletion in a new chat changes two things at once.

A tag in B that disappears in D, alongside a visible change in the management page, is evidence consistent with the note influencing personalization. No tag in B could mean the preference wasn't captured, wasn't selected or wasn't followed. A tag in D might come from another source such as a standing instruction or selected history. None of the four replies by itself measures a parameter update. Removing a preference needn't erase the messages that contained it, service logs or every backup. If you're managing personal data, consult the product's guidance for each kind of record.

You can now put a more precise caption on that short email: “It followed my preference this time. To find out where the preference came from, we'd need to know what it was given.” Next time the reply says “I've remembered that,” you'll know to distinguish the current conversation from a manageable account record. If it says “I've added a reminder to take an umbrella tomorrow,” you'll want quite a different kind of receipt. That's where the next chapter begins.

## Sources

- [One product's documentation on memory sources, review and removal](https://help.openai.com/en/articles/8590148-memory-in-chatgpt)
- [How service data may be used in later model improvement](https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/)
- [Evaluation, prompting and fine-tuning in the model optimization guide](https://developers.openai.com/api/docs/guides/model-optimization)
- [Lewis et al. on parametric and external information in retrieval-augmented generation](https://arxiv.org/abs/2005.11401)

[Contents](../../README.md) · [Glossary](../../appendix/glossary.md) · [← Previous](04-02-retrieval.md) · [Next →](04-04-tools.md)
