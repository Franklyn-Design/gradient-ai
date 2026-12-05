# 第 13 章编辑核查

- 知识截止按模型版本标注，为训练所覆盖信息的大致时间边界，不保证截止前完整、也不排除工具提供新的事实。[公开模型说明](https://developers.openai.com/api/docs/models/compare)
- Lewis 等 2020 年 NeurIPS 提出并研究一种具体的检索增强生成模型，其训练过程不能与部署后的每次新检索混同。公开产品的搜索或引注机制未作统一推断。[原论文](https://proceedings.neurips.cc/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html)
- 原文引注能否支持生成文本及其覆盖度有专门的评测工作，正文只给出读者可操作的逐条判读，不使用跨产品失败率。[Gao 等，EMNLP 2023](https://aclanthology.org/2023.emnlp-main.398/)
- 纸面与网页练习用一份真实的一手文件，三条陈述是教学拟制而非转录聊天输出。下载并渲染赛事主办方 1 页终场报告，691,252 bytes，SHA-256 为 ae99cab8d32bdb61a6e011f529af287f8a3eb9f102ee0d52b272a5eaf72d2491。原页上方见柏林、全场 2–1、半场 0–0；中央时间轴图例为第 47、73、86 分钟的三粒进球，第 73 分钟对应英格兰 24 号 Cole Palmer。页上并无采访引语。纯文本抽取遗漏了图内元素，按原页视觉位置核实。三条判读依次为支持、部分支持、不支持（原文相反）。如无法取得原页，单列未核实；正文给出本次人工查过的信息以便离线训练。[UEFA 官方 PDF](https://www.uefa.com/newsfiles/EURO/2024/2036211_FR.pdf) · [UEFA 独立的历届决赛赛果页面](https://www.uefa.com/uefaeuro/history/news/0259-0e5e039dd8b6-ac24fc62a240-1000/)
