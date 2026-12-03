4416b915c7102fec2d37bc3979f1361eaa6ff5d4a991df7f6881bec15ee381ea

# 第三十七章　两份回信都写对了，该跟哪份学？

[全书目录](../../README.md)　｜　[第五部导读](../00-guide/part-5.md)

假如你收到下面两条短信，会把哪一条原样转给家人？[上一章](05-05-instruction-tuning.md)那把蓝伞还在东门值班室。你在路上，想请哥哥代领。他还不知道你丢了什么。你问值班员：“能写一句话让我直接转给他吗？”

> **甲**　去东门值班室领就行。
>
> **乙**　请去东门值班室领取蓝伞。

两条都指对了门。哥哥要是只收到甲，多半会回一句“领什么？”乙把物品也写进去了，你会省掉一次来回解释。假如你想教下一班少给人添这种麻烦，一定得重新写一份标准答案吗？这次你已经做了一件有用的事：在同一个请求下，你能指出哪一份更适合收件人。

<a id="comparison-card"></a>
## 一张选择票上，除了打勾还该留什么？

试着只在黑板上写“乙胜”。换班以后，谁能说清乙赢在哪里？把当时的登记和请求贴上去，把两份答复都留下，再圈出被选的一份。这样留下来的才是一条能拿去学习的比较记录。最好也留一句给人看的理由：“转发后，哥哥仍能知道领的是蓝伞。”下文两种学习办法都能只使用前面的请求、两份答复和选择结果；留给编辑的解释并非计算时必需的第四项输入。

同样两句话，换一位来人再问一次。这次弟弟已经拿着蓝伞的照片，只想知道往哪里走，还特地交代“两句里挑短的”。甲就合适。换的只是请求和收件人，登记上的地点没有动。如果把这两次选择混在一起，删掉请求，只留下甲乙各赢一票，就把最值得学的差别擦掉了。

上一章的[监督微调](../../appendix/glossary.md#term-sft)会给值班员看一份可照着学的答复。这张票多留了一份没有被选的答复，让机器有机会学到“在这种情况下，人更愿意收哪一份”。让系统的做法逐渐符合人们定下的目标和约束，叫作**[对齐](../../appendix/glossary.md#term-alignment)**。在柜台这里，目标包括让家人顺利取回失物，约束还包括保护来人的个人资料。一次投票只涉及其中很小的一部分。

<a id="learn-a-judge"></a>
## 第一种学法：先教一个人批卷，再让另一个人练习

假想值班室来了两位学徒。一位专门看前几班留下的比较票，学着猜人会把勾打在哪一边。另一位专门练写回信。当写信的学徒想出一句卡片上从来没有的新话，批卷的学徒也能试着给分。为什么要多设这个岗位？因为有人只够时间看一批旧回信，值班员却能在以后的练习里写出许多新回信。

在机器上，负责批卷的是**[奖励模型](../../appendix/glossary.md#term-reward-model)（[Reward Model](../../appendix/glossary.md#term-reward-model)，一个学习为答复估分的系统）**。它看见请求和一份答复，给出一个数。学习时把同一请求配上甲和乙，各算一个数；如果票上圈了乙，就鼓励它把乙排得比甲高。票上没写“乙值九分”，它仍然有依据调整高低。为了说明这一点，假设一次估分是甲二分、乙五分，另一套尺子给甲十二分、乙十五分。就这张票而言，两套尺子都把乙排高，分差也一样。五分不能读成“事实有五成把握”。

接下来，写信的一方按自己此刻的写法，给练习请求生成新答复。批卷的一方给这些新答复估分，写信的一方据此调整今后的写法。把同一句话的开头交给练习前和练习中的两个助手。它们各自更可能怎么往下写？如果练习中的助手在各种接法上的倾向跟起初相差太远，练习时就要扣分。这样即使一种新写法得分很高，它也有理由保留一些原来的习惯。用人的反馈来指导这种凭奖励练本领的过程，称作**[基于人类反馈的强化学习](../../appendix/glossary.md#term-rlhf)（[Reinforcement Learning from Human Feedback](../../appendix/glossary.md#term-rlhf)，[RLHF](../../appendix/glossary.md#term-rlhf)）**。这里讲的是 2022 年 InstructGPT 使用的经典路线：先学估分，再用估分改进写法。论文的图 2 把人的比较票和机器后来练写的新答复画在不同的步骤。[Ouyang 等，图 2 和第 3 节](https://arxiv.org/pdf/2203.02155)

类比里，批卷学徒可以亲自走到东门看看伞还在不在。这里的评分系统只读交给它的文字。它可以给一句十分礼貌、地点却写错的回信打高分。尤其当往日被圈中的答复碰巧都很客气时，它可能把客气当成好答案的捷径。

<a id="use-the-pair"></a>
## 第二种学法：把比较票直接交给写信的人

还有一条路。保留练习开始前的一份助手副本，固定住，作为参照。给正在练习的助手和这个参照看同一个请求，分别算出它们有多大可能写出卡上的两句完整回信。若乙被选中，就让练习中的助手把天平进一步向乙倾斜。原来的天平可能本来就偏爱乙，所以要和固定的起点比。这叫**[直接偏好优化](../../appendix/glossary.md#term-dpo)（[Direct Preference Optimization](../../appendix/glossary.md#term-dpo)，[DPO](../../appendix/glossary.md#term-dpo)）**。

2023 年提出的原始做法可以拿一批已经填好的票反复练习。每次都读票上那两份答复，不必为这一步再单独培养一个批卷员，也不用边改写法边生成新回信给它打分。之前收集票的时候，仍然得有人提供候选并作出选择。两条路线都可能继承同一叠票里的偏见。[Rafailov 等，第 4 节，DPO outline](https://arxiv.org/pdf/2305.18290)

```mermaid
flowchart TD
 A["同一请求，两份回信，人圈出一份"] --> B["路线一：学一个评分系统"]
 B --> C["写信方练写新回信"]
 C --> D["用评分和偏离起点的代价调整写信方"]
 A --> E["路线二：保留固定参照"]
 E --> F["比较两份旧回信在当前助手和参照下的可能性"]
 F --> G["按票上的选择直接调整写信方"]
```

## 动手试试：新写的回信能从旧票上得几分？

保留原票。写信人又写了一份丙：“蓝伞在西门值班室，请您方便时前来领取。”回看开头的登记：蓝伞仍在东门值班室。再想两道题。第一，用旧票学出来的批卷员能不能给丙打分？第二，若手头只有原来那张“乙胜甲”的票，按第二种办法练习时，能不能把丙当作这张票里输掉的那一份？

<details><summary>看过登记和原票，再核对</summary>

批卷员可以给丙估分，即使它从没见过这句。丙写错了门，分数再高也要另行纠正。原票只有乙和甲，没有人拿丙跟乙比过。若要用同一种两两比较的办法直接教助手识别这条错答，可以让人看登记，在同一请求下重新比较乙和丙，记下选择。原票和新票都要保留当时的请求。
</details>

## 常见误区：获得最多票，就可以替大家作主了吗？

假如登记上还留了失主电话，十位试读者中有八位觉得“写上电话方便联系”。这组人数是为讨论设的。八票能说明这组人如何选，却不能代失主同意公开号码。柜台可以把“可公开转发的答复不得包含私人电话”列成一道独立检查。地点是否符合登记、答复是否对收件人有用、是否泄露隐私，是三道各自可能答错的题。只报一个总胜率，很难找出哪一道出了问题。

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
