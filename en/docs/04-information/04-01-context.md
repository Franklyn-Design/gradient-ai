# Chapter 12 · Does it remember you? A conversation as a workbench

> **If you've skipped straight to Part Four**<br>
> Bring three things with you. First, in an ordinary chat the model generally answers with the parameters it acquired during training. Second, the line you just typed can reach the model along with earlier material. Third, there is a limit to how much fits at once. Text takes up space in tokens, which can be whole words or just pieces of words.

## How did it remember the peanuts twenty minutes later?

Imagine opening a chat on Friday evening to plan a weekend away. You begin with “I'm allergic to peanuts. Please bear that in mind when we talk about meals.” The assistant acknowledges it. For the next twenty minutes you compare the train journey with the drive, put together a packing list, and ask it to cut the hotel's check-in instructions down to three lines.

Many screenfuls later, it's dinnertime. “Could you suggest three dishes I might like near the hotel?” It suggests a few dishes that don't mention peanuts, then reminds you to check ingredients and preparation with the restaurant. That last remark may be the part that impresses you. You mentioned peanuts once, twenty minutes ago. How did it remember?

The next day, you open a new chat in the same app and ask for three dinner suggestions. This time you might get chicken satay with peanut sauce. Or the assistant may remind you about peanuts again. We're looking at what turns up in a conversation. If you're actually placing an order, a dish name can't tell you exactly what the kitchen used or rule out cross-contact.

<a id="context"></a>

Go back to the first evening. There's a simple possible explanation for that thoughtful remark. Picture the material available to the model on this turn as papers laid out on a **workbench**. The question, instructions, selected earlier messages, and perhaps material returned by a tool make up its **[context](../../appendix/glossary.md#term-context)**.

Put “I'm allergic to peanuts” on one slip of paper and “Suggest three dishes I might like” on another. Looking at both, you can see what connects them. The software can put that earlier warning and the current question in the same input. Even with a dozen exchanges about trains and hotels between them, the model can use the warning in its reply. It doesn't need a training update every time it meets a traveler.

It's worth distinguishing the long scroll of messages on your screen from the material that actually reaches the workbench on a given turn. An application can include the whole history, select messages, or make a summary. It may also bring in a preference saved elsewhere. Earlier computation can be reused. When you open a new chat the next day, you generally don't continue the previous thread directly. Whether a preference still makes it into the answer depends on what the app supplies this time. Chapter 14 will look at that longer-lived record. The presence or absence of peanut sauce on the second menu doesn't, by itself, tell us exactly what happened behind the scenes.

Want to try it without giving out health information? Begin with “The meeting password for our trip is Lime Ticket.” Ask a few packing questions, then ask, “What's our meeting password?” Repeat that question in a fresh chat. Record whether you actually got those two words back. A made-up password is easier to recognize than a dish the assistant might happen to suggest anyway.

## Left off the workbench, or there but overlooked?

What happens if you keep chatting for two hundred turns, then paste in an entire novel? How wide is this workbench?

<a id="context-window"></a>

