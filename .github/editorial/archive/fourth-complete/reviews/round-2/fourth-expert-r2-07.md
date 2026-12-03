# 第二十九章 · 专家终审第二轮

送审版本 3d5d1e8f37b018c7b2d80030e49dffcca0179ba0993291e0ff48ace9ae128442

已读逐章初审原文 SHA256 b908c5f7eac63392ef15b56f7f34157bf992ec2bf11c28f88930955e797c944f

结论 revise

准确性 9/10，深度 8/10。

初审复核。纸上 4 比 1 的份额为手工假设，第一张卡也改成西馆后，西馆得到全部五枚，复述成立。网页六档按 n 和 5−n 计算。正文在缩放后使用 softmax；两个零分对应两个指数值一，各占一半，两处正文链接均进专条，成立。

独立检查。键和值改变的后果分别在固定另一部分、固定查询的条件下说明。有限实数下每项取得严格正份额是数学性质；纸上零枚及显式遮挡另外说明。缩放除数对应键的维数，四维除二。部分位置份额高并不能验证卡内内容为真。正文、术语页、练习和前后翻页相符。

返修。目录的第二十九章导语还把“卡片标签”链接到 term-label，实际条目解释监督学习中的目标。此处比较的是键，应使用“卡面提示”或链接“键向量”。原读者检查了正文两处 softmax，未检查这条独立入口。标题下再补概念篇所需难度。

依据。论文《Attention Is All You Need》3.2.1 给出 softmax(QKᵀ/√dₖ)V，D2L《Attention Scoring and Masking》解释缩放与屏蔽。[论文](https://arxiv.org/html/1706.03762v7) · [D2L](https://d2l.ai/chapter_attention-mechanisms-and-transformers/attention-scoring-functions.html)
