# Chapter 1 · One Email and Four Terms People Mix Up

[Contents](../../README.md) · [← Introduction to Part I](../00-guide/part-1.md)

**About 9 minutes. No programming needed.** By the end you can draw a diagram showing how three concepts fit inside one another, explain what the fourth describes, and use six emails to test a rule you write yourself.

A computer can move advertisements into another folder by following rules someone wrote. It can also learn how to do it from messages someone has already sorted.

## Why a list of senders falls short

Imagine you help run your school's book club. On Monday morning there are three new emails. A familiar bookstore sends “This week's sale titles.” A teacher you work with asks, “Can you reissue the invoice showing the group discount?” A shop you've never heard of invites you to “Claim your exclusive gift.” You file the first and third as ads and keep the middle one to deal with.

You try something simple. Find the bookstore's email address in the From field and add it to a list. From now on, mail from that address goes straight to the Ads folder. You got the first one right. The third is an ad too, but the shop's address isn't on the list, so the message stays in your inbox. Add a rule to move anything that mentions a “discount,” and you'll lose the teacher's message as well.

What you want the computer to learn is a judgment you make yourself. Is this person selling something, or does the message need my attention? You can give plenty of examples, but it's hard to list every way someone might put it. This is where four frequently confused terms part company.

## Start with the goal, then look at the method

