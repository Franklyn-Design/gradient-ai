# 《Gradient》开篇专家终审，第一轮

**结论为 revise。准确性 8/10，深度 8/10。** 两章的收件箱实验都能手算，历史节点各有一手依据。返修集中在初读者卡住的两句话、两个定义的适用范围、一个无法访问的出处和查词入口。

## 同版核验

已读 README、两章全文、术语附录及小白审稿完整原文。按文件名排序重算四个 SHA-256 后重算整批版本，与清单一致。版本为 `aeebb1cc46628bcd377a2b6da4ee7f1c38c732a2e78cc8915c5ab3e63ec85464`。初审原文 SHA-256 为 `6c4b51c8d39e32c4f7835b322b369ca56aafe7d37ca690c91e677419afd7138e`。

| 文件 | SHA-256 |
|---|---|
| README.md | `32d92f32f817fbab69034437805f9bfea3a56f33d41201502fa54c65b7dd35dd` |
| docs/01-basics/01-01-learning.md | `daa0144a49562960debf116b83e6eb80488ed24d427becbc7c696927884f332c` |
| docs/01-basics/01-02-history.md | `af0160d8f13ac871fb916b5c1c0f909bacdaec1e4cd070a457cf8a8fc2162d24` |
| appendix/glossary.md | `20df540c0b8ac5ce19876243f905192cc1cccb610c20e53a8b6b0ac4e014848b` |

## 小白复述与卡点复核

- 第一章复述成立。读者分清了领域、两层方法关系和规模，也记住了要用新信验证。将其给出的规则应用到第四至六行，依次得到错移、漏移、正确保留，确实只对一封。图中“用许多层计算学表示”引入未讲过的技术义，卡点成立，可直接改为“用多层计算学习怎样组合线索”。
- 第二章关于规则漏收、从示例分类、提供旧信、按内容联系远处信息以及实际发送需服务确认的复述成立。遮去地址信息后询问地点、撤销授权后仍能写草稿，两项纸笔判断都成立。初审提到的“这种信息组合机制”确实需要回指前段，可在原句点明注意力，并说明做的操作。
- 首页 → 第一章 → 第二章 → 附录 → T → 注意力 → 首页的本地路径成立。“做完再翻页”的指引与下一章链接隔了误区、进阶和自测几个小节，卡点成立。宜明确“可跳过进阶，做完章末自测再翻页”，或在练习后提供直接导航。

## 事实、依赖与来源

1. 第一章对 AI、ML、DL 的关系和大模型所描述的规模解释准确。用两个同样错两封的系统比较误分代价、按商家或时间切分数据，都与欲估计的实际场景对应。练习写明六封邮件的构造性质。scikit-learn 的交叉验证文档可进一步直接支持分组和时间切分。[Russell 与 Norvig 教材](https://aima.cs.berkeley.edu/)；[LeCun 等，Deep learning](https://www.nature.com/articles/nature14539)；[scikit-learn，Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html)
2. 二章 19 行 MYCIN 史实成立。所引 shortliffe.net 裸目录无法经查核工具打开，主笔以 curl 得到 403。应将读者链接换成作者编纂的全书正文入口，经核有书名、编者、1984 年出版资料、咨询系统和治疗建议的章节。[Buchanan、Shortliffe 编，Rule-Based Expert Systems](https://people.dbmi.columbia.edu/~ehs7001/Buchanan-Shortliffe-1984/MYCIN%20Book.htm)
3. 2012 年图像分类实验、2017 年翻译实验、2022 年 11 月 30 日 ChatGPT 发布均与原始资料相符。ReAct 支持交错执行推理与行动，2024 年 o1 研究支持在特定任务回答前增加计算可改善表现。两者不能替代旧信、权限和真正的发送结果，稿件对此有可操作的区分。[Krizhevsky 等，ImageNet Classification](https://proceedings.neurips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html)；[Vaswani 等，Attention Is All You Need](https://arxiv.org/abs/1706.03762)；[Introducing ChatGPT](https://openai.com/index/chatgpt/)；[ReAct](https://arxiv.org/abs/2210.03629)；[Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)
4. 二章 33 行在解释前先用“语言模型”，46 行把根据前文逐片写作说成一般语言模型的共同机制。附录已准确写出“常见的生成方法”。正文宜首次就解释，写作流程限定为本例中的生成式助手。同时在二章末补上“语言模型”、一章末补上“神经网络”。附录 Agent 把调用外部工具写成所有智能体的必要条件，宜给“感知环境并选择行动”的一般义，或明确限定为“本书讨论的助手”，工具调用作为实例。教材第 2 章与 ReAct 给出一般定义和语言助手实现两个不同层面。[Artificial Intelligence: A Modern Approach](https://aima.cs.berkeley.edu/)；[ReAct](https://arxiv.org/abs/2210.03629)
5. 术语检查运行成功，已入库的十一条都有九个字段及首次讲解链接。AI、ML、DL 的逐字母读法和 Expert System 的重音通过抽查。当前附录的“中文术语”入口和多个旧字母锚点消失，总规范第 7.2 节要求 A–Z 及中文入口。可以将所有未收录字母的锚点集中在一条简短的查词说明处，避免添加成排空标题；已有条目仍按字母展示。[Cambridge，Expert system 读音](https://dictionary.cambridge.org/pronunciation/english/expert-system)

两章各有一个贯穿情境、纸笔实验、三个自测与失败边界。第一章的泄漏和误判代价、第二章将资料查找与草稿生成和执行分别检验，有实质的进阶深度。上文所列返修后，应让初审从首页再走一次，尤其确认其能直接读懂两张图与 Transformer 在故事中解决的问题。
