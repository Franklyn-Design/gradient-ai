# 查证记录

核对 Ouyang 等人的示范、排序流程与 Hugging Face 对话模板文档。区分消息角色、角色正文和模板控制信息；系统说明由产品方传入，普通用户写的角色要求不能升级为系统消息。两种语气均保留事实和任务。用可手抄的对话视图与可复做的三句对照呈现。

- [Ouyang et al.](https://arxiv.org/abs/2203.02155) report human demonstrations, comparison data and subsequent policy optimization. Results of the combined procedure cannot be assigned to demonstrations alone.
- [Self-Instruct](https://arxiv.org/abs/2212.10560) documents generated instruction data and filtering.
- [Hugging Face chat templates](https://huggingface.co/docs/transformers/chat_templating) documents role, content, model-specific control tokens and the generation prompt.
