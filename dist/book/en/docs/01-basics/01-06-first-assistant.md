# Chapter 6 · Using an AI Assistant for the First Time: A Note for the Next Shift

[Contents](../../README.md) · [Previous: One Notice, Four Ways to Ask “Can It Answer?”](01-05-capabilities.md)

**About 7 minutes to read and 5 minutes to practice.** Get a sheet of paper or open your usual chat assistant. By the end you can turn a vague request into a task you can check, find an unsupported assignment in a tidy-looking table, and correct it with a sentence of feedback.

## The person on duty is leaving

“Help me organize this.” It's Wednesday afternoon, and you hand a note to the colleague about to take over. Her first questions might be “Who's going to read this? What should I go and do now?” The same material serves different purposes. A review after an event needs to tell people what happened. A list for the next shift needs to tell them what still has no owner.

When you first use an assistant, start by asking who will use the answer and what they will do with it. The request and material you enter are usually called a **[prompt](../../appendix/glossary.md#term-prompt)**. The length is up to you. Both requests below use the same note. If you're using a chat assistant, open a fresh conversation for each and paste the whole note every time.

> Teacher Lin will send the handouts by 17:00 on Wednesday. The projector is temporarily at the second-floor front desk and needs to be moved back to the reading room before Thursday's event starts, but no one has been assigned to move it yet. Qiao already printed the sign-in sheet on Wednesday morning.

This note was written for the chapter. Imagine it as a spoken handover. It should give the next person enough to get started even if they missed the morning meeting. That's as far as the comparison goes. A colleague who knows the building may know the front desk staff and who usually moves equipment. The assistant has only those three sentences.

## Compare two handover sheets

The first request is “Help me organize this note,” followed by the full note. Here's a reply written for the exercise.

> Teacher Lin is preparing the handouts. The second-floor front desk is responsible for returning the projector to the reading room before Thursday's event. Qiao is responsible for the sign-in sheet.

It reads smoothly but could send the incoming colleague on a wasted trip. The note gives the front desk as a storage location. Who will move the projector is still open. “Send by 17:00” has become “preparing,” so the next person doesn't know when to check for the handouts. “Qiao is responsible for the sign-in sheet” could also give the impression that the printing is still to do.

For the second request, copy the whole passage below and paste the same note after it.

> Write a handover sheet for the person taking the next shift. Give each task its own row, with columns for the task, status, person responsible, time, and a short supporting quotation from the note. Distinguish completed work from to-dos. If the material doesn't give a person's name or a time, write “Ask.” Keep relative deadlines such as “before the event starts.”

Try writing three rows yourself before opening the example. On paper, treat the request as instructions to yourself.

<details><summary>Check your three-row handover sheet</summary>

| Task | Status | Person responsible | Time | Source wording |
|---|---|---|---|---|
| Send handouts | To do. Check whether sent | Teacher Lin | By 17:00 on Wednesday | “Teacher Lin will send the handouts by 17:00 on Wednesday” |
| Move projector from the second-floor front desk back to the reading room | To do | Ask | Before Thursday's event starts | “The projector is temporarily at the second-floor front desk and needs to be moved back to the reading room before Thursday's event starts, but no one has been assigned to move it yet.” |
| Print the sign-in sheet | Completed | Qiao | Completed Wednesday morning | “Qiao already printed the sign-in sheet on Wednesday morning” |

A task with an arrangement but no record of completion goes in the to-do section, reminding the next shift to check first. The time in the third row is a completion time. A column titled “Deadline” could make “Wednesday morning” look like a requirement.

</details>

## How can you tell whether the second answer is usable?

Trace each cell back to the original note. “Second-floor front desk” answers “Where do I pick it up?” The person assigned answers “Who moves it?” The note puts these details together. If the table lists “second-floor front desk” as the person responsible, you can point out which cell is wrong and show where it says “no one has been assigned to move it yet.”

If your answer really has that error, reply, “Please check who's assigned to move the projector. Quote the original wording about the choice of person, then correct the person responsible in that cell.” After the change, check that the other two rows are intact. If the first answer was already correct, copy the reference table, change the projector owner to “second-floor front desk,” and try the same feedback. Either way, you'll get to practice one correction grounded in the source.

```mermaid
flowchart LR
    A["Who needs the handover sheet?"] --> B["Give the same note and specify the deliverable"]
    B --> C["Trace each cell to the source"]
    C --> D{"Enough evidence?"}
    D -->|Yes| E["Keep the arrangement or completion record"]
    D -->|Name or time missing| F["Mark Ask and leave the question for the next shift"]
```

## Why column headings help, and how they can introduce errors

A [language model](../../appendix/glossary.md#term-language-model) generates a continuation from the text it receives. “Organize this” could lead to a summary, meeting minutes, or a checklist. Explaining what the next shift needs and supplying column headings steers it toward a particular format. But demand “a person's name in every cell” when the note gives only two names and a plausible candidate might appear in the projector row. Allow “Ask” and you can see what's missing. You can check separately whether the table looks good and whether each cell has support.

## Try it yourself · Change one line in the note

Replace “no one has been assigned to move it yet” with “Qiao has agreed to move it.” Keep the rest the same. Who should a newcomer reading the table speak to next? Does the sign-in sheet need printing again? Only one fact has changed.

<details><summary>See what should change with the evidence</summary>

The projector owner changes to Qiao, and the supporting quotation should change to the new wording. Agreeing to move it means someone has taken responsibility. The move is still to do. The sign-in sheet has been printed and Teacher Lin's deadline stands. If both tasks are marked complete, look again at the verbs. “Agreed” and “already printed” describe different stages.

</details>

## Common misconceptions

**Is “Please be more careful” enough to fix a handover sheet?** The next person still can't tell which cell to change. Try “Find what the note explicitly says has already been completed” and check whether the assistant can point to “already printed.”

**Does a complete handover need a name in every cell?** If the person hasn't been chosen, “Ask” gives the incoming shift a clear next action. Filling in a name casually could leave two people each expecting the other to move the equipment.

## Going further · Decide whether an extra instruction is worthwhile

Want to know what “include a quotation in every row” buys you? Start from the same correct table, deliberately change the projector owner to Teacher Lin, then make a copy. Cover the source-quotation column on just one copy. Give two colleagues who haven't seen the note one table each and the same original note. Ask them to find the incorrect cell and mark the source wording. Record the time taken and any errors they miss. This way the mistake on both tables is identical.

If the colleague who saw the quotation finishes ten seconds faster, the difference could reflect both the table and the readers' experience. Make a different note of similar difficulty and swap which colleague sees the quotations. A few rounds can help staff decide whether the extra column of screen space buys them faster, more accurate checking.

**Expert perspective.** After trying this once, you can say “this handover sheet left out the deadline.” To say “this request is better for all our handovers next week,” compare notes from different shifts. Pick some with missing information, some with rescheduled events, and some where everything is done. Write down what could legitimately appear on each sheet before reading the assistant's answer. Otherwise, a fluent answer can lead reviewers to lower their standards without noticing. For more on how ordinary users write and revise requests, see this CHI 2023 user study. [Why Johnny Can't Prompt](https://doi.org/10.1145/3544548.3581388)

## Recap and self-check

The next person needs to know what to do first, whom to ask, and which sentence to rely on. Spell out those needs in the request. Check each answer cell against the original material. When correcting it, name one problem the other person can verify. Those three actions also work for organizing meeting minutes, making a travel checklist, or handing over family to-dos.

<details><summary>① “Before Thursday's event starts” gives no exact clock time. Should you leave the time cell blank?</summary>

Keep the relative deadline given in the source. If the incoming colleague needs to know when to set out, ask what time the event starts.
</details>

<details><summary>② The assistant says “The front desk will move it.” What's a brief way to give feedback?</summary>

“Please quote the wording that identifies the person who will move it, then recheck the person-responsible cell.” The original note says nobody has been selected, so “Ask” fits.
</details>

<details><summary>③ With only pen and paper, how can you tell whether the request is clear enough?</summary>

Give the request and note to someone else and have them independently fill in the table. See whether they find all three tasks, preserve the deadline, distinguish completed printing from the pending move, and flag the missing name for follow-up.
</details>

**Chapter terms** · [Prompt](../../appendix/glossary.md#term-prompt) · [Language model](../../appendix/glossary.md#term-language-model)

[← Chapter 5: One Notice, Four Ways to Ask “Can It Answer?”](01-05-capabilities.md) · [Look up a term](../../appendix/glossary.md) · [Contents](../../README.md) · [Chapter 7: Am I Using ChatGPT or OpenAI? →](01-07-product-model-organization.md)
