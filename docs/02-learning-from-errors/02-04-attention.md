# 第 8 章　答案就在下一页：让文字自己给自己出题

## 一篇普通新闻，怎样变成十几道练习题

上一章结尾，我们凑齐了多层[神经网络](../../appendix/glossary.md#term-neural-network)、[梯度](../../appendix/glossary.md#term-gradient)和[向量](../../appendix/glossary.md#term-vector)，却被两道难题挡住了门。如果每份材料都要请人标出“好评”还是“差评”，去哪里找够学整门语言的练习题？就算有了题库，网络又怎样把前面很远的一处线索拿到眼前来用？

先解第一道。找一张纸，遮住新闻的后半段，只露出下面这句的开头。为做实验，我们自己写一条天气消息：“据气象部门预报，受冷空气影响，明天清晨起我市气温将大幅下降，市民外出时请注意添衣。”

把纸遮到“气温将”后面。你也许猜“明显降低”，也许猜“大幅下降”。你不需要再去请人给这道题编一个答案，原作者接着写了什么，纸下面已经印好了。现在揭开“大幅”，再问“下面接什么？”这一次，接“下降”比上次更有把握了。把纸继续往右推，读到“市民外出时请”，眼前又多了一道新题。

为了方便用手遮，表里把几个可读的词组分别当一格。这是教学分组。真的练[模型](../../appendix/glossary.md#term-model)时，每一格要换成第 3 章介绍的[分词器](../../appendix/glossary.md#term-tokenizer)切出来的一个[词元](../../appendix/glossary.md#term-token)；“注意添衣”未必刚好一格。

| 你能看见的前文末尾 | 这一回纸下面实际写了什么 | 揭开后，下一题增加什么前文 |
|---|---|---|
| ……我市气温将 | 大幅 | ……我市气温将大幅 |
| ……我市气温将大幅 | 下降 | ……我市气温将大幅下降 |
| ……市民外出时请 | 注意 | ……市民外出时请注意 |

留心“实际写了什么”这几个字。假如一位编辑把原句改成“显著降低”，天气预报仍然说得通，[训练](../../appendix/glossary.md#term-training)这一行时用来核对的答案却换了。作者选用的措辞给出了这一次的目标。这一格的[损失](../../appendix/glossary.md#term-loss)更低，说明给原文的[概率](../../appendix/glossary.md#term-probability)更高，不能反过来证明第二天真的降温。

第 5 章请人从外面给评论贴上“好评／差评”，如今只要把一条[词元](../../appendix/glossary.md#term-token)序列抄成上下两行，并把下面一行错开一格。试试只写 A、B、C、D 四个[词元](../../appendix/glossary.md#term-token)。上面排 A、B、C，下面对应 B、C、D。第一问只准看 A，第二问可看 A、B，第三问可看 A、B、C。在不额外添加开头和结尾标记的情况下，二十个[词元](../../appendix/glossary.md#term-token)就这样给出十九对“前文及其下一[词元](../../appendix/glossary.md#term-token)”。各题可以共用一份原文。

第 6 章那套纠错手段仍然用得上。[模型](../../appendix/glossary.md#term-model)在每个可用位置算出下一[词元](../../appendix/glossary.md#term-token)的[概率分布](../../appendix/glossary.md#term-probability-distribution)。原文编号得到的[概率](../../appendix/glossary.md#term-probability)越小，这个位置的[损失](../../appendix/glossary.md#term-loss)越大。譬如原文写的是“下降”，两套分布分别给它 0.4 和 0.1，第二套在这一格扣分较重。即使两套排第一的恰好都是“上升”，扣分照样不同。算法用的是整份分布给目标留了多少[概率](../../appendix/glossary.md#term-probability)，无须先抽出一个词，再按猜出的词与原词听起来像不像来判分。

<a id="self-supervision"></a>

把许多位置、许多段落的[损失](../../appendix/glossary.md#term-loss)汇总，借[反向传播](../../appendix/glossary.md#term-backpropagation)算出[梯度](../../appendix/glossary.md#term-gradient)，再更新[参数](../../appendix/glossary.md#term-parameter)。**从材料本身取出一部分作为[训练](../../appendix/glossary.md#term-training)目标**，这套做法叫作**[自监督学习](../../appendix/glossary.md#term-self-supervised-learning)**。目标由人设计，原文往后挪一格，就能自动供给每一位置的答案。搜集适用材料、识别重复和低质量内容等工作仍然要做，只是省去了请人给每一格重新标注。

这下，大得多的一批材料派上了用场。诗句里的下一个字、说明书里的下一步、气象报道里的转折、合同里再次出现的人名，都可以提供纠错信号。要把平均[损失](../../appendix/glossary.md#term-loss)压下来，记住某个名句有时管用，学会什么东西能“下降”、什么陈述通常跟着“但是”，又能用在更多地方。反复出现的事实联系也可能被学进去。一段录入时就写错的材料，同样能提供与原文吻合的答案。这道[训练](../../appendix/glossary.md#term-training)题本身没带事实核验。

## 把远处的线索拉到眼前

再来看第二道难题：“小明把钥匙交给了妈妈，因为她明天要早起。”读到“她”，最近的是“因为”，能帮助你理解她指谁的词却在更早的地方。租房合同也有类似难点。最后一页写“乙方应承担上述费用”，两段之前才说哪一方是乙方、哪些项目记在哪个人头上。在眼前选下一个片段时，光盯着最后几个字，能用到的线索就太少了。

有一类较早的网络处理文字时，会把前面读到的信息先汇成一份中间状态，再传给下一个位置。若想从第 2 个位置把一条线索传到第 50 个，沿途要经过许多次更新。它可能保留得很好，也可能被后来更强的线索盖过去。并且某个位置要用到上个位置刚算出的结果，这条链上的计算要排队。能不能给相隔很远的两个位置铺一条更短的路？

想象在纸上把当前读到的词圈起来。在这个位置上，给允许看到的各个位置各分一份比例，合起来等于一。把那些位置准备传来的数按照比例乘好，再加在一起，当前位置就拿到了混合后的信息。如果眼前那份计算给相隔十格的某处多分了一些，十格外的那部分数就能直接参与这次合计。到了下个位置，输入换了，分配比例也可以重新算。

<a id="attention"></a>

这种按当前位置和可见位置的表示算出一组比例、再按比例汇合信息的机制，叫作**[注意力](../../appendix/glossary.md#term-attention)**。这里的“注意”是一道算术。某个位置占六成，意思是它传来的数在这次汇总里乘以 0.6。光凭这个数看不出[模型](../../appendix/glossary.md#term-model)主观上在想什么，也不能断定最后那一句话有六成原因来自这个词。

第 7 章给“苹果”配过一行固定的起始[向量](../../appendix/glossary.md#term-vector)。拿“果农把苹果装进纸箱”和“新品发布会上展示了苹果手机”来比。在读到各自的“苹果”时，较早出现的“果农”和“发布会”分别可以贡献线索；后一处“手机”此刻还没读到。等真的来到“手机”位置，“苹果”已经是它可以使用的前文了。用手挡住纸上右半边，每一处的先后关系一目了然。

<a id="transformer"></a>

把这样的[注意力](../../appendix/glossary.md#term-attention)运算同逐位置的多层计算、把信号继续向上传的连接等组合起来，就是**[Transformer 架构](../../appendix/glossary.md#term-transformer)**的基本思路。很多逐[词元](../../appendix/glossary.md#term-token)续写的[语言模型](../../appendix/glossary.md#term-language-model)都采用了它的变体。对我们讨论的这种续写[模型](../../appendix/glossary.md#term-model)，各位置在算的时候可以使用它自己和允许看到的较早位置，不能偷看自己要预测的下一个[词元](../../appendix/glossary.md#term-token)。实际[模型](../../appendix/glossary.md#term-model)能使用多远、哪些位置可以直接连通，取决于具体设计和可用的前文长度。

这个限制没有妨碍[训练](../../appendix/glossary.md#term-training)时在显卡上并排出很多题，因为那张新闻纸已经写完了。可以在同一层同时处理一段话里的各处，各处都挡住自己的右边。第 5 个位置和第 50 个位置各有各的遮挡线。等这一层算好，再算下一层，把许多位置的[损失](../../appendix/glossary.md#term-loss)汇总起来更新[参数](../../appendix/glossary.md#term-parameter)。换成现场续写，第 51 个[词元](../../appendix/glossary.md#term-token)还没选出来，第 52 个究竟要接在哪段前文之后也就没定下来。[训练](../../appendix/glossary.md#term-training)能并行计算已给材料的多个位置，普通逐步生成仍有先后依赖。

> **2017 年那篇论文，最初是在解决什么题？**
>
> Ashish Vaswani 等八位作者在 2017 年发表《[Attention](../../appendix/glossary.md#term-attention) Is All You Need》，提出 [Transformer](../../appendix/glossary.md#term-transformer)。原论文做的是英语到德语、英语到法语的机器翻译。研究者展示了不用原来那条逐位置传递状态的计算链，也能获得出色的翻译结果，并改善[训练](../../appendix/glossary.md#term-training)的并行性。论文里的网络还包括逐位置的计算等组成部分。如今用来接着写文字的是这一架构的后续发展，一个聊天窗口与当初的翻译系统并不长得一模一样。

## 动手试一次：画出现在可以借用的线索

<a id="try-attention"></a>

<a id="part-two-lab"></a>

把“小明把钥匙交给了妈妈，因为她明天要早起。”写在纸上。我们要画两张小图。先把手指按在“她”上，盖住右边；再往回，按在“钥匙”上，仍旧盖住右边。两次都读同一句话，可供参考的位置却已经不同了。

下面是**教学示意**。为了能在一张纸上画完，我们把文字按人读得懂的片段分组，把没有列名的所有可见位置归在“其他”一栏。表中比例由编者给定，没有读取任何真实[模型](../../appendix/glossary.md#term-model)的内部[权重](../../appendix/glossary.md#term-weight)。每一行表示一次独立的[权重](../../appendix/glossary.md#term-weight)分配。

| 当前停在哪儿 | 小明 | 钥匙 | 妈妈 | 其他可见位置 | 合计 |
|---|---:|---:|---:|---:|---:|
| 她 | 10% | 10% | 60% | 20% | 100% |
| 钥匙 | 30% | 50% | 0%（还没读到） | 20% | 100% |

1. 从“她”向前三栏各画一条线，按百分数决定线条粗细。“她”那一组里还包括正在处理的位置本身，并在“其他”这一栏里。最粗的线指向谁？有哪条跨过了不止一个字？
2. 把当前点换到“钥匙”。“妈妈”这一栏为什么为零？若把它改成 20%，即使从别处扣掉同样的 20% 让总数保持一百，也会违反哪一条规矩？
3. 光画线还没真正计算。假设这一次只传一格数，小明传 1，钥匙传 4，妈妈传 10，其他可见位置传来的数在本题都取 0。分别算两行的混合结果。最后把“她”这行“妈妈”的 20 个百分点移给“钥匙”，其余不动，再算一次。

先核对第一行：`0.1 × 1 + 0.1 × 4 + 0.6 × 10 = 6.5`。第二行只能用到眼前的东西：`0.3 × 1 + 0.5 × 4 = 2.3`。改过的第一行是 `0.1 × 1 + 0.3 × 4 + 0.4 × 10 = 5.3`。你拿走了原本分给数值 10 的一部分，交给数值 4，合计就变小了。纸上的结果还告诉你，仅知道线粗并不够，沿这根线送过来的数也参与决定输出。

真实网络传的是一串数，许多不同的计算路径、许多层共同影响结果。这个练习说明，远处信息可以怎样在可见范围内按[权重](../../appendix/glossary.md#term-weight)参加眼前的加法。它没有证明某个真实[模型](../../appendix/glossary.md#term-model)在这句话里一定给“妈妈”六成，更没有证明一条粗线就足以使答案正确。哪怕读者猜对了“她”指谁，真实[模型](../../appendix/glossary.md#term-model)最后续写时怎样利用这条线索，仍是另一个要查的问题。

## 边界检查点二：聊天时，究竟什么在变

从第 5 章一路走到这里，我们看到的是一台[语言模型](../../appendix/glossary.md#term-language-model)怎样练成。[训练](../../appendix/glossary.md#term-training)时，一批材料经过网络，产生[损失](../../appendix/glossary.md#term-loss)；往回算出[梯度](../../appendix/glossary.md#term-gradient)，许多[参数](../../appendix/glossary.md#term-parameter)随之更新。刚开始处理不好的“她”和“妈妈”，以后可能处理得好一些。现在设想[训练](../../appendix/glossary.md#term-training)告一段落，把这一版[模型](../../appendix/glossary.md#term-model)交到你手里，你打开聊天窗口，告诉它一件它以前不可能知道的小事。

<a id="inference"></a>

**使用已经[训练](../../appendix/glossary.md#term-training)好的[模型](../../appendix/glossary.md#term-model)来处理输入、算出输出，叫作[推理](../../appendix/glossary.md#term-inference)。** 工程里的英文是 *[inference](../../appendix/glossary.md#term-inference)*。这个词和日常汉语里的“逻辑[推理](../../appendix/glossary.md#term-inference)”容易撞车。让助手给橘猫起名字、把一句话翻成英文、接着写天气报道，都算在做这里的[推理](../../appendix/glossary.md#term-inference)。它是否在一步步解一道逻辑题，是另一个问题。

| 比什么 | [训练](../../appendix/glossary.md#term-training) | 通常的聊天[推理](../../appendix/glossary.md#term-inference) |
|---|---|---|
| 这一趟的任务 | 用已知目标改善[参数](../../appendix/glossary.md#term-parameter) | 在给定输入和现有[参数](../../appendix/glossary.md#term-parameter)下给结果 |
| 需要做哪些计算 | 计算预测和[损失](../../appendix/glossary.md#term-loss)，[反向传播](../../appendix/glossary.md#term-backpropagation)，在更新步改动[参数](../../appendix/glossary.md#term-parameter) | 计算输出，接着生成时把已选[词元](../../appendix/glossary.md#term-token)接回前文 |
| 变的是什么 | 供[训练](../../appendix/glossary.md#term-training)的一批批数据、中间结果，以及被更新的[参数](../../appendix/glossary.md#term-parameter) | 输入、刚生成的[词元](../../appendix/glossary.md#term-token)、中间状态和下一步的分布 |
| 可观察到什么 | 可比较更新前后的[损失](../../appendix/glossary.md#term-loss)和新例子上的表现 | 改一句前文，回答可能立刻跟着变 |

不妨做个思想实验。上午你告诉某款助手：“做个假设，在这段小故事里，纯水在一个标准大气压下 50 摄氏度就沸腾。”它可能顺着设定往下讲。难道下午别的用户问普通物理题时，也会看到你编的 50 度吗？要让那行文字进入别人的对话，总得有一条实际传递信息的路。同一套固定[参数](../../appendix/glossary.md#term-parameter)面对不同的输入，已经足以解释两场对话不同。故事里的设定不改变标准大气压下纯水约 100 摄氏度的沸点。

这只是用来区分情形的思想实验。就算找一位朋友下午问了同一道题，你也不能从一次答案反推出服务器有没有[训练](../../appendix/glossary.md#term-training)。也许朋友问得不一样，系统给了不同的材料，或者两次[采样](../../appendix/glossary.md#term-sampling)选中的词本来就不同。要判断是否更新了[参数](../../appendix/glossary.md#term-parameter)，需要知道确实运行了什么过程。

你可以换成一件不涉及真假知识的事来试。给自己的蓝茶杯编一个少见的名字，比如“阿呆七号”。在当前对话里说“我的蓝茶杯叫阿呆七号”，接着问杯子叫什么。若产品允许，再开一个空白对话原样问；把是否开启了跨对话记忆、有没有把上一段复制进来一并记下。当前对话答对，说明此前的信息可能在这次输入中起了作用。新对话答对或答错，也只是一条能观察的结果。

有的产品会保存记录，之后又把一段旧资料送回[模型](../../appendix/glossary.md#term-model)。另有些服务可能按自己的数据使用规则，将部分资料用于以后单独开展的[训练](../../appendix/glossary.md#term-training)。两种机制的时间和作用对象都不同。判断某个产品怎样做，要看它的设置和说明。**在通常的聊天[推理](../../appendix/glossary.md#term-inference)里，回答可以随着你刚刚说的话而改变，同一版[模型](../../appendix/glossary.md#term-model)的[参数](../../appendix/glossary.md#term-parameter)在这次生成中保持固定。** 这正是第二道边界检查点。

## 从能续写到会回答

这一部从外卖评论的几个分数起步，到这里可以回过头来回答第一部留下的问题了。一行尚未写完的话为什么会有这样一张下一[词元](../../appendix/glossary.md#term-token)[概率](../../appendix/glossary.md#term-probability)表？[词元](../../appendix/glossary.md#term-token)的表示、逐层变换以及对前文线索的取用，一起把这个具体输入送到了输出位置。[参数](../../appendix/glossary.md#term-parameter)经过许多练习题的调整，此刻的每张[概率](../../appendix/glossary.md#term-probability)表则由此刻的前文算出。原作者已经写好的下一格，让大量原本未经问答标注的文字也能参与这种练习。

可“练成了一台续写文字的机器”和“做出了一个好用的助手”之间，还隔着一段路。假设给一台主要练过续写的[模型](../../appendix/glossary.md#term-model)看“问：法国的首都是哪里？”人类坐在对面等着听“巴黎”，纸面上的文章却有好几种合理的走向。它可以接“答：巴黎”，也可以把开头当试卷，续出“问：德国的首都是哪里？”甚至可以在后面附上“每题十分”。这几种是不同文体的示意，没有对某一产品的回答作实测排名。

机器已经学到许多能用来作答的联系，怎样让它在你提问的时候恰好采取“回答你”这个角色？第三部，我们就从这道看起来再普通不过的首都题讲起。

## 资料来源

- [Hugging Face，给定前文预测下一词元的训练设置](https://huggingface.co/docs/transformers/tasks/language_modeling)
- [Vaswani 等，《Attention Is All You Need》，2017](https://arxiv.org/abs/1706.03762)
- [《动手学深度学习》，Transformer 的计算结构](https://d2l.ai/chapter_transformers/transformer-block.html)
- [Jain 与 Wallace，注意力权重作为解释的局限](https://aclanthology.org/N19-1357/)

[目录](../../README.md) · [词典](../../appendix/glossary.md) · [← 上一篇](02-03-layers.md) · [下一章 →](../03-assistants/03-01-pretraining.md)
