# 第三章「必会 60 词速查」专家终审，第一轮

**结论为 revise。知识准确性 8/10，速查深度 8/10。** 五组各 12 个不同词条；第三章 60 个查词入口与附录 60 个条目对应。需要修正查词使用说明、上下文中自动补链的词义、部分延伸阅读和读音表述。

## 同版核验

已读小白初审完整原文，SHA-256 为 `d9cda81f5426e4898857b6a065dea207ee4dcba527e92afafb1690b1790305c0`。从首页、附录、自测与三章正文重算六个文件的 SHA-256，各自与出版清单相符。由各文件摘要计算的整批版本为 `30b475fa5deb8184ede18cb8e5f01393dcb181684c9cabb88611b9cabb360955`。

## 逐项复核初审

| 项目 | 判断 |
|---|---|
| 测试集 | 复述成立。用最后考卷反复挑方案会让考卷参与模型选择；另备封存数据的建议正确。 |
| 梯度 | 方向与局部坡度的复述成立。“目标值”是读者可能不懂的词，可在定义中补“比如本次扣分”，并保留“在当前位置”的限制。 |
| 词元 | 复述成立。词元与汉字没有一一对应关系，比较计费需先确认使用哪种分词方式。 |
| 切块 | 复述成立。“节假日除外”须与其限定的退款条款一起被发现，例子点出切分对检索上下文的影响。 |
| 吞吐量 | 复述成立。单位时间完成多少回信与某封回信等待多久，是不同的指标。 |
| 章末退款练习 | 复述成立。先查馆规，生成后检查依据和用时，答错时分别看检索内容和回信，能用于定位两环节的失败。 |
| 查词操作 | 卡点成立。词名是普通标题，60 个跳转控件实际都标为“读音与完整词条”；旁边是具体资料名。应将章首说明改成与可见文字一致。首页和章间导航的本地链接均成立。 |

## 独立发现与依据

1. 一章“感知、推理和判断”和二章“多算几步有时能改善推理”说的是 reasoning。新词链都落到主要解释运行已训练模型的 Inference。附录一笔带过逻辑义，无法解释在这两个例句中的用法。建议把原文写成“根据线索作判断”和“分步解决问题的能力”，或为两种义项提供明确的解释与对应入口。首页英文书名里的 Gradient 也误被当作数学术语链接，可把整句书名作为标题或其他合适的独立书名呈现。自测中的模型、训练和样本链接符合使用语境。[Google ML Glossary](https://developers.google.com/machine-learning/glossary)；[原文所引的 reasoning 研究](https://openai.com/index/learning-to-reason-with-llms/)
2. 测试集与评测集、大模型与大语言模型、延迟与吞吐量、开放权重与许可证、总参数与激活参数等边界基本准确。7B 约七十亿，量化可能减少存储但速度需实测，MoE 路由也没有把子网络拟人化成固定专业。RAG 原论文、MoE 图解和 FActScore 均可查到，分别支持查找材料后生成、路由分配和核验长回答中的事实。[RAG 原论文](https://arxiv.org/abs/2005.11401)；[Mixture of Experts Explained](https://huggingface.co/blog/moe)；[FActScore](https://arxiv.org/abs/2305.14251)
3. “评测集”引向文本生成指南，“解码”和“温度”引向 Hugging Face 课程首页。在速查篇的“进一步阅读”里，这些落点使刚找到陌生术语的人又得搜索一次。前者可换成说明怎样选测试数据与指标的指南，后两项分别连到解码策略以及列出 temperature 的参数说明。[Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices)；[Generation strategies](https://huggingface.co/docs/transformers/en/generation_strategies)；[Generation 参数文档](https://huggingface.co/docs/transformers/en/main_classes/text_generation)
4. Benchmark 的音标与词典相符，中文近似“本奇米尔克”误导了末音节。可改为“本奇马克”。MoE 声称“常见读法为逐字母读 M-O-E”，所列技术材料能核验结构，不能证明各种读法的实际使用频率。可写“可逐字母读 M-O-E”，若要比较频率需有依据。Epoch 在 Cambridge 的美式示例为 /ˈiː.pɑːk/，建议同时列出可核验的这个变体，不把当前单列的读音描述成唯一读音。[Cambridge，Benchmark](https://dictionary.cambridge.org/pronunciation/english/benchmark)；[Cambridge，Epoch](https://dictionary.cambridge.org/pronunciation/english/epoch)
5. 每条均有一句话、生活类比、讨论例句、附录词条和延伸阅读。已检查本地相对路径及显式锚点，术语自动检查通过。这个结果无法识别第一项所述“链接存在却不符合当前词义”的问题。可同时整理少数例句内外双引号连用的排版，如深度学习和延迟的例句。

修订后宜让读者从章首独立找一次词条，再打开温度或评测集的进一步阅读，确认落到对应内容。
