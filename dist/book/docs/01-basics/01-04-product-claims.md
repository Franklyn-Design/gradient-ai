# 第四章　听懂一段产品介绍

[目录](../../README.md)　｜　[上一章　必会 60 词速查](01-03-sixty-terms.md)

读书会想找一个能读馆规、回邮件的助手。会上，有人指着产品名称里的“72B”说：“能读七百多亿个字，咱们的手册肯定装得下。”你也看到了那个数字。先别急着算手册有多长，问一句：七百多亿个**什么**？

这一章陪你读几段真正的产品资料，再拆一句项目会上常听到的话。遇到陌生说法，可以先选你最想追问的那一项：[能读多长](#capacity) · [一次用多少计算](#experts) · [能不能替我办事](#actions) · [效果究竟好多少](#evidence)。资料核对于 2026 年 12 月。

<a id="capacity"></a>
## “72.7B”和“128K”各在数什么？

开发者一般会给[模型](../../appendix/glossary.md#term-model)配一份说明，叫**[模型卡](../../appendix/glossary.md#term-model-card)（[Model Card](../../appendix/glossary.md#term-model-card)）**。像读相机的规格页，有些行讲相机本身，有些行讲能拍什么。拿 Qwen2.5-72B-Instruct 举例。它的[模型卡](../../appendix/glossary.md#term-model-card)有两行原文：

> Number of Parameters: 72.7B  
> Context Length: Full 131,072 tokens and generation 8192 tokens

| 原文片段 | 日常说法 | 到哪里细看 |
|---|---|---|
| 72.7B | B 代表英文 billion，即十亿。72.7B 是约 727 亿个可调数值。 | [参数量](../../appendix/glossary.md#term-parameter-count) |
| 131,072 tokens | 描述这款[模型](../../appendix/glossary.md#term-model)的上下文容量。这里数的是它分出来的文字片段；一个汉字、一页纸和一个片段是三种计量方式。若按每 K 为 1,024 计，131,072 就是 128K。 | [上下文窗口](../../appendix/glossary.md#term-context-window)、[词元](../../appendix/glossary.md#term-token) |
| generation 8192 tokens | 一次回答最多能写 8192 个[词元](../../appendix/glossary.md#term-token)。实际能写多少，还要看这次服务的限制，以及输入读完后还剩多少空间。 | [上下文窗口](../../appendix/glossary.md#term-context-window) |

继续往下读，会遇到一句比大数字更有用的话：“The current `config.json` is set for context length up to 32,768 tokens.” 这句话说，作者给出的默认配置把上下文长度设到了 32,768。说明卡另有启用更长上下文的说明。采购时真正该问的是，你接入的那个服务**实际启用了哪个配置**。[Qwen 团队的模型卡，固定版本](https://huggingface.co/Qwen/Qwen2.5-72B-Instruct/blob/495f39366efef23836d0cfae4fbe635880d2be31/README.md)

**把整段话翻成人话。** 这套计算方法里约有 727 亿个可调数值。一次能摆上桌的资料和能写出的回信，各自还要看长度限制。要验证馆规装不装得下，拿实际使用的[分词器](../../appendix/glossary.md#term-tokenizer)数一遍馆规、提问、已有对话以及程序附加的指令，再为答案留出空间。就算材料全装下了，能否从中找对一条夹在中间的退款例外，仍要拿那一条来考。

<a id="experts"></a>
## “用了多个专家”是说有人替我核稿吗？

看另一份资料。Mixtral 8x7B 论文摘要说，处理每个文字片段时，每个相关层会选择两个“专家”，并把它们的输出合起来。作者写道，每个片段可以从约 47B 的总[参数](../../appendix/glossary.md#term-parameter)中使用约 13B 的活跃[参数](../../appendix/glossary.md#term-parameter)。[Mixtral 原始论文，摘要](https://arxiv.org/abs/2401.04088)

| 原文片段 | 日常说法 | 到哪里细看 |
|---|---|---|
| two experts | 在这套设计的相应层中，系统会从多个计算分支里选两个。这里的“专家”是系统里的一部分计算。 | [混合专家模型](../../appendix/glossary.md#term-moe) |
| 47B parameters | 指作者报告的整体规模，约 470 亿个[参数](../../appendix/glossary.md#term-parameter)。看到名称“8x7B”时，人们容易直接相乘。不同分支还会共用一部分计算，得回原文找总数。 | [参数量](../../appendix/glossary.md#term-parameter-count) |
| 13B active parameters | 处理一个片段时实际用到的规模约 130 亿。下一段文字可以走另一组分支。 | [参数](../../appendix/glossary.md#term-parameter) |

**把整段话翻成人话。** 想象馆里有好几个业务窗口，一次借阅不必跑遍所有窗口。这个比方只帮助你分清“全馆有哪些”“一次用了哪些”。真实的计算分支未必各自对应某个能叫出名字的业务；活跃[参数](../../appendix/glossary.md#term-parameter)较少，也不能直接换算成每封邮件能快几秒。要判断读书会值班时会等多久，应在同样的机器、来信长度和同时使用人数下计时。

如果推荐人接着说“还能下载，所以我们能随便改、随便卖”，再分两步核实：下载页提供哪些文件，那一版本的许可证又允许怎样使用、要求保留哪些声明。**[开放权重](../../appendix/glossary.md#term-open-weights)**说明你能拿到学好的数值，许可条件要另读。这一条应针对选中的产品逐项确认。[Hugging Face 关于模型卡与许可证的说明](https://huggingface.co/docs/hub/model-cards)

<a id="actions"></a>
## “支持 function calling”，同意之后邮件就寄出了吗？

你请助手给一位会员发续借提醒。屏幕上出现一份填好了收件人和信件内容的请求。此时有两张容易混淆的凭据：一张写着“它想做什么”，另一张由邮件服务出具，写着“我接到了什么”。

| 在自定义函数的调用流程里 | 日常说法 | 要看的证据 |
|---|---|---|
| [function calling](../../appendix/glossary.md#term-tool-calling) | [函数调用](../../appendix/glossary.md#term-tool-calling)是[模型](../../appendix/glossary.md#term-model)把要使用的功能和输入整理出来，交给你的程序。可以把这一步想成填好一张申请单。 | 请求的是发邮件还是写草稿？收件人和正文正确吗？ |
| application executes the function（流程概意） | 应用程序按授权和规则决定是否执行。真正发信要由它联系邮件服务。 | 程序有没有发送权限？用户核准的是不是这一版？ |
| tool result（工具返回结果） | 服务可能接受，也可能因为收件人邮箱无效或服务暂时出故障而拒绝发送。 | 看对应这次调用的返回结果；服务接受发送也不能证明对方已读。 |

**把整段话翻成人话。** 这个功能能让助手把“我想做什么”写成程序接得住的请求。若读书会只授权生成草稿，说明页上再醒目的“支持”，也不能让一封草稿自行寄走。[自定义函数调用的官方流程](https://developers.openai.com/api/docs/guides/function-calling)

<a id="evidence"></a>
## “接了 RAG 和 Agent，幻觉率降了”，哪一半还没讲？

下面是一个**模拟汇报**：“我们给回信助手接了 [RAG](../../appendix/glossary.md#term-rag) 和 [Agent](../../appendix/glossary.md#term-agent)，[幻觉](../../appendix/glossary.md#term-hallucination)率降了。”这一句把三个不同的问题压在了一起。

| 片段 | 还原成读书会的操作 | 可以追问 |
|---|---|---|
| [RAG](../../appendix/glossary.md#term-rag) | 先查馆规，再让[模型](../../appendix/glossary.md#term-model)根据找到的条款回信，像开卷答题。 | 退款题实际查到了哪一版条款？ |
| [Agent](../../appendix/glossary.md#term-agent) | 助手根据目标和上一步结果选择下一步。比如发现条款过期，决定再查新版。 | 哪一步真的允许它自己决定？如果[检索](../../appendix/glossary.md#term-retrieval)不到，怎样结束？ |
| [幻觉](../../appendix/glossary.md#term-hallucination)率降了 | 要数清哪些回答出现了缺乏依据或不合事实的内容，再用相同口径比较。 | 谁判错、按整封信还是逐句计、没回答的信怎样记？ |

假设两版都回答同一组 100 封信，按“整封至少有一处无依据的事实陈述”计数。旧版有 12 封，新版有 6 封。你现在可以说“在这组信上，从 12% 降到 6%，减少 6 个百分点，相对减少一半”。但如果新版有 30 封只是答“无法确定”，你还需要知道其中几封本来能根据馆规作答。否则，只要让助手少回答，也可能得到漂亮的错误比例。

就算两项功能同时上线后观察到了改善，你也还没把功劳分给其中之一。若这个决定影响采购，可以在同一批提问、同一版馆规和相同评分规则下，分别试只查资料、只加自主步骤、两者都加以及两者都不加。把示例答案和漏答原因摆出来，往往比继续追问一个总分更快找到差别。[检索增强生成的原始论文](https://arxiv.org/abs/2005.11401) · [设计评测案例与指标](https://developers.openai.com/api/docs/guides/evaluation-best-practices)

## 轮到你翻译

同事说：“这款 70B 的助手能用工具，手册一共有 90,000 个[词元](../../appendix/glossary.md#term-token)，我们现在就能让它替会员回信。”试着写下**一个算得出的数、一个要查的设置、一份要等的凭据**。

<details><summary>展开一种复述</summary>

70B 可以换算成约 700 亿个[参数](../../appendix/glossary.md#term-parameter)。要判断 90,000 个[词元](../../appendix/glossary.md#term-token)能否放进一次请求，查实际服务的上下文容量，算上指令、问题、历史消息和要生成的回信。如果服务只启用了 32,768 的容量，整本直接塞进去会超出限制；可以考虑只找有关条款，再检验是不是找对了。真要代发邮件，还要取得授权并核对邮件服务的发送结果。

</details>

[← 第三章　必会 60 词速查](01-03-sixty-terms.md)　｜　[下一章　一张通知，四种不同的“能不能答” →](01-05-capabilities.md)　｜　[附录　按词查找](../../appendix/glossary.md)　｜　[回到目录](../../README.md)
