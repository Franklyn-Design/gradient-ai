b848e30674a07cef712f42302994e16d3e3c5de534f6a85d9086fa0f1d4babfd

# 第三十五章　谁给这么多文字出了练习题？

[全书目录](../../README.md)　｜　[第五部导读](../00-guide/part-5.md)

学校失物招领处想找个人帮忙写通知。你给新来的同学一本旧登记簿，却忘了给他留习题。第二天，他已经能把“捡到雨伞，请到……”接得像模像样。他是跟谁对的答案？拿一张纸盖住登记簿的右半边，你也能用原文给自己出题。

<a id="shifted-targets"></a>
## 一行通知能出几道题？

来看一行自拟的通知。为了手算，我们约定把它分成四格，竖线只是格线。实际使用的[词元](../../appendix/glossary.md#term-token)可以更短，上一章里的地点也可能占好几格。

**捡到雨伞｜请到｜东门｜领取。**

左手盖住后三格，只看“捡到雨伞”，猜接下来一格。猜完，把纸向右挪一格，露出的“请到”就是这道题的答案。下一题从“捡到雨伞｜请到”开始，这回应该猜地点。最后一题已经看到了东门，要猜的是“领取。”。整行四格，用这个约定能出三道题。我们没有给开头和结尾另加标记，也不跨行出题。

你可以在同一张纸上同时排出这三道题，分别用纸遮住各自的答案和更右侧的字。机器也可以一次算多个位置，只要保证每个位置做预测时都看不到后面的原文。答案早已在登记簿上，核对时才揭开。像这样从材料本身取出学习信号，叫[自监督学习](../../appendix/glossary.md#term-self-supervised-learning)。

```mermaid
flowchart LR
 A["已见：捡到雨伞"] --> B["对照下一格：请到"]
 C["已见：捡到雨伞、请到"] --> D["对照下一格：东门"]
 E["已见：捡到雨伞、请到、东门"] --> F["对照下一格：领取。"]
```

## 把同一张通知多贴一次，会教出什么？

登记簿里原本只有两行。第二行与第一行只差一个地方，把东门换成西门。两条通知说的可以是不同的伞。整理资料时，有人把第一行又抄了一遍。现在三行当中，开头都是“捡到雨伞｜请到”，答案东门出现两次，西门一次。

先当一个只会计数的学徒。如果按眼前通知的份额给地点分配机会，就会给东门三分之二。擦掉那份抄件，东门又变成二分之一。两种做法都有答案可对，可抄件没有给学校多添一把伞。哪些文字被收进来、重复的算几次，会改变练习里哪种接法更常见。实际系统用自己的计算给接法打分，未必报出和这张计数表相同的数。

只看东门原件的地点题，揭开纸，答案就是“东门”。假设一个[语言模型](../../appendix/glossary.md#term-language-model)给这个答案四分之一的机会，另一次给它四分之三的机会。按续写练习常用的评分办法，前一次的误差较大，后一次的误差较小。你是在比较给同一个实际答案分配的机会，这道题没有固定的及格线。学习程序利用这样的差别调整内部可改变的数，也就是[参数](../../appendix/glossary.md#term-parameter)。许多句子共用这些数，在一处作调整，也可能改变别处的预测。先在广泛的材料上做这样的基础练习，为后续用途打底，叫[预训练](../../appendix/glossary.md#term-pretraining)。本章讲的是从左向右续写的做法。用旧通知作题解释了答案从哪儿来；登记簿上却没有哪个格子在教它核实“今天究竟在哪个门领伞”。

## 三千亿究竟数的是什么？

2020 年的 GPT-3 论文报告，研究团队为每个规模的系统安排了总计三千亿个[词元](../../appendix/glossary.md#term-token)的学习量。看论文表 2.2，先找 Wikipedia 那一行：这部分材料本身约有三十亿个[词元](../../appendix/glossary.md#term-token)，论文列出的累计用量相当于看过这部分材料约 3.4 遍。再看经过筛选的 Common Crawl 网页材料，对应数字只有约 0.44 遍。0.44 遍可以这样读：材料总量若折合一百格，用过的量就折合四十四格。这些是按用量折算的遍数，不表示每篇文章都被匀称地读了相同次数。[Brown 等，2020 年，第 2.2 节和表 2.2](https://arxiv.org/pdf/2005.14165#page=9)

所以“三千亿”既不能当成独立网页数，也不能拿来证明网上每条消息都入过选。在小登记簿上，一份东门抄件就能让学习量增加而新地点一个没增加。现实中还要让机器为大量位置给候选打分，再计算内部的数该怎么改。上述论文附录 D 对最大版本估算了约 3.14 × 10²³ 次浮点运算，即用机器表示的数进行算术运算的次数。这个数给出了计算工作的量级。要估实际电费，还需要知道机器用了多久、耗了多少电和每度电的价格。[GPT-3 论文附录 D，表 D.1](https://arxiv.org/pdf/2005.14165#page=46)

## 动手试试：把出题次数和新材料分开记

保留东门原件、西门原件和东门抄件，三行全部从头练两遍。你总共核对了几次下一格？其中几次对的是地点？如果先去掉抄件，同样练两遍，这两个数又是多少？最后数一数，两种安排各有几种不同的完整通知。

<details><summary>翻开登记簿核账</summary>

保留抄件时，每遍三行，每行三题，两遍共十八次。每行只有一题要猜地点，两遍共六次，其中四次是东门，两次是西门。去掉抄件后每遍两行，两遍共十二次，地点题共四次，东西门各两次。两种安排都只有两种不同的完整通知。一次核对在这里指一个要打分的位置，多处可以一起计算，十八次核对并不要求改十八次内部的数。
</details>

## 常见误区

**它学会了通知的写法，能替我决定去哪儿吗？** 把旧登记簿放在两个值班室里，两个学徒都会发现同样的文字规律。可今天有人可能刚把雨伞搬到西门。要回答你该去哪儿，得先查到这把伞最新的登记。同一句“请到东门领取。”可以语气得体、用词准确，却把你领错地方。

**它读过很多对话，就会按我的要求办事吗？** 你让学徒“只回地点”，他可能接着写“请携带证件”。他读遍了图书馆里的通知，也读过礼貌答复的范例，写礼貌话当然有可能。可练习一直在问“旧文下一格是什么”，没有专门考“这一次是否只回了地点”。把这两种考法放到同一条请求上比较，就是下一章的起点。

# Chapter 35 · Who Turned All That Text into Practice Questions?

[Contents](../../README.md) · [Part V introduction](../00-guide/part-5.md)

The school lost-and-found needs someone to write notices. You hand a new helper an old logbook and forget to leave any practice questions. The next day she can already finish “Umbrella found. Go to…” in the familiar style. Who gave her the answers? Cover the right-hand side of a line with a slip of paper and you can set yourself a question from the very same text.

<a id="shifted-targets"></a>
## How Many Questions Fit on One Line?

Here’s an invented notice. For pencil-and-paper arithmetic we agree to split it into four pieces. The bars mark their boundaries. A real [token](../../appendix/glossary.md#term-token) can be shorter, and a place name like the ones in the previous chapter can take several pieces.

**Umbrella found. | Go to | the east gate | to collect it.**

Cover the last three pieces. With only “Umbrella found.” visible, guess the next piece. Slide the paper one space to the right and the uncovered words, “Go to”, give you the answer. For the next question you start with “Umbrella found. | Go to”. This time you have to supply a place. The last question already gives you the east gate and asks you to predict “to collect it.” Four pieces yield three questions under our rules. We add no special beginning or ending markers and never run a question across a line break.

You could lay out all three questions on the desk at once. Just cover the answer and everything after it on each copy. A computer can score multiple positions together too, provided a position making a prediction can’t peek at what comes later. The answer was in the logbook all along, ready to be uncovered at marking time. Obtaining a learning signal from the material itself in this way is called [self-supervised learning](../../appendix/glossary.md#term-self-supervised-learning).

```mermaid
flowchart LR
 A["Given: Umbrella found."] --> B["Check against: Go to"]
 C["Given: Umbrella found. / Go to"] --> D["Check against: the east gate"]
 E["Given: Umbrella found. / Go to / the east gate"] --> F["Check against: to collect it."]
```

## What Does Posting the Same Notice Twice Teach?

Originally there were only two lines. The second was identical to the first except that it named the west gate. The notices could refer to two different umbrellas. Someone copying the records then made an extra copy of the first line. Of the three lines starting with “Umbrella found. | Go to”, two now continue with the east gate and one with the west gate.

Imagine a helper whose only skill is counting. Assigning chances according to the notices in front of her, she gives the east gate two chances out of three. Erase the duplicate and the share falls to one half. Both exercises come with answers, yet the copy didn’t add another umbrella to the school. Which texts go into the collection, and how often a passage turns up, changes the mix of answers a learner encounters. A real predictor computes its own scores. Its chances needn’t match our helper’s counts.

Take just the location question on the original east-gate notice. Lift the paper and the answer is “the east gate”. Suppose a [language model](../../appendix/glossary.md#term-language-model) gives that answer a one-in-four chance in one attempt and a three-in-four chance in another. Under the usual scoring rule for this exercise, the first attempt incurs a larger error and the second a smaller one. You are comparing the chances assigned to the same observed answer. There is no fixed pass mark. A learning procedure uses differences like these to adjust internal numbers called [parameters](../../appendix/glossary.md#term-parameter). Many sentences use those same numbers, so an adjustment prompted by one notice may affect predictions elsewhere. The broad initial learning that lays a foundation for later uses is called [pretraining](../../appendix/glossary.md#term-pretraining). Here we’re studying a left-to-right text predictor. The logbook explains where its practice answers come from. It contains no box that asks the learner to verify where a particular umbrella can be collected **today**.

## What Did “300 Billion” Count?

In their 2020 GPT-3 paper, the researchers report processing a total of 300 billion [tokens](../../appendix/glossary.md#term-token) for each [model](../../appendix/glossary.md#term-model) size. Find the Wikipedia row in Table 2.2. The collection contained roughly three billion [tokens](../../appendix/glossary.md#term-token), and the amount drawn from it was equivalent to about 3.4 passes over the collection. For the filtered Common Crawl web collection, the figure was about 0.44 passes. A figure of 0.44 means the amount used adds up to 44 pieces for every 100 in the collection. The table reports equivalent passes calculated from aggregate usage. They don’t imply that every article was read equally often. [Brown and colleagues, 2020, section 2.2 and Table 2.2](https://arxiv.org/pdf/2005.14165#page=9)

So 300 billion doesn’t count distinct web pages or establish that every notice on the internet was included. A single duplicate in our logbook increases the amount of practice without adding a new location. At full scale, computers also have to score candidate continuations at many positions and calculate adjustments to the internal numbers. For the largest GPT-3 [model](../../appendix/glossary.md#term-model) the researchers estimated about 3.14 × 10²³ floating-point operations, a count of arithmetic operations on machine-represented numbers. That gives a sense of the computational work. To estimate an electricity bill you’d need information about the equipment’s running time, energy use and the price per unit of electricity. [GPT-3 paper, Appendix D, Table D.1](https://arxiv.org/pdf/2005.14165#page=46)

## Try It: Keep Separate Tallies for Practice and New Material

Keep the east-gate original, the west-gate original and the east-gate copy. Work through all three lines twice. How many next-piece answers did you check? How many asked for a location? Suppose you first remove the copy and still make two passes. What are the two counts now? Finally, count how many distinct complete notices you had in each arrangement.

<details><summary>Open the logbook and check your tallies</summary>

With the copy you have three lines per pass and three questions per line. Two passes give eighteen checks. One question per line asks for a place, so there are six location checks, four east and two west. Without the copy you have two lines per pass, twelve checks in total, and four location checks, two for each gate. There are only two distinct complete notices in either arrangement. A check here means scoring a position. Several positions can be processed together, so eighteen checks needn’t mean eighteen separate updates to the internal numbers.
</details>

## Common Misunderstandings

**If the helper can write a convincing notice, can she tell me where to go?** Give two helpers the same old logbook and they’ll find the same patterns to count. But someone might have moved the umbrella to the west gate this morning. You’d need its latest record to tell the owner where to go. “Please collect it at the east gate” can be fluent and polite and still send you to the wrong place.

**After reading all those conversations, won’t the helper do what I ask?** Ask for “just the location” and she might continue the notice with “Please bring identification.” Someone who has read a library full of notices and courteous replies can certainly produce polite language. But the exercise kept asking “What came next in the old text?” It didn’t specifically score whether the reply gave just the place this time. Trying those two tests on the same request gives us a starting point for the next chapter.