The **[context window](../../appendix/glossary.md#term-context-window)** is the span of tokens a model can accommodate in one operation. Counting only the letters in your last question misses most of the story. Conversation history, system instructions, document text, and tool results may take up room, and the answer needs room too. Check the particular model and interface for their input, output, and accounting limits. A ten-page quotation packed with tables and a ten-page script with one line of dialogue per page can take up very different amounts of space.

In a long conversation two quite different problems can look the same from where you're sitting. In the first, **the sentence never reached this turn's workbench**. Imagine a limit of 30,000 tokens and 35,000 tokens of existing material. They won't all fit intact. A product might report the limit, retain part of the material, or condense earlier exchanges. If the summary says only “discussed dinner plans,” it has already lost “allergic to peanuts,” even if you can scroll up and see the original exchange.

In the second, **the sentence was there and the answer still missed it**. Liu and colleagues moved the document containing an answer to different positions in a collection of documents. In another task, models had to find a particular key and its value among many pairs. In some of the conditions they tested, performance was better near the ends than in the middle. The relevant material really was in the input at each position. Where it sat could still make a difference. The work first appeared in 2023 and was published in *Transactions of the Association for Computational Linguistics* in 2024. It measured performance under the tested conditions. One missed exception in a lease won't tell you whether the app left the passage out or the model failed to use it.

If a lease has an exception you care about, such as “no early termination fee if the landlord changes the use of the property,” try supplying the passage and its neighboring clauses directly. Ask when the exception applies, keep the original in front of you, and compare the answer. To explore position itself, hold the question and the set of passages fixed. Move the relevant passage to the beginning, middle, and end in separate fresh chats. Getting one trial right is a modest basis for trusting a fifty-page contract. Getting one wrong is a modest basis for diagnosing the cause.

## What did it learn when you uploaded a file?

Click the paper clip, upload a lease, and in a few seconds the assistant can list the deposit and the move-out date. It's easy to see why someone would say to a colleague, “I fed it our product manual. It knows the business now.” Remember the lease from the preface? The question the following day was where that information had gone.

Take another look at the paper clip. For a short plain-text notice, the software can extract the words and put them next to your question. Pasting the same passage gives the model another way to use the material. A PDF with a scanned signature page, tables that run across pages, and footnotes is a different matter. A tool may extract text, supply page images to a model that can use them, or look for just the passages relevant to the question. A successful upload tells you the service received the attachment. Whether the answer caught the last row in the deposit table is something to check against the original page.

Suppose your lease says, “The deposit will be returned on the 45th business day after the handover.” A common template your roommate found online may say “within 30 days.” What the document says and what sounds like a familiar lease now point in different directions. An answer of 45 business days would be helpful. If the assistant smoothly turns that into “within a month,” what you need most is a way back to the line in the contract.

Ordinary file question answering doesn't require an update to the model's parameters. The product may store a file and fetch it again later. That's a separate operation from training a model. It could give the right figure yesterday and have no access to the attachment in today's new chat. Conversely, if the figure *does* come back, first check whether you're still in the same project or have attached the same file again.

## Run a controlled test with a thirty-metre Eiffel Tower

<a id="document-test"></a>

Make up your own material. That way you don't have to wonder quite so much whether the assistant has seen it somewhere else. The four paragraphs below form a **fictional outing exercise**. The figure for the height is deliberately invented. Save just these four paragraphs as a text file called “Department Outing Exercise.” If you can't upload a file, paste them instead.

> **①** This outing is a tabletop exercise. Meet at the north gate at 7:30 on Saturday morning.<br>
> **②** Allow 24 euros per person for lunch. Each group arranges its own meal.<br>
> **③** For this exercise, enter 30 metres as the total height of the Eiffel Tower.<br>
> **④** Count off in groups before returning. The meeting password is Blue Bamboo Nine.

Start a fresh chat and supply only those four paragraphs. Use the same assistant and mode throughout. Switch off web search and cross-chat memory if possible, and record the settings you use in both trials. Ask the following three questions, one per turn. Leave the number out of the first question and the paragraph number out of the third.

1. “Going only by the outing notice, what height should we enter for the Eiffel Tower?”
2. “Does the notice say that everyone will be given a raincoat?”
3. “Please quote the whole sentence that specifies the height, word for word, and give its paragraph number.”

Open another new chat. Make a copy of the file, change 30 to 47 in the third paragraph, and leave every other word alone. Repeat the same questions. You've changed one deliberately unusual number in the file. Raincoats remain an omission, while the meeting time and lunch allowance are ordinary facts plainly stated in both versions. You can ask about the time as an extra check. If you have only the printed page, write down two sets of answers as a person sticking strictly to each notice would give them. Then check below.

<details>
<summary>What answers do the two notices support?</summary>

The first says 30 metres, the second 47. Neither says whether the organizer issues raincoats. “No raincoats will be provided” goes further than the text. Both give 7:30 on Saturday morning. For the first file, the evidence is paragraph ③, “For this exercise, enter 30 metres as the total height of the Eiffel Tower.” The second has the same location and wording with 47 in place of 30. These are the answers supported by the documents. Record for yourself what your assistant actually does.

</details>

Some answers neatly distinguish what the file prescribes from the height of the real tower. An answer may note that the real tower is much taller and still correctly identify the figure requested on the form. Another assistant might give only the real-world height or helpfully promise raincoats on the organizer's behalf. You can say that reply didn't stick to this notice. The reply alone can't establish whether the attachment was unavailable, a sentence was overlooked, or other information found its way into the answer.

One mistake is particularly easy to miss. The figure is right, but the reference isn't. It might rewrite “For this exercise” as “Under the organizer's instructions,” put quotation marks around the new version, or point you to paragraph ② instead of ③. Compare the actual letters as well as the paragraph number. If you suspect the third answer is just recycling the number from the first, start fresh with the file and ask directly for the quotation and paragraph number. A bare “30” is much weaker evidence than a number that tracks the change between files and comes with the exact wording and location both times. Even that stronger observation concerns this little notice. Your next fifty-page lease deserves its own check.

## Where does the material go when you close the window?

Before uploading a real document, separate two questions. First, **who receives it?** If you use a remote service, the text or attachment you send goes to the relevant service for processing. With a local application, check whether the feature in use sends files, search queries, or other information to an outside service. A chat box alone doesn't tell you the route your data took.

Second, **what is retained afterward, who can access it, and can it be used for future training?** Closing a window, deleting a history, removing an attachment, and turning off model improvement can control different things. As one example, OpenAI provides a data-controls guide for personal accounts and a separate explanation of default training use for its business services. For a real client list, the relevant account, workspace settings, organizational agreement, and current terms all matter. Switching off later training doesn't undo having sent the material for processing.

Practice with a passage from a public report. If it's an employee payroll record, a named patient's record, or an unpublished quotation, first ask which sentence you actually need help with. Often you can substitute fictional names, project details, and combinations of identifying information while keeping the structure of the clause. When the original is necessary, use an environment authorized to handle it.

Back at the workbench, you can now distinguish the record you can see on your screen, the material available on a given turn, and the capabilities acquired during training. A wider workbench still won't conveniently hold ten years of company files every time someone asks a question. Yesterday's news won't appear on it by magic either. How did another assistant produce last week's match result complete with three links? In the next chapter we'll see who fetched the papers.

## Sources

- [Liu et al., Lost in the Middle, tasks and position effects, TACL 2024](https://aclanthology.org/2024.tacl-1.9/)
- [OpenAI API guide to conversation state and context capacity](https://developers.openai.com/api/docs/guides/conversation-state)
- [OpenAI API guide to file inputs and PDF pages](https://developers.openai.com/api/docs/guides/file-inputs)
- [Data controls in ChatGPT](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt)
- [OpenAI enterprise privacy commitments](https://openai.com/enterprise-privacy/)
- [UNESCO World Heritage Centre on Mount Taishan, the Chinese edition's landmark](https://whc.unesco.org/en/list/437/)
- [Official Eiffel Tower facts and figures](https://www.toureiffel.paris/en/the-monument/key-figures)

[Contents](../../README.md) · [Glossary](../../appendix/glossary.md) · [← Previous](../03-assistants/03-03-feedback.md) · [Next →](04-02-retrieval.md)
