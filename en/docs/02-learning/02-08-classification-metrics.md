# Chapter 15 · Two mail sorters each got eight letters right. Which would you choose?

[Contents](../../README.md) · [Previous chapter · Has the assistant learned again just by reading my letter?](02-07-training-and-inference.md)

**About 8 minutes.** Find ten slips of paper and number them from 1 to 10. You'll check the same batch of mail three times, starting with a different pile each time. Then you'll choose sorting methods for two people who receive mail.

## Two identical overall scores

A small shop receives ads as well as notices about incoming stock. The owner plans to put anything the system calls an ad into quarantine and leave everything else in the inbox. The owner can check quarantine but won't look there every hour.

To choose a system, the owner takes ten messages they've already read and marks which ads should be quarantined under the shop's rules. Then they ask sorters A and B to sort the messages independently, without giving them the answers. These ten messages are invented for the exercise. Lay out your slips of paper using the table.

| Message numbers | Owner's judgment | Where A puts them | Where B puts them |
|---|---|---|---|
| 1, 2 | Ads to quarantine | Quarantine | Quarantine |
| 3, 4 | Ads to quarantine | Inbox | Quarantine |
| 5, 6 | Ordinary mail to keep | Inbox | Quarantine |
| 7, 8, 9, 10 | Ordinary mail to keep | Inbox | Inbox |

A says, “I got eight right.” B says, “So did I.” If the owner is waiting for the stock notice in message 5 today, will they feel the same about those two scores?

<a id="measure-accuracy"></a>
## First pass · Start with all ten messages

A leaves ads 3 and 4 in the inbox and places the other eight messages correctly. B catches all four ads but also quarantines ordinary messages 5 and 6, placing the other eight correctly. With **all ten messages** in the denominator, both sorters place eight out of ten correctly.

