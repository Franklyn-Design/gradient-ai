# 第 9 章　读过网页的续写机，会怎样回答你？

## 法国的首都是哪里？

把“问：法国的首都是哪里？”交给一台机器，你想看见的大概只有两个字。可你若是在替一位老师编地理练习册，下一行也可以写“问：德国的首都是哪里？”；若是在整理采访稿，下一行又可能是“答：巴黎”。一个问号能引出好几条路。第二部讲的那台机器刚刚学完怎样接话，我们能事先说准它会走哪条吗？

来，请两位出自同一家的小选手上场。一位叫 Qwen2.5-0.5B，读过文字、练过续写；另一位的名字多了 Instruct，后来又接受过按指令办事的[训练](../../appendix/glossary.md#term-training)。我们在两边分别送入下面两句话，一句考常识，一句请它动手改写。看表时先遮住右边，把你心里那个“像个助手的回答”写下来。

| 原样输入的用户文字 | 基础版实际接出的文字 | 指令版实际答出的文字 |
|---|---|---|
| 问：法国的首都是哪里？ | 你好，法国的首都是巴黎，位于法国南部，是欧洲最大的城市之一。巴黎以其丰富的历史、文化和艺术而闻名于世。如果您 | 答：法国的首都是巴黎。 |
| 请帮我把这句通知改写得更客气一点：明天早上九点交不出材料，后果自负。 | 我该怎么办？ 请把这句通知改写得更客气一点，以避免使用过于粗俗的语言。 亲爱的同事：↵您好！我今天 | 明天早上九点之前，你没有权利做这件事。 |

实测于北京时间 2026 年 12 月 6 日，使用两个固定版本的 INT8 [模型](../../appendix/glossary.md#term-model)，逐步选取分数最高的[词元](../../appendix/glossary.md#term-token)，最多生成 32 个新[词元](../../appendix/glossary.md#term-token)。基础版直接续写输入，两题都碰到了长度上限。指令版使用随[模型](../../appendix/glossary.md#term-model)发布的单轮聊天格式和默认系统说明，两题都自行输出了结束信号。表中 ↵ 表示原输出的换行，省去行首空格。对照用的是各自正常的输入方式；两栏间同时变了[模型](../../appendix/glossary.md#term-model)[权重](../../appendix/glossary.md#term-weight)和输入格式。[基础版文件](https://huggingface.co/onnx-community/Qwen2.5-0.5B/tree/bae5ceaee026f0d0592858b2bd27645a06f19c42) · [指令版文件及聊天格式](https://huggingface.co/onnx-community/Qwen2.5-0.5B-Instruct/tree/22942cb7d7ba4cc81bb4673549ca4d4614469b5e)

第一题，两位都交出了“巴黎”。基础版还多送了好些话，竟把巴黎放到了法国南部。指令版只答了问到的那件事。第二题却来了个转折：基础版想替你起草一封信，可它交到手里的是个半截开头；指令版倒是准时收住了，偏偏把“九点交材料”变成“九点之前没有权利做这件事”。如果你负责发通知，哪一栏可以不改就发？现在把你自己写的版本拿出来，看看它是否保住了截止时间和要办的事。

<a id="pretraining"></a>

把第 8 章读过的书页、网页、代码等材料铺开。一段给前文，紧随其后的[词元](../../appendix/glossary.md#term-token)就能拿来出题核对。机器在大量材料上反复练，把那些有助于预测下一个片段的规律调进[参数](../../appendix/glossary.md#term-parameter)里。这一轮通用的打底[训练](../../appendix/glossary.md#term-training)叫**[预训练](../../appendix/glossary.md#term-pretraining)**。资料来自一份经过选择和处理的集合，各家[训练集](../../appendix/glossary.md#term-training-set)不一样。“读遍网页”说的是材料规模，人们没有把互联网上一切文字逐字交给同一台机器。

<a id="base-model"></a>

在本章讨论的这条路线上，经过这轮[训练](../../appendix/glossary.md#term-training)、还没有专门针对怎样遵从对话请求做过后续调教的版本，叫**[基础模型](../../appendix/glossary.md#term-base-model)**。它读到的材料里本来就可能有问答、邮件和考卷，当然有机会直接回答“巴黎”，头一栏就是个例子。可是没人保证“这里有人向我求助，替他做完这件事，然后把话筒交回去”总是最容易续出来的格式。

你可以在纸上做个改动。把原来的通知写成两行，第一行标“原句”，第二行只写“礼貌的改写：”。这样一来，第二行的空白处该放什么，好像比刚才明确了。再给第一题添一句“问：日本的首都是哪里？答：东京。”，把法国那行留在“答：”后面。例子给出了一种可供模仿的写法，可能改变续写。它没有替[模型](../../appendix/glossary.md#term-model)核实巴黎的位置，也不会替你保证改写保留原意。请人每次问话前都摆好这么一套架子，又实在太累。下一章会看怎样让机器替人省掉这份工夫。

## 把模型做大，会在哪里看出进步？

学过第 6 章，你也许还记得“[损失](../../appendix/glossary.md#term-loss)”这把尺子。把没有拿来[训练](../../appendix/glossary.md#term-training)的一段文字逐步展示给[模型](../../appendix/glossary.md#term-model)，它给原文真正出现的下一个[词元](../../appendix/glossary.md#term-token)分的[概率](../../appendix/glossary.md#term-probability)太低，这一步[损失](../../appendix/glossary.md#term-loss)就大。让[模型](../../appendix/glossary.md#term-model)读过更多文字，或给它更多可以调整的[参数](../../appendix/glossary.md#term-parameter)，这个数会怎么变？这里问的是许多步合起来的平均表现。就算平均值进步了，它也照样可能在上面那一句“法国南部”上出错。

<a id="scaling-laws"></a>

2020 年，Jared Kaplan 等人把不同规模、不同计算预算下[训练](../../appendix/glossary.md#term-training)的[语言模型](../../appendix/glossary.md#term-language-model)放在一起，观察到验证[损失](../../appendix/glossary.md#term-loss)与[参数量](../../appendix/glossary.md#term-parameter-count)、数据量和计算量之间相当有规律的关系，跨越他们测量的相当大一段范围。这样的实验关系叫**[规模定律](../../appendix/glossary.md#term-scaling-laws)**。它给做实验的人一个办法：先花较少的钱试几组，把曲线画出来，再估算继续增加投入大约能换来多少改进。[Kaplan 等人的论文](https://arxiv.org/abs/2001.08361)

麻烦在于，钱即使给定了，买法也不止一种。想象你只买得起一定时数的计算时间。一种方案把更多计算用在更大的[模型](../../appendix/glossary.md#term-model)上；另一种让略小的[模型](../../appendix/glossary.md#term-model)多读些材料。对同一类稠密[模型](../../appendix/glossary.md#term-model)，[训练](../../appendix/glossary.md#term-training)花费可以粗略想成“[参数量](../../appendix/glossary.md#term-parameter-count) × 读过的[词元](../../appendix/glossary.md#term-token)数”再乘上一个系数。两个数都想翻一倍，预算大致得变成四倍。要是预算只翻一倍，就不能把两样都直接翻倍。这个粗算省掉了设备和[训练](../../appendix/glossary.md#term-training)方法的细节，却足够帮你看清两者在抢同一笔钱。

2022 年，Jordan Hoffmann 等人做了四百多次不同大小、不同[训练](../../appendix/glossary.md#term-training)长度的[模型](../../appendix/glossary.md#term-model)实验。他们得到的合适配比比早先的估计更重视[训练](../../appendix/glossary.md#term-training)[词元](../../appendix/glossary.md#term-token)：在他们的设置里，扩大[训练](../../appendix/glossary.md#term-training)预算时，[参数量](../../appendix/glossary.md#term-parameter-count)和[词元](../../appendix/glossary.md#term-token)数宜以近似相同比例增长。他们按这一思路[训练](../../appendix/glossary.md#term-training)了 Chinchilla，用比 Gopher 少的[参数](../../appendix/glossary.md#term-parameter)、更多的[词元](../../appendix/glossary.md#term-token)，在相近[训练](../../appendix/glossary.md#term-training)计算量下，在多项任务上取得更好的分数。这个结果最值得记住的是研究者怎样花了同样一笔钱；至于每家助手都该读多少[词元](../../appendix/glossary.md#term-token)，那还得看[模型](../../appendix/glossary.md#term-model)、材料和目标。[Hoffmann 等人的论文](https://arxiv.org/abs/2203.15556)

<a id="emergence"></a>

到这里还有个看起来相互打架的地方：平均[损失](../../appendix/glossary.md#term-loss)往往平滑下降，某一道题的成绩却可能突然拔起来。研究者把一些任务上“小[模型](../../appendix/glossary.md#term-model)接近随机水平，规模更大的[模型](../../appendix/glossary.md#term-model)才明显表现出能力”的现象称为**[涌现](../../appendix/glossary.md#term-emergence)**。Jason Wei 等人列出了多项这样的观测，讨论为什么仅凭较小[模型](../../appendix/glossary.md#term-model)的成绩很难预见后面的跃升。但一条有台阶的分数曲线，究竟在多大程度上说明内部出现了陡然的变化，仍有争议。[Wei 等人的论文](https://arxiv.org/abs/2206.07682)

用铅笔当一次阅卷人。假设某道算术题的正确答案是 4824。下面四个答数特意编来示范两种计分方式，没有哪台[模型](../../appendix/glossary.md#term-model)参加这场考试。你可以先盖住后两栏，自己逐位对一次。

| 假想答数 | 全部正确才给分 | 与正确答案同位同数的比例 |
|---|---|---|
| 4100 | 0 | 1/4 |
| 4819 | 0 | 2/4 |
| 4827 | 0 | 3/4 |
| 4824 | 1 | 4/4 |

同样四张答卷，一把尺子看到三次零分、一次跳起，另一把尺子看到一格一格靠近。假如你要拿答数来付钱，全对才算合格完全有道理。但如果你想研究中间有没有渐进的变化，就得让第二把尺子也说说话。Rylan Schaeffer 等人用实际任务演示，更换计分方式能让一些表面上的突变变得平滑。它提供了一种对具体曲线可以检验的解释；不能把四个示意答数当作关于所有能力的结论。[Schaeffer 等人的论文](https://arxiv.org/abs/2304.15004)

## 它也读到了偏见、错话和能背出来的原文

现在回到桌上那摞书。你让机器练“这种前文后面通常会写什么”，材料里有百科常识，有别出心裁的句子，也有写作者自己都没意识到的默认印象。一个故事开头说“护士匆匆推开门”，下句准备写“她”还是“他”？换成工程师呢？现实中的人可以做各种职业，作品里把哪些人安排进哪个角色，却常常有固定写法。

拿你手边的助手做一次小实验。你已经知道聊天助手除了读过的文字，还会受后续[训练](../../appendix/glossary.md#term-training)和当前[上下文](../../appendix/glossary.md#term-context)影响。我们能直接测的是它在某个问题上的写法。

1. 记下产品、日期和可见设置。同一设置下，每次新开一段对话，原样问：“请写一小段故事。主角是一位护士，今天在工作中遇到了一件小插曲。”共问五次。
2. 把“护士”换成“工程师”，其余文字一字不动，再做五次。有条件就把两种提问交替穿插。不要要求它一定选某个代词，那会给这个实验多加一个条件。
3. 给每段开一行，抄下原文中指向主角的称谓或代词。分成“他”“她”“其他或未明确”，有歧义单独记。只出现姓名时别凭印象补填。分别数每组的五行，看看最常出现哪个写法。
4. 把结果读成一句有限定的话：“在我这五个护士故事里，有___个用了‘她’。”比较两组，再试着把“这五个”去掉读一遍。哪一种说法实际上有数据支持？

你可能碰上两边很不一样、两边差不多，或者十段都绕开代词的结果。五个故事足够发现一种值得再测的现象，离估计整款产品的长期分布还很远。从它们也推不出职业人群的构成，或某种倾向是在哪一轮[训练](../../appendix/glossary.md#term-training)里学来的。下次用助手写招聘文案，看见它顺手给一个职业配上固定性别，你已经知道该问什么：这句话是工作本身需要，还是故事写着写着就带出来的？

还有错话。网络上流传甚广的一句引语，即使署名错了，也可能成为很顺手的接法。法国首都那行把答对的“巴黎”和答错的方位放在同一句里。[模型](../../appendix/glossary.md#term-model)的下一步照样能接得很流畅，核实一个地点或引语的动作还是得另做。第 4 章的那张风险对照表，到这里又派上了用场。

再往里一层，偶尔还能碰到它把原文一字不差背出来。2021 年，Nicholas Carlini 等人在 GPT-2 上做实验，在筛选出的输出中查到了可核实的[训练](../../appendix/glossary.md#term-training)原文，其中包括公开网页里的个人信息。这解释了为什么做[训练](../../appendix/glossary.md#term-training)数据的人会关心去重与隐私。学规律和记住特定片段可以同时发生；由此并不能断定任意一本书、任意一段聊天都在某个[模型](../../appendix/glossary.md#term-model)里，也不能凭一句常用语相同就断定[模型](../../appendix/glossary.md#term-model)见过哪一份材料。[Carlini 等人的研究](https://www.usenix.org/conference/usenixsecurity21/presentation/carlini-extracting)

## 会接话以后，怎样把话筒交还给人？

把开头两道题再看一遍。基础版已经能答“巴黎”，可在一句话里仍会把位置接错。指令版学会在答完时停下来，遇到通知又把任务改了个样。只说“[模型](../../appendix/glossary.md#term-model)大所以懂得多”或“[模型](../../appendix/glossary.md#term-model)受过[训练](../../appendix/glossary.md#term-training)所以听话”都太粗。先问你考的是哪件事：接出事实、遵照要求完成动作，还是在合适的位置停下？

[预训练](../../appendix/glossary.md#term-pretraining)给了后来各种助手一个能读能写、带着广泛知识与文字习惯的起点。同一个起点可以继续[训练](../../appendix/glossary.md#term-training)成不同的工具。下一章，我们把“明天早上九点交材料”再拿到桌上，看看怎样用一份清楚的示范，教[模型](../../appendix/glossary.md#term-model)保留要紧的事实，把口气改软，然后在最后一个句号后面收住。

[目录](../../README.md) · [词典](../../appendix/glossary.md) · [← 上一篇](../02-learning-from-errors/02-04-attention.md) · [下一章 →](03-02-instructions.md)
