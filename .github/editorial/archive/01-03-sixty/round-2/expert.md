# 第三章「必会 60 词速查」专家终审，第二轮

**结论为 revise。知识准确性 9/10，速查深度 9/10。** 需再改一处。第 549 行“构建与使用评测”的实际落点是已关停产品的迁移页，无法兑现给初读者的阅读指引。其余上轮实质问题已经解决。

## 同版核验

从首页、附录、自测和前三章实际文件重算 SHA-256，六个值与清单逐一一致。整批摘要为 `43ff3ddd72fdc5bb44b6f2355b8f5a7ca41c19c17b625f464df74f9bdf4e84df`。已读小白复审原文，SHA-256 为 `408650253222563e0669b4e376b534fa2951ee10ab90c6fce593d7aac16232ca`。

## 初审逐项复核

- 机器学习、梯度和词元的复述成立。用新商家考察学到的规律、只解释当前位置的小变化、辨别词元数和字数，均符合原文。读者需要结合例句才能把“目标值”与扣分相联系，读完可以准确复述，属于可选措辞优化。
- 检索增强生成及吞吐量的复述成立。找到馆规再拟回信，以及分别量度每小时处理量和单封起止时间，均正确。章末实验的资料命中、依据完整性和耗时有可操作的检验方法。
- 试读的五组入口与小白报告一致，功能名称和操作指引已对上。小白实测的外链包括 RAG 原论文和课程/词汇表；此次未选“评测集”，其通过意见不能说明这一项外链的主题正确。

## 上轮返修与独立核对

1. 英文书名改为独立标题，前两章把逻辑推断改写成根据线索作判断或分步判断，避免误导读者去查模型运行义的 inference。自测新增的样本、模型与训练链接符合句义。五组各有十二项，60 个正文释义入口与 60 个附录条目均存在；六个文件的本地相对路径、显式锚点及术语检查通过。
2. Benchmark 的末音节现写“马克”，MoE 给出可用的逐字母读法。Epoch 现写的 /ˈepək/ 可从 Merriam-Webster 的首项 ˈe-pək 核验，该词也有其他美式变体。[Merriam-Webster，Epoch](https://www.merriam-webster.com/dictionary/epoch)
3. 解码、温度现在通往具体的生成策略与参数文档，能查到对应内容。[Generation strategies](https://huggingface.co/docs/transformers/en/generation_strategies)；[Generation](https://huggingface.co/docs/transformers/en/main_classes/text_generation)
4. “评测集”当前链接跳转后标题为 *Migrate from OpenAI Evals*。正文说明此前的 Evals API 和控制台于 2026 年 11 月 30 日停用，并指导旧用户迁移。页面确实能打开，也提到少量样例，但它的任务是迁移旧评测。本词条应直达官方 *Evaluation best practices*，其中明确讲怎样定义目标、选择数据和指标，以及如何覆盖例外情况，与本书的退款练习相符。[当前落点](https://developers.openai.com/api/docs/guides/evals)；[核验过的评测专题](https://developers.openai.com/api/docs/guides/evaluation-best-practices)

将这一条的显示文字和目标一并改为“怎样选择评测数据与指标”及上述专题 URL 后，再按同版核验。
