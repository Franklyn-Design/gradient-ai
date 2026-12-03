# Chapter 37 · If Both Replies Are Right, Which Should the Assistant Learn From?

[Contents](../../README.md) · [Part V introduction](../00-guide/part-5.md)

Which of these messages would you forward to your family? The blue umbrella from [the previous chapter](05-05-instruction-tuning.md) is still at the east gate office. You’re on the road and want your brother to collect it. He doesn’t yet know what you’ve lost. You ask the clerk, “Could you write one sentence I can forward to him?”

> **A**　Pick it up at the east gate office.
>
> **B**　Please collect the blue umbrella at the east gate office.

Both give the right destination. If your brother gets A on its own, he may well text back, “Pick up what?” B names the item and saves you a round of messages. To teach the next shift to spare visitors that trouble, do you have to write a fresh sample answer? You’ve already done something useful: given a particular request, you can tell which reply better suits the recipient.

<a id="comparison-card"></a>
## What Belongs on a Ballot Besides the Tick?

Write just “B won” on the board. After the shift changes, who will remember what B did well? Pin up the entry and request as they stood at the time. Keep both replies and circle the one you chose. Now the next shift has a comparison it can learn from. A short explanation for the editor helps too: “Even after forwarding, my brother can tell he’s picking up a blue umbrella.” Both learning methods below can use the request, the pair of replies and the choice alone. The editor’s explanation is optional.

Keep the same two replies and change the visitor. This time a younger brother already has a photo of the umbrella, needs directions, and explicitly asks for the shorter of the two messages. A fits. The request and recipient have changed. The place in the log hasn’t. Strip the requests from those two ballots and all you’ll have left is one vote apiece. The very distinction worth learning has disappeared.

