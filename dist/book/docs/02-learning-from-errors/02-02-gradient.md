# 第 6 章　往错得更少的方向挪一小步：梯度

## 在淋浴间里调水温

上一章结尾，我们停在一个悬在半空的问题上。给外卖评论打分时，只有六个词、六个旋钮，拧一个还得挂念它会不会连累另一条评论。到了有几十亿个[参数](../../appendix/glossary.md#term-parameter)的[语言模型](../../appendix/glossary.md#term-language-model)，机器究竟怎么知道每一个旋钮该往哪边拧，一次又该拧多少？

先想一个你在家里做过许多遍的动作。刚打开花洒，水温高了点。你伸手把混水阀朝冷水那一边轻轻拧过去一点，等水温跟上，再试试。还是烫，再往冷水方向拧一点。不小心拧过头，水变凉了，你又往回收一点。

你不需要拆开墙后的热水器，不需要知道管子有多粗、水压是多少，更不用事先画好一张“阀门角度和水温对照表”。只要试着往一边挪一点，你就能感觉这一步让水温更舒服了，还是离想要的水温更远了。

机器没有皮肤。要把这个办法借过去，它先得有一把尺子，能把“我的猜测离目标还有多远”量成一个数。

## 给“错了多少”打一个分

回到外卖评论。上一章里，总分大于零就猜好评，小于或等于零就猜差评。现在设想一条标好“差评”的评论，暂且把它的目标分数定成 −1。甲机器给这条评论打了 +0.1，乙机器打了 +8.5。两家都猜成好评，按对错记成绩都丢了一分。可这两种错，差得挺远。

拿最简单的尺子量一下，甲给的 +0.1 离 −1 差 1.1，乙给的 +8.5 离 −1 差 9.5。如果乙稍稍调整了一下，把 +8.5 降到 +8.1，那段距离就从 9.5 缩成 9.1。它还是没过零那条线，可至少能从新的数字里看出，刚才这一下离目标近了。

<a id="loss-function"></a>
<a id="loss"></a>

这把尺子的计算规则叫**[损失函数](../../appendix/glossary.md#term-loss-function)**，拿它量出来的那个数叫**[损失](../../appendix/glossary.md#term-loss)**。不同任务可以选不同的尺子。这里量的是分数到目标的距离，后面的地形实验会用另一把尺子。只要说“[损失](../../appendix/glossary.md#term-loss)下降了”，就得记着它是哪把尺子、量的是哪批例子。

如果一批有几十条评论，可以把它们各自的[损失](../../appendix/glossary.md#term-loss)加起来取平均。调一个旋钮，也许让一条评论进步、另一条退步；用平均数，就能看这批加起来怎样。真实[训练](../../appendix/glossary.md#term-training)里常常每次只拿一小批例子算，走一步再换一批，省得每挪一次就把全部材料从头读到尾。这也意味着两步之间看到的[损失](../../appendix/glossary.md#term-loss)可能会跳一跳。换了一张卷子，分数本来就不一定接在上一次后面。

## 问问每个旋钮脚下的坡有多陡

只摆两个旋钮，叫它们 x 和 y。为了让你能亲手复算，我们造一座很简单的碗形山谷。把 x 和 5 的差乘以自己，把 y 和 4 的差也乘以自己，两个结果相加，最后再加 5。得到的就是这个位置的[损失](../../appendix/glossary.md#term-loss)。写短一点是：

`损失 = 5 + (x − 5)² + (y − 4)²`

小小的“²”就是把一个数乘以自己。你可以把最后加的 5 看作地图海拔的起算点。两个差都到零，也就是 x = 5、y = 4 时，碗底的读数就是 5。纸上写出谷底，是为了方便检查机器每一步实际走到了哪里。

现在，把 1 号旋钮放在 x = 3，2 号放在 y = 5。[损失](../../appendix/glossary.md#term-loss)是 5 + 4 + 1，正好 10。先只动 1 号，从 3 调到 3.1。重算是 5 + 3.61 + 1，等于 9.61，比原来少 0.39。把 1 号放回 3，再只动 2 号，从 5 调到 5.1。这次是 5 + 4 + 1.21，等于 10.21，多了 0.21。就这两下，你已经试出一个往大调有用，另一个往大调会帮倒忙。

<a id="gradient"></a>

如果把一个旋钮往大拨一丁点，别的都不动，[损失](../../appendix/glossary.md#term-loss)在这个位置往哪个方向变、变得有多快？对每个[参数](../../appendix/glossary.md#term-parameter)各问一次，把同一位置上得到的这些变化率按顺序排起来，就是**[梯度](../../appendix/glossary.md#term-gradient)**。刚才两次试探给了你一段距离上的平均坡度，分别是 −0.39 ÷ 0.1 = −3.9 和 +0.21 ÷ 0.1 = +2.1。步子有宽度，这两个数只是对起点坡度的估计。

在这只碗上，恰好有一个很容易用的精确答案。x 方向的坡度等于 x 与 5 的差的两倍，y 方向的坡度等于 y 与 4 的差的两倍。在 (3, 5) 处，精确的[梯度](../../appendix/glossary.md#term-gradient)便是 (−4, +2)。想体会“估计”和“精确”怎么接得上，可以把试探缩成 0.01。只把 x 改到 3.01，[损失](../../appendix/glossary.md#term-loss)变成 9.9601。下降 0.0399 再除以 0.01，坡度是 −3.99，比刚才的 −3.9 又接近 −4 一点。

<a id="gradient-descent"></a>

[梯度](../../appendix/glossary.md#term-gradient)指向脚下上坡最陡的方向。实际调参时从当前位置沿相反的方向挪，到了新位置再算一次坡度。这样一步步更新，叫作**[梯度下降](../../appendix/glossary.md#term-gradient-descent)**。这就是本书叫 *[Gradient](../../appendix/glossary.md#term-gradient)* 的缘由。它回答的问题挺朴素：手里这么多数，这一刻先往哪边改？

<a id="learning-rate"></a>

还差一个决定。同一个坡度，这一步要迈多大？把[梯度](../../appendix/glossary.md#term-gradient)乘上一个系数，再从旧位置减去这个结果。这个调节更新幅度的系数就叫**[学习率](../../appendix/glossary.md#term-learning-rate)**。

假设[学习率](../../appendix/glossary.md#term-learning-rate)是 0.1，把刚才算好的两个坡度同时用上。1 号的位置变成 3 − 0.1 × (−4)，等于 3.4。2 号的位置变成 5 − 0.1 × 2，等于 4.8。你看，正负号已经替你把方向分开了，而且第一个旋钮挪了 0.4，第二个只挪 0.2。把新位置放回原来那把尺子，[损失](../../appendix/glossary.md#term-loss)是 5 + 2.56 + 0.64，等于 8.20。它往下走了，至于下一步该怎么走，要在 (3.4, 4.8) 重新问坡度。

## 难道每个旋钮真的要试一遍？

刚才只有两个旋钮，你用手试两下还挺轻松。换成几十亿个，难道挪一次之前真得让机器把第一个旋钮单独动一点、重算，再把第二个单独动一点、重算，一直试到天荒地老？

<a id="backpropagation"></a>

对许多层计算串起来的[模型](../../appendix/glossary.md#term-model)，有一种高效的记账办法叫**[反向传播](../../appendix/glossary.md#term-backpropagation)**。先把这一批材料从前往后算一遍，一步的结果交给下一步，最后得到[损失](../../appendix/glossary.md#term-loss)。回过头来沿计算路径往回传，用每一步受到微小改变时的反应，算出前面那些[参数](../../appendix/glossary.md#term-parameter)各自会怎样影响最后的[损失](../../appendix/glossary.md#term-loss)。多条路径都用到同一[参数](../../appendix/glossary.md#term-parameter)时，它们的影响要合起来。这样可以复用已经做过的计算，无须为每个[参数](../../appendix/glossary.md#term-parameter)重新跑一次完整的试探。

[反向传播](../../appendix/glossary.md#term-backpropagation)负责把各个坡度算出来。接下来怎么用这份坡度来改数字，是另外一步。上一节我们用的是最朴素的一种更新式。1986 年，Rumelhart、Hinton 和 Williams 在《Nature》发表的经典论文展示了怎样用[反向传播](../../appendix/glossary.md#term-backpropagation)[训练](../../appendix/glossary.md#term-training)多层网络。此处先记住这笔账的用途，至于怎样逐行求导，可以以后再看。

这时再回淋浴间，会发现刚才的比方只带你走了一段。淋浴间里主要盯着一个把手，感觉的是你自己喜欢的水温。[模型](../../appendix/glossary.md#term-model)里许多旋钮一起影响很多例子，所谓“好一点”取决于人定下什么[损失](../../appendix/glossary.md#term-loss)、送来哪些材料。某一批评论上的坡，未必正好就是全部顾客所处的坡。再想想真实的山地，脚下的下坡路可能把人带进一块小洼地，旁边的山脊那头却还有更低的谷底。甚至在坡度暂时为零的地方，也不能光凭这一点就认定已经到达最低处。

## 动手试一次，三种步长走同一座山谷

<a id="part-two-lab"></a>

拿出刚才那张双旋钮地图，仍从 (3, 5) 出发。用纸画一对横轴 x、纵轴 y，把起点和谷底 (5, 4) 标出来。除了[学习率](../../appendix/glossary.md#term-learning-rate)，其余条件都保持原样。每次可以照着下面这张小抄走。

1. 用**旧**位置算两个坡度：x 方向用 2 × (x − 5)，y 方向用 2 × (y − 4)。
2. 对两个坐标分别做“旧值减去[学习率](../../appendix/glossary.md#term-learning-rate)乘以刚算的坡度”。把新坐标标在纸上。
3. 用新坐标重算[损失](../../appendix/glossary.md#term-loss)。和上一步比较，再回第 1 步。每换一种[学习率](../../appendix/glossary.md#term-learning-rate)，都从 (3, 5) 重新起步。

先把[学习率](../../appendix/glossary.md#term-learning-rate)定为 0.25。第一步 x 走到 4，y 走到 4.5，[损失](../../appendix/glossary.md#term-loss)从 10 降到 6.25。下一步先别看答案，算算看。再把[学习率](../../appendix/glossary.md#term-learning-rate)分别换成 0.01 和 1.1，各走两步。哪一条路走得像在挪脚尖，哪一条会一大步跨过谷底、又往回跳？

<details>
<summary>核对前两步，再看第五步</summary>

| [学习率](../../appendix/glossary.md#term-learning-rate) | 第一步位置 | 第一步[损失](../../appendix/glossary.md#term-loss) | 第二步位置 | 第二步[损失](../../appendix/glossary.md#term-loss) | 第五步[损失](../../appendix/glossary.md#term-loss) |
|---|---|---|---|---|---|
| 0.01 | (3.04, 4.98) | 9.802 | (3.0792, 4.9604) | 9.612 | 9.085 |
| 0.25 | (4, 4.5) | 6.250 | (4.5, 4.25) | 5.313 | 5.005 |
| 1.1 | (7.4, 2.8) | 12.200 | (2.12, 5.44) | 15.368 | 35.959 |

表中[损失](../../appendix/glossary.md#term-loss)四舍五入到三位小数，计算下一步前保留原数。0.01 也在接近谷底，只是走得慢。0.25 每次把每个坐标到谷底的距离缩掉一半。1.1 从谷底一边跳到另一边，每次都比上次离得更远。它在每个起点用的下坡方向都对，是步子跨过了头。

</details>

再留两道题给自己。第一，把[学习率](../../appendix/glossary.md#term-learning-rate)设为 1，从 (3, 5) 走两步。[损失](../../appendix/glossary.md#term-loss)会越来越大，还是另有一种可能？第二，如果告诉你一台机器在最后一批练习评论上[损失](../../appendix/glossary.md#term-loss)很低，这够不够判断它明天能替一家新餐馆分评论？

<details>
<summary>核对你的判断</summary>

[学习率](../../appendix/glossary.md#term-learning-rate)为 1 时，第一步到 (7, 3)，第二步回到 (3, 5)，[损失](../../appendix/glossary.md#term-loss)都是 10。来回跨过谷底，距离可以增大、减小，也可以保持不变，得看步长与这段坡的关系。至于新餐馆，[损失](../../appendix/glossary.md#term-loss)低说明这把尺子在所量的练习材料上读数低。还得用新餐馆有代表性、没拿来调参的评论，核对它到底分对了多少。

</details>

## 梯度再准，能读懂“不难吃”吗？

你每天用的聊天助手，底下的[语言模型](../../appendix/glossary.md#term-language-model)在[训练](../../appendix/glossary.md#term-training)时也经历过这种[循环](../../appendix/glossary.md#term-loop)。取来一批文字，衡量它给目标[词元](../../appendix/glossary.md#term-token)的预测，沿计算路径求出[梯度](../../appendix/glossary.md#term-gradient)，更新[参数](../../appendix/glossary.md#term-parameter)，再换下一批。没有人拿着一本字典替它规定每个词后面该接什么。许许多多次小小的纠错过后，[模型](../../appendix/glossary.md#term-model)给下一个[词元](../../appendix/glossary.md#term-token)打分的方式就变了。

这也留下两个边界。你可以把某一步算得丝毫不差，照样有可能因为[学习率](../../appendix/glossary.md#term-learning-rate)过大，让[损失](../../appendix/glossary.md#term-loss)反而上升。你也可以把给定[模型](../../appendix/glossary.md#term-model)能调的数字都调得很好，仍然被它收到的信息或它能做的运算卡住。

还记得那张外卖考卷吗？“好吃”和“不好吃”在六个旋钮上长得一模一样。假如现在慷慨一点，给“不”也配上自己的分数，把“不好吃”“不难吃”一起拿来考它，单靠逐词相加，这一回能不能全答对？下一章，我们就亲手来试。

## 资料来源

- [《动手学深度学习》中的损失地形与梯度下降](https://d2l.ai/chapter_optimization/gd.html)
- [PyTorch 教程，前向计算与反向求梯度](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html)
- [Rumelhart、Hinton 与 Williams，Learning representations by back-propagating errors，1986](https://doi.org/10.1038/323533a0)
- [Qwen2.5-7B 模型卡，公开参数规模](https://huggingface.co/Qwen/Qwen2.5-7B)

[目录](../../README.md) · [词典](../../appendix/glossary.md) · [← 上一篇](02-01-learning.md) · [下一章 →](02-03-layers.md)
