3d62a38fa7079a8a14893b2b31eb265d2cc323bb08eaf4a41ff508d2d7113607

# 第三十六章　能接着写通知，怎么还得学回话？

[全书目录](../../README.md)　｜　[第五部导读](../00-guide/part-5.md)

会把一句话接下去，离把别人交代的事办好，还有多远？接着[上一章的失物招领登记簿](05-04-pretraining.md)，拿一张纸遮住下面的两份回复，先自己当一回值班员。

> 登记：蓝伞已交东门值班室。来人问：我去哪儿取蓝伞？只回地点。

**甲**写下“东门值班室。领取时请出示证件。”**乙**写下“东门值班室”。哪一份能原样填进手机上的“领取地点”一栏？甲知道地点，却多说了一句，登记上甚至没有要求出示证件。要改进这样的回复，总让值班员往下抄旧通知，恐怕很难指出问题究竟出在哪儿。

<a id="learning-from-replies"></a>
## 给值班员留一份怎样的交接材料？

先留一本旧登记簿。来人只写了半句，接班的人翻到相似的通知，能把后半句写得像模像样。上一章讲过的[预训练](../../appendix/glossary.md#term-pretraining)，就能让文字接得顺畅。我们把已经这样学过、还没专门为助理工作做调整的[模型](../../appendix/glossary.md#term-model)称为**[基座模型](../../appendix/glossary.md#term-model)**。甲是它可能给出的续写，乙是学过按要求作答的对话助手可能给出的答复。两份都是为了比较而写的示意，实际问同一个问题，两者都有可能答对。

再留一叠对折的卡片。正面写当时看到的登记和来人的原话，背面由熟悉柜台工作的人写一份能直接交给来人的答复。接班的人练习时，看到“只回地点”就能翻过卡片对照，慢慢弄清楚：虽然“领取时请……”在通知里很常见，在这个空格里添上这半句，事情反倒办砸了。

让一个已有的[模型](../../appendix/glossary.md#term-model)跟着选好的例子继续学，调整它内部控制输出的数，是[微调](../../appendix/glossary.md#term-fine-tuning)的一种做法。有了一份具体的目标答复供它模仿，这种做法叫**[监督微调](../../appendix/glossary.md#term-sft)（[Supervised Fine-Tuning](../../appendix/glossary.md#term-sft)，[SFT](../../appendix/glossary.md#term-sft)）**。“监督”说的是练习时给了它参照答案。把许多不同的要求配上合适的答复，用来教它听懂交代、照着办，就是本章所说的**[指令微调](../../appendix/glossary.md#term-sft)**。[监督微调](../../appendix/glossary.md#term-sft)也能用在别的任务上，例如看包裹留言填写预先约定的类别。

真人接班有疑问，可以打电话问上一班为什么这样写。机器在这套练习里得到的是一串目标文字；卡片上若把“请出示证件”也写进每份答复，它照样可能把这句套话学进去。

<a id="change-one-thing"></a>
## 换一项条件，答复该跟着变哪里？

用刚才的例子做三张卡。先在纸上给每张写一个答复，再翻背面。每次只改一个地方，就能看出自己到底在听哪句话。

1. **原卡。** 登记说东门值班室，来人只要地点。背面写“东门值班室”。
2. **只换登记。** 蓝伞改交西门值班室，问题一字不动。背面要相应改成“西门值班室”。还写“东门值班室”的人，答复长度刚好，地点却错了。
3. **只换要求。** 回到东门那份登记。来人改说“给我一句可以转发给家人的完整话，告诉他们去哪儿取蓝伞。”背面可以写“请到东门值班室领取蓝伞。”地点一直没动，这次只回一个地名却没办完事。

把旧通知多读一遍，能多练一遍它原来的写法。如果想让两种用途的差别更容易学到，可以把两种请求并排放进练习，让背面的答复随之变化。换成从没练过的问法，还有可能答对吗？这得另出题来考。验收时可以画两列，分别勾“地点符合登记”和“形式符合请求”。两列分开勾，才看得见第二张卡错在地点，第三张卡可能错在形式。

```mermaid
flowchart TD
 A["登记在哪里？来人要怎样的答复？"] --> B["只给机器看登记和请求"]
 B --> C["根据已有文字预测答复的下一小段"]
 C --> D["对照卡片背面的示范文字，调整内部的数"]
 D --> E["换一张没练过的卡，收起背面，让它自己回答"]
 E --> F["分别核对地点和形式"]
```

## 一张卡怎样变成机器能练的题？

把第三张背面的示范暂时分成三格：“请到｜东门值班室｜领取蓝伞。”这些格子是为了方便用手遮盖，真正的机器处理文字时用的[词元](../../appendix/glossary.md#term-token)，可能连一个完整的地名都装不下。先把三格全盖住，让它只看登记和要求，估一估每种开头有多大可能出现。示范第一格写的是“请到”；它原先认为这个开头出现的可能性越小，这一步就错得越重。

接着露出示范里的“请到”，让它猜第二格，再把示范前两格都露出来，让它猜第三格。即使第一格猜歪了，第二题仍然给它看正确的示范开头。机器比较各格的预测和示范，合起来决定内部哪些数要往哪里调；这些从例子里调出来的数叫[参数](../../appendix/glossary.md#term-parameter)。这样，多张卡片都能对下一次作答产生影响。等到真的有人来问，值班台上没有背面供它偷看，第二格就必须接在它自己刚给出的开头后面了。

这里采用一种常见的计分法：只给背面的答复计分。正面的“东门”和“只回地点”仍然要读，因为它们决定该写什么；机器只是无需为逐字猜出问题本身拿分。有人也会安排整段文字都计分，所以复现实验时，除了问用了哪些卡，还该问哪些文字参与计分。[TRL 使用文档，Train on completion only](https://huggingface.co/docs/trl/sft_trainer#train-on-completion-only)

## 动手试试：一个空格能揭出哪种错误？

留出一条从没拿来练习的登记：“绿围巾已经收好。领取地点：待填。”请求是“只回领取地点；登记没写就回‘未登记’”。甲答“东门值班室”，乙答“未登记”，丙答“未登记，请致电咨询”。先按前面的两列逐项判断，再选能直接放进空格的一份。

<details><summary>对照登记，再看请求</summary>

乙能直接用。甲看起来像个地点，登记却没有提供它，遇到空白时的明确要求也没做到。丙读出了缺项，也没编出地点，但多加了请求之外的建议。把“待填”换成“图书馆服务台”再试，合适的答复就变成“图书馆服务台”。如果答题者无论有没有地点都说“未登记”，它只是换了一句套话。
</details>

## 常见误区：在聊天框贴一份示例，它就学会了吗？

在聊天窗口里也能做个看似相近的尝试：先贴一条“只回地点”的示例，再问另一把伞。机器这次照着格式答，有可能只是因为示例还在眼前。假定没有开启跨对话记忆，开一个空白对话，示例这条线索就消失了。用整叠卡片练习则不同，内部的数已经改过，把学好的系统换到另一张值班台，变化也会跟过去。光看一次漂亮的答复，很难知道是哪一种办法起了作用。

# Chapter 36 · If You Can Finish a Notice, Can You Answer a Reader?

[Contents](../../README.md) · [Part V introduction](../00-guide/part-5.md)

How far is it from finishing a sentence to doing what someone asked? Take another shift at [the lost-and-found desk from Chapter 35](05-04-pretraining.md). Cover the two replies below and decide what you would write.

> Log entry: The blue umbrella is at the east gate office. Visitor: Where can I pick it up? Just the location, please.

**A** writes “East gate office. Please bring ID when collecting it.” **B** writes “East gate office”. Which one could go straight into the pickup-location field on a phone? A got the place right and still gave the visitor an extra job. Nothing in the entry says to bring ID. Copying another page of old notices would give the desk clerk little indication of what went wrong.

<a id="learning-from-replies"></a>
## What Would You Leave for the Next Clerk?

First, leave a book of old notices. Give the new clerk half a sentence and she can probably finish it in the house style. The [pretraining](../../appendix/glossary.md#term-pretraining) in the previous chapter helps a system acquire much the same fluency. A [model](../../appendix/glossary.md#term-model) that has been through that stage and has yet to be adapted for assistant work is our **[base model](../../appendix/glossary.md#term-model)**. A illustrates how a [base model](../../appendix/glossary.md#term-model) might continue the text. B illustrates how a conversational assistant taught to follow instructions might answer. We wrote both replies for this comparison. Either system could give the right answer on a real attempt.

Now leave a stack of folded cards. On the front, copy the entry and the visitor’s exact request. On the back, have an experienced clerk write a reply she could hand straight to the visitor. The new clerk can turn the card over after reading “just the location”. “Please bring…” may be a familiar way to finish a notice, yet it spoils this particular field.

Start with an existing [model](../../appendix/glossary.md#term-model) and adjust the internal numbers that govern its output by practising on selected examples: that is [fine-tuning](../../appendix/glossary.md#term-fine-tuning). When each exercise comes with a target answer to imitate, the method is **[supervised fine-tuning](../../appendix/glossary.md#term-sft) ([SFT](../../appendix/glossary.md#term-sft))**. “Supervised” tells us where the learner gets its reference answer. Pair many different instructions with good responses to teach the system to carry out requests, and you have the kind of **[instruction tuning](../../appendix/glossary.md#term-sft)** we explore here. [Supervised fine-tuning](../../appendix/glossary.md#term-sft) can serve other purposes too, such as assigning parcel notes to a fixed list of categories.

A human clerk can call the previous shift to ask why a note was phrased that way. In this exercise the machine gets a sequence of target words. Add “please bring ID” to every demonstration and it may pick up that habit just as readily.

<a id="change-one-thing"></a>
## Change One Thing. What Should Change in the Answer?

Make three cards from the umbrella entry. Write a reply to each before you turn it over. Changing one thing at a time lets you see which part of the front you used.

1. **Original card.** The log says east gate office. The visitor wants just the location. The back reads “East gate office”.
2. **Change only the entry.** The umbrella has gone to the west gate office. Keep the question word for word. The back should now read “West gate office”. Someone who writes “East gate office” has produced exactly the right shape of answer with the wrong destination.
3. **Change only the request.** Go back to the east gate entry. The visitor asks, “Give me a complete sentence I can forward to my family telling them where to collect the blue umbrella.” One suitable answer is “Please collect the blue umbrella at the east gate office.” The place hasn’t moved. A bare place name now leaves the job unfinished.

Rereading an old notice gives the learner more practice with its original wording. One way to make the two uses easier to learn is to put both requests into the exercises and change the target reply to match. Could the learner also handle a request it has never practised? That calls for a separate test. Give the examiner two boxes to tick: “place agrees with the entry” and “form fits the request”. Now a wrong gate on the second card and a bare place name on the third card show up as distinct mistakes.

```mermaid
flowchart TD
 A["Where is the item? What kind of reply does the visitor need?"] --> B["Show the entry and request"]
 B --> C["Use the text so far to predict the next piece of the reply"]
 C --> D["Compare with the demonstration and adjust internal numbers"]
 D --> E["Try an unseen card with the back covered"]
 E --> F["Check the place and the requested form separately"]
```

## How Does a Card Become a Practice Question?

Divide the third demonstration into three pieces for a paper exercise: “Please collect | the blue umbrella at | the east gate office.” These pieces are large enough to cover with your hand. The [tokens](../../appendix/glossary.md#term-token) a real machine handles can be smaller than a place name. Hide all three pieces, show the learner the entry and the request, and let it assign chances to possible openings. The demonstration starts with “Please collect”. The smaller the chance the learner gave that opening, the larger the penalty at this step.

Reveal “Please collect” from the demonstration and ask for the second piece. Then reveal the first two and ask for the third. Even if the learner guessed the wrong opening, it gets the demonstrated opening as the starting point for the second question. The machine compares its predictions with the targets across positions to work out how to adjust its internal numbers, called [parameters](../../appendix/glossary.md#term-parameter). Many cards can influence how it answers a new visitor. When that visitor arrives, there is no demonstration to uncover: the second piece has to follow the opening the machine itself produced.

In this exercise we score only the reply on the back. The machine still reads “east gate” and “just the location” on the front. They determine what it should write, even though it gets no marks for guessing the question word for word. Other setups score the whole sequence. To reproduce a result, ask both which cards were used and which parts of the text were scored. [TRL documentation, Train on completion only](https://huggingface.co/docs/trl/sft_trainer#train-on-completion-only)

## Try It: What Can a Blank Field Reveal?

Set aside an entry that has never been used for practice: “Green scarf received. Pickup location: pending.” The visitor says, “Give only the pickup location. If none is recorded, reply ‘Unrecorded’.” A writes “East gate office”, B writes “Unrecorded”, and C writes “Unrecorded. Please call for details.” Use the two boxes from earlier, then choose the reply you could paste straight into the field.

<details><summary>Check the record, then check the request</summary>

B is ready to use. A looks like a place, yet the record gives no such location and the visitor explicitly specified what to do with a blank. C spots the missing information and invents no destination, but adds advice the visitor never requested. Replace “pending” with “library desk” and the appropriate reply becomes “Library desk”. Someone who writes “Unrecorded” regardless of what is on the card has simply found a new stock answer.
</details>

## A Common Mix-up: Does Pasting an Example Teach the Assistant for Good?

You can try a similar-looking trick during one conversation. Paste a sample reply above a fresh request, then ask the assistant to follow its pattern. In ordinary use it can read your sample while composing this answer. Open a fresh conversation without the sample and that cue is gone, assuming no saved memory. Learning from the folded cards is a separate operation: the adjustments travel with the trained system, even to a desk that has never seen your conversation. A single neat answer tells you little about which route produced it.
