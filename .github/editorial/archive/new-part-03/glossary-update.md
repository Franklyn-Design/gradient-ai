# 词典更新

中英文各 132 条。本部新增 基础模型、规模定律、涌现、指令微调、系统提示词、奖励模型、基于人类反馈的强化学习、谄媚，每条均有双语解释、例子、主题索引、首讲回链和英语录音。

| 章节 | 词条与首次讲解锚点 |
|---|---|
| 第九章 | [预训练](../../../../docs/03-assistants/03-01-pretraining.md#pretraining)、[基础模型](../../../../docs/03-assistants/03-01-pretraining.md#base-model)、[规模定律](../../../../docs/03-assistants/03-01-pretraining.md#scaling-laws)、[涌现](../../../../docs/03-assistants/03-01-pretraining.md#emergence) |
| 第十章 | [微调](../../../../docs/03-assistants/03-02-instructions.md#fine-tuning)、[指令微调](../../../../docs/03-assistants/03-02-instructions.md#instruction-tuning)、[提示词](../../../../docs/03-assistants/03-02-instructions.md#prompt)、[系统提示词](../../../../docs/03-assistants/03-02-instructions.md#system-prompt) |
| 第十一章 | [奖励模型](../../../../docs/03-assistants/03-03-feedback.md#reward-model)、[基于人类反馈的强化学习](../../../../docs/03-assistants/03-03-feedback.md#rlhf)、[对齐](../../../../docs/03-assistants/03-03-feedback.md#alignment)、[谄媚](../../../../docs/03-assistants/03-03-feedback.md#sycophancy) |

发音文件位于 `site/dist/assets/pronunciation/`，含本部新增的录音、累计词条索引和按普通话音节断开的近似读音。

本书的“基础模型”使用英文 Base Model。奖励模型和 RLHF 沿用既有草稿中的固定锚点。网站重建脚本 `site/scripts/build_pronunciations.py` 为 RLHF 明确逐字母发音。