In the previous chapter, [supervised fine-tuning](../../appendix/glossary.md#term-sft) gave the clerk a suitable answer to imitate. A ballot keeps the answer that lost, too. The learner now has evidence about which of two replies people prefer *in these circumstances*. Bringing a system’s behaviour closer to people’s goals and constraints is called **[alignment](../../appendix/glossary.md#term-alignment)**. At the desk, those include helping a family retrieve an item and protecting visitors’ personal information. A single vote tells us about a small part of that job.

<a id="learn-a-judge"></a>
## One Route: Teach a Grader, Then Give the Writer More Practice

Imagine two apprentices at the desk. One studies past ballots and tries to predict which box a person would tick. The other practises writing replies. When the writer comes up with a sentence that never appeared on a ballot, the grader can still try to score it. Why create an extra job? People may have time to compare only a limited number of old messages, while the writer can produce many more during practice.

The machine that learns to assign scores is called a **[reward model](../../appendix/glossary.md#term-reward-model)**. It reads a request and one reply and produces a number. During [training](../../appendix/glossary.md#term-training), score A and B separately with the same request. If the ballot circles B, encourage the grader to put B above A. A ballot needn’t say “B deserves nine points” to tell you something about their order. Suppose one grader gives A two points and B five. Another gives A twelve and B fifteen. On this ballot both put B higher by the same margin. Five points hardly means a fifty percent chance that the facts are correct.

Next, the writer generates fresh replies to practice requests using its current way of writing. The grader scores them, and the writer uses those scores to adjust the replies it is likely to give in future. Give the starting assistant and the practising writer the same opening words. How would each tend to finish the sentence? If their patterns of likely continuations drift too far apart, the writer pays a penalty. That gives it a reason to preserve some of its old habits even when a new one earns high marks. Using human feedback to guide learning through rewards is called **[reinforcement learning from human feedback](../../appendix/glossary.md#term-rlhf) ([RLHF](../../appendix/glossary.md#term-rlhf))**. We’ve followed the classic route used for InstructGPT in 2022: learn to estimate scores, then use those estimates to improve the writer. Figure 2 places the human comparisons and the writer’s subsequent practice in separate steps. [Ouyang et al., Figure 2 and Section 3](https://arxiv.org/pdf/2203.02155)

A real grader could walk to the gate to check on the umbrella. Our scoring system sees only the text it is given. It can award a high score to a beautifully polite message that sends someone to the wrong gate. If all the past winners happened to sound courteous, politeness might look like a shortcut to picking the right answer.

<a id="use-the-pair"></a>
## Another Route: Give the Ballots Straight to the Writer

Keep a copy of the assistant from the start of practice and hold it fixed as a reference. Give the current assistant and that reference the same request. For each assistant, work out how likely it is to write each **complete reply** on the ballot. When B is the chosen reply, encourage the current assistant to tilt the balance further towards B. The balance might already have favoured B at the start, which is why we keep the reference. This approach is called **[direct preference optimization](../../appendix/glossary.md#term-dpo) ([DPO](../../appendix/glossary.md#term-dpo))**.

The original method, introduced in 2023, can practise repeatedly on a collection of completed ballots. Each update uses the two recorded replies. It needs neither a separately trained grader nor a fresh reply from the writer to send off for scoring at that step. Collecting the ballots in the first place still took candidate answers and someone to choose between them. Either route can inherit biases in the same stack of ballots. [Rafailov et al., Section 4, DPO outline](https://arxiv.org/pdf/2305.18290)

```mermaid
flowchart TD
 A["One request, two replies, one human choice"] --> B["Route one: learn a scorer"]
 B --> C["Writer generates new practice replies"]
 C --> D["Update the writer using scores and a penalty for drift"]
 A --> E["Route two: keep a fixed reference"]
 E --> F["Evaluate both recorded replies under the current writer and the reference"]
 F --> G["Use the recorded choice to update the writer directly"]
```

## Try It: What Can an Old Ballot Tell You About a New Reply?

Keep the original ballot. Imagine the writer drafts a new reply, C: “The blue umbrella is at the west gate office. Please collect it at your convenience.” The opening entry puts the umbrella at the east gate office. Now consider two questions. First, can the grader that learned from earlier ballots give C a score? Second, if you have only the original “B beats A” ballot, can you use C as the losing answer *on that ballot* when practising by the second method?

<details><summary>Check the entry and the original ballot</summary>

The grader can estimate a score for C even if it has never seen that sentence. C sends the visitor to the wrong gate however high its score. The original ballot contains B and A. Nobody compared C with B on it. To teach the assistant about this error using pairs, have a person read the log, compare B and C under the same request, and record a fresh choice. Keep the request with each ballot.
</details>

## A Common Mix-up: Can the Majority Decide for Everyone?

Suppose the log includes the owner’s phone number. Eight of ten readers of a trial message say, “Include the number, it’ll be easier to arrange pickup.” We invented those figures for discussion. Eight votes tell you what this group chose. They cannot give consent on the owner’s behalf. The desk could check every message intended for public forwarding against a separate rule about keeping personal numbers private. Does the place match the log? Is the reply useful to the recipient? Does it disclose private details? A single overall win rate makes it hard to see which of those checks a reply failed.

## Going Further: If Both Replies Become More Likely, Has the Winner Gained Ground?

Imagine a toy assistant with just a handful of possible complete replies. We invented the [probabilities](../../appendix/glossary.md#term-probability) below for the same request; the remaining [probability](../../appendix/glossary.md#term-probability) goes to its other replies. The reference gives B a 20% chance and A a 10% chance. B is twice as likely as A. After practice, suppose B rises to 30% and A to 15%. Their ratio is still two. B is more likely in isolation, yet has gained no ground relative to A. Now suppose B rises to 30% while A stays at 10%. Their ratio becomes three. Divide the new ratio by the old one: three divided by two is 1.5. Only the second change tilts this particular comparison further towards the chosen reply. It would be a mistake to read that as a fifty percent improvement in families’ chances of getting their umbrellas back. The paper’s objective compares logarithms of these [probability](../../appendix/glossary.md#term-probability) ratios and weights the updates for different examples. [DPO paper, Section 4](https://arxiv.org/pdf/2305.18290)

## An Expert’s Question: Is the Writer Reading the Request or Pleasing the Grader?

Ask people who didn’t fill in the original ballots to judge two new sets of tasks. In one set keep the tone constant and vary only the gate, to see whether the writer follows the record. In the other keep the location and facts fixed and change the recipient, to see whether the writer knows when to mention the blue umbrella. Swap which reply appears on the left, too. Record choices and disagreements separately for each set. If adding courtesy is the only reliable way to win, and wrong gates still earn high marks, revisit the scoring instructions and look for missing contrasts in the ballots. The InstructGPT researchers explicitly ask whose preferences the system is learning: the people making judgements, the people drafting their instructions and the end users can have different expectations. [Ouyang et al., Section 5.2](https://arxiv.org/pdf/2203.02155)

We now have a reason why an assistant might favour some replies over others. Why, then, can the same person ask twice and get “Please go to the east gate” once and “The blue umbrella is at the east gate” the next time? The next chapter follows the assistant as it chooses the next piece of text.

[← Chapter 36 · If You Can Finish a Notice, Can You Answer a Reader?](05-05-instruction-tuning.md) · [Contents](../../README.md)