**[Artificial intelligence](../../appendix/glossary.md#term-ai) ([AI](../../appendix/glossary.md#term-ai))** studies how to get machines to perform tasks such as sensing their surroundings and making judgments from clues. Whether an inbox can recognize the purpose of a message is one question in this field. To see how well it sorts mail, first count how many messages a simple sender list gets right. A product labeled “smart inbox” gives little away about its method.

**[Machine learning](../../appendix/glossary.md#term-machine-learning) ([ML](../../appendix/glossary.md#term-machine-learning))** gives us another approach. Take old messages, label each with the folder you chose at the time, and give them to the computer. It compares the ads with the messages you kept. Suppose “limited-time offer” and “click to shop” often occur together in ads and rarely appear together in the messages you kept. That difference could help it recognize the next ad. Even if a seller switches email addresses, the system may still sort its messages correctly if the wording is similar. You still define the goal and check what it learned. Good results on examples from bookstores tell you little about whether it recognizes recruitment ads.

**[Deep learning](../../appendix/glossary.md#term-deep-learning) ([DL](../../appendix/glossary.md#term-deep-learning))** is one family of [machine learning](../../appendix/glossary.md#term-machine-learning) methods. Imagine a relay team sorting mail. Early team members notice bits of wording. Later ones combine clues from several places to judge the purpose of the whole message. “Use this coupon when placing an order” and “The billing name on my last order was wrong” can then get different decisions, even though both mention an order.

That's as far as the analogy goes. People on a relay team can explain their jobs. In the actual system, a layer transforms the numbers it receives from the previous layer. Many layers connected together make a multilayer [neural network](../../appendix/glossary.md#term-neural-network). During learning, the layers adjust together to give weight to different clues. It is often hard to give any one layer a human job description.

**[Large model](../../appendix/glossary.md#term-large-model)** describes scale. A [model](../../appendix/glossary.md#term-model) is the computational method that turns inputs into decisions or answers. The numerical values that can change during learning are **[parameters](../../appendix/glossary.md#term-parameter)**. In modern language systems, a [model](../../appendix/glossary.md#term-model) with many [parameters](../../appendix/glossary.md#term-parameter), [trained](../../appendix/glossary.md#term-training) on extensive material, is often called a [large model](../../appendix/glossary.md#term-large-model). No single number defines “large” across all eras and tasks. The [large models](../../appendix/glossary.md#term-large-model) commonly used in language assistants today use [deep learning](../../appendix/glossary.md#term-deep-learning). The first three terms describe a field and the methods within it. The fourth tells us about scale. Drawing another circle labeled “[large model](../../appendix/glossary.md#term-large-model)” around every small classifier would give the wrong picture.

```mermaid
flowchart TD
    A["Artificial intelligence: how machines can make judgments and perform other tasks"] -->|One approach| B["Machine learning: finding patterns in experience"]
    B -->|One family| C["Deep learning: many layers jointly learn to combine clues"]
    C -->|One example| D["A large language model that can draft replies"]
    E["Scale: number of parameters and other computational resources"] -. describes .-> D
```

## Follow one email through the process

Put the teacher's new message on the screen. “Can you change the billing name to the school on the invoice for our last group discount?”

1. **Define the result you need.** All you need is to put the message in “Needs attention” or “Ads.” A beautifully written summary won't retrieve a message filed in the wrong folder.
2. **Try the simplest method first.** The teacher's address isn't on the ads list, so the email stays in the inbox. That happens to be right this time. Doing the same for an unfamiliar seller would let an ad through.
3. **Let examples inform the decision.** Previous messages mentioning “billing name” often needed attention. That could be a clue to keep this one. But if every example containing “discount” was an ad, the system might learn that accidental association too.
4. **Compare the two ways of sorting.** Take real emails you've handled before, cover their original categories, and have the new method sort them. Pay special attention to three kinds of messages: first-time sellers, emails that discuss two different things, and messages that contain only an attachment. Where does each end up? The results tell you whether the more complicated method actually helps.

<a id="mail-exercise"></a>
## Try it yourself · Write your rule on paper

Look only at the first three rows. Give yourself two minutes to write a sorting rule. Then cover the “Actual purpose” column and sort the last three messages one by one. Keep your rule fixed so you can see where the first version goes wrong.

| Email subject | Actual purpose |
|---|---|
| Anniversary sale! Claim a coupon and pick out new books | Ad |
| Please confirm the list for Friday's book club | Needs attention |
| Storewide discount ends this week | Ad |
| Please confirm the discount amount on the invoice | Needs attention |
| A free gift for old friends — click to shop | Ad |
| Friday's event has been rescheduled. Please reply | Needs attention |

If your rule was “file anything mentioning a discount under Ads,” you'll move the fourth message by mistake and miss the fifth ad. If you sorted all six correctly, write another message that would fool your own rule. These six were written for this exercise and can reveal only a few gaps. To evaluate a real product, try messages it has never seen that resemble the ones in your actual inbox.

After the experiment, [turn to Chapter 2 to see how these methods developed](01-02-history.md), or read on to compare the cost of two kinds of mistakes.

## Common misconceptions

“It sounds like a person, so it understands my work.” Take the invoice email and reword it as “This is an invoice, not a discount notice.” Then try another wording with the same meaning that hasn't appeared before. What the system does tells you more than what it says about its intelligence.

“A bigger [model](../../appendix/glossary.md#term-model) will always sort mail better.” Suppose your examples contradict each other. Sometimes the same promotion is labeled an ad and sometimes a to-do. More computing power can't decide which emails the book club wants to keep.

<a id="tradeoffs"></a>
## Going further · Do two misfiled messages cost the same?

Suppose two methods each sort two messages incorrectly out of a hundred practice emails. The first lets through two ads. The second hides two payment notices. They have the same number of correct answers, but missing a payment deadline could cost the recipient half a day to put right. Which is better depends on who bears the cost, where the error occurs, and whether it can be undone. You could put questionable messages in a review folder, record what people ultimately do, and then decide whether they're worth moving automatically.

If you've worked with [models](../../appendix/glossary.md#term-model), there's another detail worth checking. Suppose ten people receive nearly identical emails from the same promotion. Teaching with nine and testing on the tenth may give remarkably good results. To estimate performance on unfamiliar sellers, split the learning and test [examples](../../appendix/glossary.md#term-example) by seller. To estimate next month's performance, split them by time. Those splits answer different product questions. Decide where you want the results to apply before evaluating them. [Hold out whole groups of records](https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-iterators-for-grouped-data) · [Hold out later records by time](https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-of-time-series-data)

## Recap and self-check

When you see a new “smart” product, ask three questions in order. What decision does it promise to make for me? Does it follow human rules or learn from experience? However large the [model](../../appendix/glossary.md#term-model), how can I test it under conditions close to my own?

<details><summary>① I added a rule to my inbox: “Always keep messages from this teacher's email address.” Has the computer learned how to sort mail?</summary>

You gave the inbox a rule. It keeps mail whenever the sender uses that teacher's address. If another teacher sends the same notice from a different address, that rule won't help.
</details>

<details><summary>② A very small multilayer network of the kind described above learns from example emails. Which three concepts apply to it at the same time?</summary>

Getting a computer to judge the purpose of a message is a question in [artificial intelligence](../../appendix/glossary.md#term-ai). The system learns from examples, making it [machine learning](../../appendix/glossary.md#term-machine-learning). Its many layers of learnable computation also make it [deep learning](../../appendix/glossary.md#term-deep-learning). None of that tells you the system is large.
</details>

<details><summary>③ You're worried about missing a payment notice. When testing a new inbox, which folder would you look at first?</summary>

Check the messages that were moved out. Do they include notices you needed to act on? Seeing fewer ads in your inbox tells you that fewer ads are visible. You still need to check whether all the important messages stayed there.
</details>

**Chapter terms** · [Neural network](../../appendix/glossary.md#term-neural-network) · [Artificial intelligence](../../appendix/glossary.md#term-ai) · [Machine learning](../../appendix/glossary.md#term-machine-learning) · [Deep learning](../../appendix/glossary.md#term-deep-learning) · [Large model](../../appendix/glossary.md#term-large-model) · [Parameter](../../appendix/glossary.md#term-parameter)

[Contents](../../README.md) · [Next: From a Rulebook to an Assistant That Can Draft Replies →](01-02-history.md)
