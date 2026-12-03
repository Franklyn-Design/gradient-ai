# 第三十一章 · 专家终审第二轮

送审版本 3d5d1e8f37b018c7b2d80030e49dffcca0179ba0993291e0ff48ace9ae128442

已读逐章初审原文 SHA256 ba57a576699f612147480f9e6ab67ca1cf0bb1c2229a3f4344e67fdf82359bfa

结论 revise

准确性 9/10，深度 8/10。

初审复核。按第 21 章的安装路径，把 borrow.py 与 .venv 并排的说明已经与两系统命令吻合。Linux 实际使用 Python 3.12.14、PyTorch 2.15.0+cpu，原脚本报 [4, 2, 6]、东/西/西/东、True、4 / 4。Windows 路径经对照，本审未在 Windows 或 macOS 运行。换动作不会改变第一行的可见输入，换人名才允许改变第一行分数，互动两项的陈述与代码成立。

独立检查。逐行核对错开一位的输入和目标、每头宽 16、三角掩码、交叉熵平均八个位置、逐行层归一化。只在临时副本交换“借”的两个目的地，实测西/东/西/东、True、4 / 4。另一个临时副本取消 masked_fill，四地点仍全对但整行不变性为 False，说明书中两个验收项确能检出不同故障。四条训练记录全对的外推限制表述准确。练习可从章节下载，安装章、词条和回目录路径均可达。

返修。实战模板要求提供难度、预期费用和 B 类挑战。开头目前只有耗时；请标出难度及本地运行费用，并补可单独验收的简短挑战，例如合上示例后按可见范围写一个两行掩码，再核对恰好右上角不可见及换词测试。这样已会运行的读者有一次独立实现机会。

依据。PyTorch《Embedding》定义有限词表的查表操作，《CrossEntropyLoss》明确输入为尚未归一化的类别分数；以类别索引为目标符合脚本的 logits 和 targets。[Embedding](https://docs.pytorch.org/docs/2.15/generated/torch.nn.Embedding.html) · [CrossEntropyLoss](https://docs.pytorch.org/docs/2.15/generated/torch.nn.CrossEntropyLoss.html)
