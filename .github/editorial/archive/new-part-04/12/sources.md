# 第 12 章编辑核查

- 收稿的普通聊天、全量历史逐轮重算、焊死参数、清空工作台与清除存储分开处理。通常推理无须更新权重，应用可以送入历史、截取、压缩或另行检索，缓存也可复用。公开 API 是实例，不声称所有界面都用同一实现。[对话状态官方说明](https://developers.openai.com/api/docs/guides/conversation-state)
- 文件提取并非单一路径，可取文本，也可使用页面图像，长文件可以选段。[文件输入官方说明](https://developers.openai.com/api/docs/guides/file-inputs)
- Liu 等 2023 年预印、TACL 2024 出版，任务为多文档问答与键值检索，测量回答表现随证据位置改变；正文不把准确率曲线当成注意力权重，不推断所有新模型问题相同。[正式论文](https://aclanthology.org/2024.tacl-1.9/)
- 个人账户保留、访问、后续训练用途与企业工作区条款独立；不把删除操作等同立即清除服务端数据，不断言所有产品的默认设置或期限。[ChatGPT 数据控制](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt) · [企业隐私](https://openai.com/enterprise-privacy/)
- 四段演练说明完全自编。中文用泰山300/317米，英文按写作卡本地化为埃菲尔铁塔30/47米。都是演练表单约定的虚构高度，与现实地标分开。两版只改第三段单个数值，给出明载、缺项和引文三个问题。纸面答案检查文本，不宣称对第三方产品的实测成绩。若要独立考察引文，另开新会话跳过前两问。[地标资料，泰山](https://whc.unesco.org/en/list/437/) · [地标资料，埃菲尔铁塔](https://www.toureiffel.paris/en/the-monument/key-figures)