This [fraction of all decisions that were correct](../../appendix/glossary.md#term-accuracy) is called **[accuracy](../../appendix/glossary.md#term-accuracy)**. It answers the question “If you pick a message at random from this batch, what fraction of the time will it be in the right place?” The overall score deducts one point for wrongly quarantining an ordinary message and one point for missing an ad. If the consequences differ, that score won't show which kind of error you're paying for.

<a id="measure-precision"></a>
## Second pass · Look only in quarantine

Keep just the slips A quarantined. You have 1 and 2, both ads. Now switch to B. You have 1 through 6, of which 1 through 4 are ads. Both of A's quarantined messages are ads. About two thirds of B's are.

This fraction is called **[precision](../../appendix/glossary.md#term-precision)**. Ask, “Of the messages the system called ads, [what fraction really belonged in quarantine](../../appendix/glossary.md#term-precision)?” The denominator follows the system's judgment. A flagged only two messages and got both right, for 2/2. B flagged six and got four right, for 4/6. A earns full marks here. That alone doesn't show that the inbox is clear of ads. You've looked only in quarantine.

<a id="measure-recall"></a>
## Third pass · Work backward from the owner's list of ads

Empty quarantine first. Use the owner's list to pick out 1, 2, 3 and 4. These are all the messages that should have been quarantined. Check each in turn. How many did A catch? How many did B catch? A got only 1 and 2, for 2/4. B got all four, for 4/4.

This fraction is called **[recall](../../appendix/glossary.md#term-recall)**. Think of taking attendance against a list. Of the four messages that should be in quarantine, [how many were actually present](../../appendix/glossary.md#term-recall)? This is a memory aid for the denominator. A real inbox rarely comes with a complete, ready-made list of ads. You need trustworthy judgments first to calculate recall.

| Which pile to pick up first | What you want to know | A | B |
|---|---|---:|---:|
| All ten messages | How many went to the right place? | 8/10 | 8/10 |
| Messages the system quarantined | How many in quarantine really were ads? | 2/2 | 4/6 |
| Ads the owner said should be quarantined | How many of the ads that should be caught were caught? | 2/4 | 4/4 |

```mermaid
flowchart TD
    A["Choose the type to examine: here, ads that belong in quarantine"] --> B["Start with the whole table: what fraction of all messages are correctly placed?"]
    A --> C["Start with quarantine: how many messages here really are ads?"]
    A --> D["Start with actual ads: how many of these ads were caught?"]
```

## Try it · Whose shift are you covering today?

The first owner particularly fears missing a stock notice. They set a price for each kind of mistake. Wrongly quarantining an ordinary message costs 5 points and letting an ad through costs 1. The second runs a public submissions inbox with someone assigned to review quarantine. They reverse the costs. Wrongly quarantining a message costs 1 point and letting an ad through costs 5. Work out the losses for A and B under each owner's rules and pick the sorter with the smaller loss.

<details><summary>Write both choices, then check</summary>

The first owner picks A. A missed two ads for 2 points, while B wrongly quarantined two ordinary messages for 10. The second owner picks B. A's two missed ads cost 10 points and B's two wrongly quarantined ordinary messages cost 2. The messages and the sorting systems were identical throughout. What changed was how the users assessed the consequences. The owners chose these point values for the exercise.
</details>

Try an extreme sorter that leaves everything in the inbox. It misses four ads and correctly places six ordinary messages. Its [recall](../../appendix/glossary.md#term-recall) for ads is 0/4. But when you ask what fraction of quarantine consists of real ads, you don't have a single message in your hand. That's 0 divided by 0, so the fraction is undefined. A tool might display 0 by convention or show a warning. Write “no messages were quarantined” in the report. Otherwise readers might think the system quarantined a batch of messages and got every one wrong.

## Common misconceptions

**“A high overall score means both folders are fine.”** Suppose 1,000 messages arrive in another month, and only 10 should be quarantined. A system that never quarantines anything places 990 correctly for 99% [accuracy](../../appendix/glossary.md#term-accuracy) while catching zero ads. Count the actual ads before interpreting the overall score.

**“To miss fewer ads, just increase all three numbers for the ad category.”** The numbers are calculated after sorting. If the system already scores each message for how much it resembles an ad, you can lower the threshold for quarantine and send more messages there. On the same batch with the same scores, this won't decrease the number of ads caught and may also bring in more ordinary messages. What happens to the proportion of real ads in quarantine depends on exactly which messages enter.

## Go further · Do equal fractions deserve equal confidence?

One review finds 4 out of 4 ads. Another finds 400 out of 400. Both are 100%. Miss one more ad in the first review and the result becomes 4/5. Miss one more in the second and it's 400/401. Report the numerator and the denominator so readers can see how sensitive the result is to a change. Even many [examples](../../appendix/glossary.md#term-example) needn't represent your inbox. If every test message is a coupon, they might say little about a new kind of ad arriving next month.

**An expert's perspective.** Suppose the owner reviews only quarantined messages. This can estimate the share of ads in quarantine, but leaves out the count of ads missed in the inbox. Those checks alone can't give overall [recall](../../appendix/glossary.md#term-recall). To evaluate the whole system, allow inbox messages to be sampled too, and combine the results according to how you actually sampled. If you draw the same number from each folder but one folder is ten times the size of the other, simply joining the two [samples](../../appendix/glossary.md#term-example) won't represent the entire mailbox. [Google's Machine Learning Crash Course on classification metrics and their denominators](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall)

## Recap and self-check

At the start of Part 2, you used old sale cards to choose a pricing method. Now you can do three things for someone using a mail assistant. Define the correct answers, reserve examples that didn't help choose a method, and evaluate the results against the mistakes the user actually cares about. Next time someone says “it gets eighty percent,” ask which pile of mail that eighty percent comes from.

<details><summary>① If all quarantined messages are ads, does it follow that no ads got through?</summary>

No. A's quarantine contains only ads, and ads 3 and 4 are still in the inbox.
</details>

<details><summary>② Each sorter got eight right. Which suits the owner who can't afford to miss stock notices?</summary>

Under this exercise's costs, choose A. A wrongly quarantined no ordinary mail, while B wrongly quarantined two messages. Compare again if the costs change.
</details>

<details><summary>③ If there really were no ads that day, can you calculate “what fraction of the messages that should have been quarantined were caught”?</summary>

The denominator is zero, so the fraction is undefined. Report honestly that there were zero ads that day, and report separately whether any ordinary mail was wrongly quarantined.
</details>

**Chapter terms** · [Accuracy](../../appendix/glossary.md#term-accuracy) · [Precision](../../appendix/glossary.md#term-precision) · [Recall](../../appendix/glossary.md#term-recall)

[← Chapter 14 · Has the assistant learned again just by reading my letter?](02-07-training-and-inference.md) · [Look up a term](../../appendix/glossary.md) · [Back to contents](../../README.md) · [Continue to the Part 3 introduction →](../00-guide/part-3.md)
