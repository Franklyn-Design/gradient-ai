# 第三章　必会 60 词速查

[目录](../../README.md)　｜　[上一章　从规则表到会写回信的助手](01-02-history.md)

读书会想让一个小助手读懂馆规、帮忙回信。会上有人说“把资料[切块](../../appendix/glossary.md#term-chunking)做 [RAG](../../appendix/glossary.md#term-rag)”，有人问“[延迟](../../appendix/glossary.md#term-latency)降了，[吞吐量](../../appendix/glossary.md#term-throughput)呢？”碰到这样的句子，先找到你卡住的那个词，看它指的是材料、学习方法、回答步骤，还是验收标准。

**怎么用这一章**　五组各十二词。在每个词的例句下面，点“读音与完整词条”可查英文、读法和关联词。旁边的资料标题通向书里的实验或外部读物。例句模拟读书会的日常讨论，方便你把词放回完整句子里。收录于 2026 年 12 月。

[基础](#basics)　｜　[模型](#learning)　｜　[语言](#language)　｜　[应用](#application)　｜　[行业用语](#industry)

<a id="basics"></a>
## 基础：拿什么教，拿什么考

<a id="lookup-ai"></a>
### 人工智能（AI）

**一句话**　研究怎样让机器完成感知、判断和选择行动等任务。

**生活类比**　像给读书会添一个能判断来信用途的值班员。

**你会在哪听到**　“邮箱软件说它有智能功能，具体能帮我判断什么？”

[读音与完整词条](../../appendix/glossary.md#term-ai)　·　[第一章的分信实验](01-01-learning.md#mail-exercise)

<a id="lookup-expert-system"></a>
### 专家系统（Expert System）

**一句话**　把领域知识和推断规则写进程序，遇到情况就按条件推断。

**生活类比**　像翻值班手册，先看申请人身份，再决定该查哪条规定。

**你会在哪听到**　“这套借阅审批能列出用到的三条馆规。”

[读音与完整词条](../../appendix/glossary.md#term-expert-system)　·　[第二章的值班手册](01-02-history.md)

<a id="lookup-machine-learning"></a>
### 机器学习（ML）

**一句话**　让电脑从例子或经验里学到可用于新情况的规律。

**生活类比**　像看过许多分好的信后，尝试自己分下一封。

**你会在哪听到**　“商家总换邮箱发广告，能用以前分好的邮件教电脑辨认吗？”

[读音与完整词条](../../appendix/glossary.md#term-machine-learning)　·　[第一章的分信实验](01-01-learning.md#mail-exercise)

<a id="lookup-deep-learning"></a>
### 深度学习（DL）

**一句话**　让多层可调节的计算接力，从例子中学会组合有用线索。

**生活类比**　像分信时先认局部措辞，再把几处线索合起来判断。

**你会在哪听到**　““优惠”也可能出现在发票里，得把前后句一起考虑。”

[读音与完整词条](../../appendix/glossary.md#term-deep-learning)　·　[第一章的比较](01-01-learning.md)

<a id="lookup-dataset"></a>
### 数据集（Dataset）

**一句话**　为某项任务收在一起的一批数据。

**生活类比**　像一本按同一要求收集起来的来信册。

**你会在哪听到**　“今年的新生邮件和去年的会员邮件来自同一批收集资料吗？”

[读音与完整词条](../../appendix/glossary.md#term-dataset)　·　[Google 机器学习词汇表](https://developers.google.com/machine-learning/glossary)

<a id="lookup-example"></a>
### 样本（Example）

**一句话**　在一项分析或实验里，当作一个观察单位的一份记录。

**生活类比**　若每封信算一条，一串五封往来就有五个观察单位。

**你会在哪听到**　“这里一条记录算一封信，还是一整个对话？”

[读音与完整词条](../../appendix/glossary.md#term-example)　·　[Google 机器学习词汇表](https://developers.google.com/machine-learning/glossary)

<a id="lookup-feature"></a>
### 特征（Feature）

**一句话**　从记录中取来帮助作判断的信息。

**生活类比**　分邮件时，发件人用的是哪个邮箱，是一条线索；正文里有没有提醒你几号前付款，是另一条。

**你会在哪听到**　“如果遮住发件人邮箱，电脑还能分对吗？”

[读音与完整词条](../../appendix/glossary.md#term-feature)　·　[Google 机器学习词汇表](https://developers.google.com/machine-learning/glossary)

<a id="lookup-label"></a>
### 标签（Label）

**一句话**　随例子提供的目标答案，例如类别或一个数值。

**生活类比**　像贴在练习信背面的答案纸，分完再翻看。

**你会在哪听到**　“同一封促销信，一个人标广告，一个人标待办，该按谁的标准？”

[读音与完整词条](../../appendix/glossary.md#term-label)　·　[Google 机器学习词汇表](https://developers.google.com/machine-learning/glossary)

<a id="lookup-training"></a>
### 训练（Training）

**一句话**　利用数据和学习目标调整[模型](../../appendix/glossary.md#term-model)，让它更符合任务要求。

**生活类比**　像练习时对照答案不断修正自己的分信办法。

**你会在哪听到**　“纠正这一封邮件会加入下一轮学习，还是只改本次结果？”

[读音与完整词条](../../appendix/glossary.md#term-training)　·　[Google 机器学习词汇表](https://developers.google.com/machine-learning/glossary)

<a id="lookup-inference"></a>
### 推理（Inference）

**一句话**　在[模型](../../appendix/glossary.md#term-model)的使用阶段，用已学到的计算为输入产生结果；这个词也用于逻辑推断，含义要看上下文。

**生活类比**　像用练好的办法处理今天的来信。

**你会在哪听到**　“这张账单按每次实际回答收费，还是按重新学习收费？”

[读音与完整词条](../../appendix/glossary.md#term-inference)　·　[Google 机器学习词汇表](https://developers.google.com/machine-learning/glossary)

<a id="lookup-training-set"></a>
### 训练集（Training Set）

**一句话**　用来学习并调整[模型](../../appendix/glossary.md#term-model)的那部分例子。

**生活类比**　像允许反复做、反复看答案的练习册。

**你会在哪听到**　“这封测试邮件以前有没有放进练习资料？”

[读音与完整词条](../../appendix/glossary.md#term-training-set)　·　[Google 机器学习词汇表](https://developers.google.com/machine-learning/glossary)

<a id="lookup-test-set"></a>
### 测试集（Test Set）

**一句话**　留到选择办法之后，用来估计它面对新例子时表现的数据。

**生活类比**　像封存的考卷，拿它改了很多轮就得另找新卷子。

**你会在哪听到**　“几个版本都按这套题改过，最后还有独立的考题吗？”

[读音与完整词条](../../appendix/glossary.md#term-test-set)　·　[Google 机器学习词汇表](https://developers.google.com/machine-learning/glossary)

<a id="learning"></a>
## 模型：一次学习究竟改了什么

<a id="lookup-model"></a>
### 模型（Model）

**一句话**　一套把输入的信息变成判断、数值或其他输出的计算方式。

**生活类比**　像一套分信办法，同样的信交给不同办法，结果可能不同。

**你会在哪听到**　“两款界面很像的邮箱，背后用的是同一套判断方法吗？”

[读音与完整词条](../../appendix/glossary.md#term-model)　·　[Google 机器学习速成课](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-parameter"></a>
### 参数（Parameter）

**一句话**　计算方法内部决定怎样得出结果的数值，学习可以调整其中的数值。

**生活类比**　像分信时给不同线索分配的轻重。

**你会在哪听到**　“这次是改了内部数值，还是只改了给用户看的按钮？”

[读音与完整词条](../../appendix/glossary.md#term-parameter)　·　[Google 机器学习速成课](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-hyperparameter"></a>
### 超参数（Hyperparameter）

**一句话**　控制学习过程或[模型](../../appendix/glossary.md#term-model)设计的设置，通常由人或外层搜索选择。

**生活类比**　像练习前定下每次读几封信、每次改动多大。

**你会在哪听到**　“两组实验一次读的邮件数量不同，比较时要记下来。”

[读音与完整词条](../../appendix/glossary.md#term-hyperparameter)　·　[Google 机器学习速成课](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-neural-network"></a>
### 神经网络（Neural Network）

**一句话**　把多步可学习的计算连起来，使输入逐步变成结果。

**生活类比**　像一条由多道分拣工序连成的传送带。

**你会在哪听到**　“它能把信中相隔几行的两条线索放在一起考虑吗？”

[读音与完整词条](../../appendix/glossary.md#term-neural-network)　·　[Google 机器学习速成课](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-loss-function"></a>
### 损失函数（Loss Function）

**一句话**　把预测与目标之间的差别换成一个用于指导学习的数。

**生活类比**　像练习扣分表，漏看缴费通知可以比漏看广告扣得更多。

**你会在哪听到**　“两次分错都扣一分，真的符合值班员最怕的后果吗？”

[读音与完整词条](../../appendix/glossary.md#term-loss-function)　·　[Google 机器学习速成课](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-gradient"></a>
### 梯度（Gradient）

**一句话**　描述每个可调数值稍微改变时，所关心的结果会往哪里变、变得多快。在分信练习中，关心的结果可以是扣了多少分。

**生活类比**　像脚下各个方向的坡度，只描述你此刻所在的地面。

**你会在哪听到**　“哪个旋钮轻轻一动，当前这次扣分变化最大？”

[读音与完整词条](../../appendix/glossary.md#term-gradient)　·　[Google 机器学习速成课](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-gradient-descent"></a>
### 梯度下降（Gradient Descent）

**一句话**　按局部变化趋势往降低损失的方向小步更新数值。

**生活类比**　像下坡时每走一步就重新看地形，未必走到全山最低处。

**你会在哪听到**　“这一步改完扣分反而变多，会不会是步子太大？”

[读音与完整词条](../../appendix/glossary.md#term-gradient-descent)　·　[Google 机器学习速成课](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-learning-rate"></a>
### 学习率（Learning Rate）

**一句话**　在更新规则中控制步幅的一项设置。

**生活类比**　像拧旋钮时每次转半圈还是只转一小格。

**你会在哪听到**　“既然改过了头，把步幅调小再试，其他条件先保持一样。”

[读音与完整词条](../../appendix/glossary.md#term-learning-rate)　·　[Google 机器学习速成课](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-batch"></a>
### 批次（Batch）

**一句话**　一次放在一起处理的一组例子。

**生活类比**　像一摞信一起过分拣台，下一摞随后到。

**你会在哪听到**　“屏幕说每次收八封，这八封是一起算的吗？”

[读音与完整词条](../../appendix/glossary.md#term-batch)　·　[Google 机器学习速成课](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-epoch"></a>
### 训练轮次（Epoch）

**一句话**　按通常的有限[数据集](../../appendix/glossary.md#term-dataset)约定，完整遍历一遍[训练](../../appendix/glossary.md#term-training)资料计一轮。

**生活类比**　像练习册从第一页做到最后一页，分几摞不影响这是第一遍。

**你会在哪听到**　“这批信已经从头到尾学了三遍，还值得再学吗？”

[读音与完整词条](../../appendix/glossary.md#term-epoch)　·　[Google 机器学习速成课](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-overfitting"></a>
### 过拟合（Overfitting）

**一句话**　学习时过于贴合已有数据的偶然细节，到了新数据上效果变差。

**生活类比**　像背熟了某家书店的页脚，换个商家就不会分信。

**你会在哪听到**　“练习成绩还在涨，新商家的信却越分越差，先查什么？”

[读音与完整词条](../../appendix/glossary.md#term-overfitting)　·　[Google 机器学习速成课](https://developers.google.com/machine-learning/crash-course)

<a id="lookup-generalization"></a>
### 泛化（Generalization）

**一句话**　学到的办法在没有参与学习的新例子上仍然管用的能力。

**生活类比**　比如改天再试，换一批从没见过的发件人，仍能把邮件分对。

**你会在哪听到**　“只在书店邮件上测过，能说它也能分招聘邮件吗？”

[读音与完整词条](../../appendix/glossary.md#term-generalization)　·　[Google 机器学习速成课](https://developers.google.com/machine-learning/crash-course)

<a id="language"></a>
## 语言：一句话怎样进、怎样出

<a id="lookup-large-model"></a>
### 大模型（Large Model）

**一句话**　在所谈领域规模很大的[模型](../../appendix/glossary.md#term-model)；判断“大”时要问具体比较对象。

**生活类比**　像拿大型分拣中心和一间收发室相比，还得问各自要处理多少信。

**你会在哪听到**　“这个任务需要这么大的系统吗，能否把小方案也测一遍？”

[读音与完整词条](../../appendix/glossary.md#term-large-model)　·　[第一章的比较](01-01-learning.md)

<a id="lookup-language-model"></a>
### 语言模型（Language Model）

**一句话**　用计算描述文字序列的规律；常见生成方法根据已有文字选择后续片段。

**生活类比**　像写回信时在几种接法中选一句合理的开头，再接着写。

**你会在哪听到**　“它写得很像我们的馆规，那条规定的原文在哪？”

[读音与完整词条](../../appendix/glossary.md#term-language-model)　·　[Hugging Face 语言模型课程](https://huggingface.co/learn/llm-course/chapter1/1)

<a id="lookup-token"></a>
### 词元（Token）

**一句话**　[模型](../../appendix/glossary.md#term-model)处理文字时使用的离散单位，可能是词、词的一部分、符号或其他片段。

**生活类比**　像把一封信拆成若干小纸片，一张未必恰好写一个汉字。

**你会在哪听到**　“同一封中文邮件在两个系统里，为什么计费片数不同？”

[读音与完整词条](../../appendix/glossary.md#term-token)　·　[Hugging Face 语言模型课程](https://huggingface.co/learn/llm-course/chapter1/1)

<a id="lookup-tokenizer"></a>
### 分词器（Tokenizer）

**一句话**　按约定把文字编码成[词元](../../appendix/glossary.md#term-token)编号，也通常能把编号解回文字的工具。

**生活类比**　像按一套固定刀模切纸并给纸片编号；换刀模，切法会变。

**你会在哪听到**　“测长度时用的是实际服务配套的那套切分规则吗？”

[读音与完整词条](../../appendix/glossary.md#term-tokenizer)　·　[看一行文字怎样切成片段并变为编号](https://huggingface.co/learn/llm-course/chapter2/4)

<a id="lookup-embedding"></a>
### 嵌入（Embedding）

**一句话**　把词、句子或其他对象表示成一组可用于计算关系的数。

**生活类比**　像给来信在主题地图上标位置，越近有时越相关，仍须核对内容。

**你会在哪听到**　“两个问题用词不同，怎样判断它们都在问活动退款？”

[读音与完整词条](../../appendix/glossary.md#term-embedding)　·　[嵌入指南](https://platform.openai.com/docs/guides/embeddings)

<a id="lookup-attention"></a>
### 注意力（Attention）

**一句话**　处理某一处信息时，根据当前内容给其他位置不同分量，再组合它们。

**生活类比**　像读到“老地方”时回看旧信里提到的房间。

**你会在哪听到**　“这里的“它”指借书卡还是投影仪，需要读前面的哪句话？”

[读音与完整词条](../../appendix/glossary.md#term-attention)　·　[原始翻译实验](https://arxiv.org/abs/1706.03762)

<a id="lookup-transformer"></a>
### Transformer 架构（Transformer）

**一句话**　大量使用[注意力](../../appendix/glossary.md#term-attention)来交换和整合不同位置的信息的一类计算结构。

**生活类比**　像收发室允许各位置的线索直接互相参照，无须只靠相邻的人传话。

**你会在哪听到**　“这篇论文提出的是一种结构，还是一款已经能收发邮件的产品？”

[读音与完整词条](../../appendix/glossary.md#term-transformer)　·　[原始翻译实验](https://arxiv.org/abs/1706.03762)

<a id="lookup-context-window"></a>
### 上下文窗口（Context Window）

**一句话**　一次处理文字的容量范围，通常用[词元](../../appendix/glossary.md#term-token)计量；输入输出如何共享额度要看具体系统。

**生活类比**　像这次能摊在桌上的材料有上限，还得考虑答题要用的空间。

**你会在哪听到**　“整本手册和聊天记录都放进来，还留得下回信吗？”

[读音与完整词条](../../appendix/glossary.md#term-context-window)　·　[Google 词表：一次可容纳多少文字](https://developers.google.com/machine-learning/glossary#context-window)

<a id="lookup-pretraining"></a>
### 预训练（Pretraining）

**一句话**　先从大量资料学习较通用的规律，为后续任务提供起点。

**生活类比**　像上岗前广泛阅读来信，先熟悉语言和表达。

**你会在哪听到**　“[模型](../../appendix/glossary.md#term-model)读过许多公开文字，它也读过本周才改的馆规吗？”

[读音与完整词条](../../appendix/glossary.md#term-pretraining)　·　[Hugging Face 语言模型课程](https://huggingface.co/learn/llm-course/chapter1/1)

<a id="lookup-fine-tuning"></a>
### 微调（Fine-tuning）

**一句话**　从已有[模型](../../appendix/glossary.md#term-model)出发，继续用选定的数据调整全部或一部分可[训练](../../appendix/glossary.md#term-training)数值。

**生活类比**　像让已经会写信的人，再用一组范例练本馆的回复格式。

**你会在哪听到**　“要固定回信口吻，用示例继续学习，还是每次给它一封样信？”

[读音与完整词条](../../appendix/glossary.md#term-fine-tuning)　·　[Hugging Face 语言模型课程](https://huggingface.co/learn/llm-course/chapter1/1)

<a id="lookup-decoding"></a>
### 解码（Decoding）

**一句话**　在文字生成中，根据[模型](../../appendix/glossary.md#term-model)给出的候选及其分数，决定实际输出怎样的序列。

**生活类比**　像每写一小段，就从几种可行接法里挑下一段。

**你会在哪听到**　“同一封邀请函为何能写出两种措辞，请把选择方式也记下来。”

[读音与完整词条](../../appendix/glossary.md#term-decoding)　·　[生成策略示例](https://huggingface.co/docs/transformers/generation_strategies)

<a id="lookup-temperature"></a>
### 温度（Temperature）

**一句话**　采样时用来调节候选[概率](../../appendix/glossary.md#term-probability)集中程度的数值，通常越高，低[概率](../../appendix/glossary.md#term-probability)候选获得的机会越多。

**生活类比**　像把抽签盒里极受欢迎的几张签和冷门签的机会拉近一些。

**你会在哪听到**　“要稳定抽取日期，为什么要先比较不同随机设置的结果？”

[读音与完整词条](../../appendix/glossary.md#term-temperature)　·　[采样设置与 temperature](https://huggingface.co/docs/transformers/main_classes/text_generation)

<a id="application"></a>
## 应用：查资料、回答、办事

<a id="lookup-prompt"></a>
### 提示词（Prompt）

**一句话**　给[模型](../../appendix/glossary.md#term-model)的输入，可包括任务说明、例子、资料和输出要求。

**生活类比**　像值班交接单，同时写清要办什么、参考哪页、该怎样答复。

**你会在哪听到**　“把“帮我处理邮件”改成“列出需要我回复的三封信”会怎样？”

[读音与完整词条](../../appendix/glossary.md#term-prompt)　·　[OpenAI 文本生成指南](https://platform.openai.com/docs/guides/text)

<a id="lookup-api"></a>
### 应用程序编程接口（API）

**一句话**　一种约定，让一个程序按规定格式向另一个程序请求服务或数据。

**生活类比**　像在窗口递申请表，填对项目和权限才会取得办理结果。

**你会在哪听到**　“网页上能查的场地，日历程序能通过接口查询吗？”

[读音与完整词条](../../appendix/glossary.md#term-api)　·　[API 入门](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction)

<a id="lookup-rag"></a>
### 检索增强生成（RAG）

**一句话**　先找与问题相关的资料，再把资料连同问题交给生成[模型](../../appendix/glossary.md#term-model)作答。

**生活类比**　像开卷查馆规，先翻到退款那一页，再照着条文回信。

**你会在哪听到**　“新规生效以后，能不能让它查原文再回答？”

[读音与完整词条](../../appendix/glossary.md#term-rag)　·　[检索增强生成论文](https://arxiv.org/abs/2005.11401)

<a id="lookup-chunking"></a>
### 切块（Chunking）

**一句话**　把长资料拆成适合存取和引用的小段，要兼顾上下文是否完整。

**生活类比**　像给手册贴索引卡时，把退款条件和条件的例外尽量留在同张卡上。

**你会在哪听到**　“只取这一段，会不会把下一行的“节假日除外”切丢？”

[读音与完整词条](../../appendix/glossary.md#term-chunking)　·　[检索指南](https://platform.openai.com/docs/guides/retrieval)

<a id="lookup-retrieval"></a>
### 检索（Retrieval）

**一句话**　从资料集合中找出可能与当前问题有关的条目。

**生活类比**　像在档案架上抽出几份候选馆规，再逐份读。

**你会在哪听到**　“答案错了，是根本没找到退款条款，还是读到了也答错？”

[读音与完整词条](../../appendix/glossary.md#term-retrieval)　·　[检索指南](https://platform.openai.com/docs/guides/retrieval)

<a id="lookup-vector-database"></a>
### 向量数据库（Vector Database）

**一句话**　能存储由一组数字表示的对象，并支持按相近程度查找等操作的数据库。

**生活类比**　像按主题位置存放资料卡，查问题时先取位置靠近的卡。

**你会在哪听到**　“问的是晚到退款，为什么最近的几段都是一般退款流程？”

[读音与完整词条](../../appendix/glossary.md#term-vector-database)　·　[检索指南](https://platform.openai.com/docs/guides/retrieval)

<a id="lookup-reranking"></a>
### 重排（Reranking）

**一句话**　拿到第一批候选后，再用另一套评分方法调整它们的先后位置。

**生活类比**　像先从书架取十本书，再细看目录挑最合题的一本。

**你会在哪听到**　“正确条款已经在候选里，能不能把它排在过期条款前面？”

[读音与完整词条](../../appendix/glossary.md#term-reranking)　·　[双阶段检索示例](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html)

<a id="lookup-hallucination"></a>
### 幻觉（Hallucination）

**一句话**　在回答中生成听来可信却与事实或给定材料不符、或缺乏依据的内容。

**生活类比**　像回信里郑重写了一个退款天数，却找不到任何支持这个天数的条款。

**你会在哪听到**　“它说七天内退款。馆规里哪一段写了这个期限？”

[读音与完整词条](../../appendix/glossary.md#term-hallucination)　·　[Google 词表：回答可能凭空添加什么](https://developers.google.com/machine-learning/glossary#hallucination)

<a id="lookup-tool-calling"></a>
### 工具调用（Tool Calling）

**一句话**　[模型](../../appendix/glossary.md#term-model)给出要使用的外部功能和所需输入；宿主程序验证并执行后才取得实际结果。

**生活类比**　像先填好查场地的表单，还得有人把表送到日历窗口办理。

**你会在哪听到**　“它生成了发送请求，邮件服务真的接受了吗？”

[读音与完整词条](../../appendix/glossary.md#term-tool-calling)　·　[函数调用指南](https://platform.openai.com/docs/guides/function-calling)

<a id="lookup-agent"></a>
### 智能体（Agent）

**一句话**　能观察环境、根据目标选择行动的系统；邮件助手的行动可以是查日历或发信。

**生活类比**　像值班员发现会议室被占后，再去查另一间。

**你会在哪听到**　“第一次查场地失败以后，是谁决定改查下周？”

[读音与完整词条](../../appendix/glossary.md#term-agent)　·　[第二章的发送实验](01-02-history.md)

<a id="lookup-workflow"></a>
### 工作流（Workflow）

**一句话**　把任务安排成相互衔接的步骤，并约定怎样根据结果往下走。

**生活类比**　像先收申请、再核日期、最后由值班人确认的一套办事次序。

**你会在哪听到**　“查不到房间时，流程能把申请交给人工吗？”

[读音与完整词条](../../appendix/glossary.md#term-workflow)　·　[预设步骤和智能体](https://www.anthropic.com/engineering/building-effective-agents)

<a id="lookup-evaluation-set"></a>
### 评测集（Evaluation Set）

**一句话**　为了衡量某些能力或质量而收集的一组题目或案例，须说明评分口径和用途。

**生活类比**　像把借阅、退款、闭馆和无答案四类来信凑成一叠试题。

**你会在哪听到**　“这套题里有几道应该回答“资料不足”？”

[读音与完整词条](../../appendix/glossary.md#term-evaluation-set)　·　[如何选择评测案例与评分标准](https://developers.openai.com/api/docs/guides/evaluation-best-practices)

<a id="industry"></a>
## 行业用语：怎样读一张规格表

<a id="lookup-llm"></a>
### 大语言模型（LLM）

**一句话**　规模很大、以学习语言规律为基础的[模型](../../appendix/glossary.md#term-model)，常见用途包括生成或理解文字。

**生活类比**　像熟悉许多文体的拟信人，也需要本馆的原文才能核实私有规定。

**你会在哪听到**　“我们想让它照馆规回答，除了选[模型](../../appendix/glossary.md#term-model)还需要给哪些资料？”

[读音与完整词条](../../appendix/glossary.md#term-llm)　·　[Google 机器学习词汇表](https://developers.google.com/machine-learning/glossary)

<a id="lookup-parameter-count"></a>
### 参数量（Parameter Count）

**一句话**　统计一个[模型](../../appendix/glossary.md#term-model)包含多少个[参数](../../appendix/glossary.md#term-parameter)；比较不同结构时还要问统计的是总量还是每次用到的量。

**生活类比**　像数分拣中心有多少可调旋钮，按钮总数无法说明一封信会用到几个。

**你会在哪听到**　“规格表写 7B，在这里表示约七十亿个可调数值，对吗？”

[读音与完整词条](../../appendix/glossary.md#term-parameter-count)　·　[Google 机器学习词汇表](https://developers.google.com/machine-learning/glossary)

<a id="lookup-open-weights"></a>
### 开放权重（Open Weights）

**一句话**　发布者提供[模型](../../appendix/glossary.md#term-model)学到的数值供获取，其使用、修改或分发条件要看许可证。

**生活类比**　像领到完整的分信设置，但你能否拿去经营另一间收发室，要看授权条款。

**你会在哪听到**　“文件能下载，许可证允许我们用于付费服务吗？”

[读音与完整词条](../../appendix/glossary.md#term-open-weights)　·　[模型卡与使用许可](https://huggingface.co/docs/hub/model-cards)

<a id="lookup-multimodal"></a>
### 多模态（Multimodal）

**一句话**　涉及多种信息形式，例如同时处理文字和图片；具体输入和输出种类要看系统。

**生活类比**　像值班员既读邮件，又看附件里的场地平面图。

**你会在哪听到**　“它能看懂照片，那它也能生成照片吗，还是只能用文字作答？”

[读音与完整词条](../../appendix/glossary.md#term-multimodal)　·　[Google 机器学习词汇表](https://developers.google.com/machine-learning/glossary)

<a id="lookup-moe"></a>
### 混合专家模型（MoE）

**一句话**　把一部分计算分给多个子网络，由选择机制为输入分配一个或多个子网络。

**生活类比**　像分拣台将不同来信送往不同处理窗口；窗口未必对应人能命名的专业。

**你会在哪听到**　“总数看起来很大，每个文字片段实际会用到哪些部分？”

[读音与完整词条](../../appendix/glossary.md#term-moe)　·　[混合专家图解](https://huggingface.co/blog/moe)

<a id="lookup-quantization"></a>
### 量化（Quantization）

**一句话**　用较少的离散取值表示原先更精细的数，可减少存储，效果与速度需实测。

**生活类比**　像把精细刻度换成较粗刻度，笔记更短，小差别可能被抹掉。

**你会在哪听到**　“文件变小以后，那几道容易算错金额的题还答得对吗？”

[读音与完整词条](../../appendix/glossary.md#term-quantization)　·　[量化指南](https://huggingface.co/docs/transformers/quantization/overview)

<a id="lookup-gpu"></a>
### 图形处理器（GPU）

**一句话**　擅长让许多计算并行执行的处理器，经常用于[模型](../../appendix/glossary.md#term-model)学习和运行。

**生活类比**　像多排同时工作的分拣台，遇到能拆开的同类计算才容易用满。

**你会在哪听到**　“我们真的在等计算，还是在等手册从磁盘读进来？”

[读音与完整词条](../../appendix/glossary.md#term-gpu)　·　[并行计算入门](https://developer.nvidia.com/blog/even-easier-introduction-cuda/)

<a id="lookup-latency"></a>
### 延迟（Latency）

**一句话**　一次请求从约定起点到约定终点的等待时间；首字出现和整封回信完成是两种口径。

**生活类比**　像分别计量叫号前等多久、业务全部办完又要多久。

**你会在哪听到**　“你说“快了一秒”，是更早看到第一个字，还是整封信更早结束？”

[读音与完整词条](../../appendix/glossary.md#term-latency)　·　[Google 机器学习词汇表](https://developers.google.com/machine-learning/glossary)

<a id="lookup-throughput"></a>
### 吞吐量（Throughput）

**一句话**　单位时间内完成的工作量，须写清是请求数、处理的[词元](../../appendix/glossary.md#term-token)数还是别的单位。

**生活类比**　像一个窗口一小时办了几件事，不直接告诉你某个来访者等了多久。

**你会在哪听到**　“同时接待许多人以后，每分钟能完成多少封回信？”

[读音与完整词条](../../appendix/glossary.md#term-throughput)　·　[NVIDIA 示例：完成的请求数怎样折算成每秒处理量](https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/perf_analyzer/docs/measurements_metrics.html#how-throughput-is-calculated)

<a id="lookup-benchmark"></a>
### 基准测试（Benchmark）

**一句话**　用相对固定的任务和衡量方法作参照，便于比较不同办法。

**生活类比**　像一套共同使用的资格考；考分高仍需在本馆来信上试。

**你会在哪听到**　“排行榜的题包含本馆那类需要拒答的请求吗？”

[读音与完整词条](../../appendix/glossary.md#term-benchmark)　·　[评测的多种维度](https://crfm.stanford.edu/helm/)

<a id="lookup-deployment"></a>
### 部署（Deployment）

**一句话**　把软件和[模型](../../appendix/glossary.md#term-model)放到实际运行环境，配置好依赖和访问方式，让人或程序能用。

**生活类比**　像把分信台搬到收发室并接通传送带，之后才接得到真实来信。

**你会在哪听到**　“在笔记本上能跑，到值班系统里能不能稳定接收请求？”

[读音与完整词条](../../appendix/glossary.md#term-deployment)　·　[Google 机器学习词汇表](https://developers.google.com/machine-learning/glossary)

<a id="lookup-alignment"></a>
### 对齐（Alignment）

**一句话**　让系统的行为更符合预期目标、价值或约束，同时要明确是谁的目标以及怎样评估。

**生活类比**　像教值班员兼顾答得有用和保护会员资料，遇到冲突也要有处理原则。

**你会在哪听到**　“为了多答几封而泄露借书记录，说明我们奖励错了什么行为？”

[读音与完整词条](../../appendix/glossary.md#term-alignment)　·　[从人类反馈学习](https://arxiv.org/abs/2203.02155)

## 把三个词接成一句人话

试着向值班同事解释：“用[检索增强生成](../../appendix/glossary.md#term-rag)回答退款问题；在[评测集](../../appendix/glossary.md#term-evaluation-set)上同时看答案依据和[延迟](../../appendix/glossary.md#term-latency)。”

<details><summary>展开一种说法</summary>

先找到馆规里有关退款的条款，把条款交给助手再写回信。拿一组事先准备好的问题，逐条检查回复有没有引用对、要等多久。如果出了错，先查找到的条款，再查写出的答案。
</details>

[← 第二章](01-02-history.md)　｜　[下一章　听懂一段产品介绍 →](01-04-product-claims.md)　｜　[按英文或中文查词](../../appendix/glossary.md)　｜　[回到目录](../../README.md)
