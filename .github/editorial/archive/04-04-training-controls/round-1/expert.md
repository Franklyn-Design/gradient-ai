第二十六章工程终审，第一轮

送审版本 d68e7b8f184f94bddb3bd341414ad7ff130d3ba7424009df177748086e86705e。工作树四份文件逐个吻合出版清单，暂存区生成的整包版本亦一致。初审原文 SHA-256 为 3ea56928d0229f52cbd5fe3e4ca011f713b681aef9cd5b1c4bcc4f9cb847d79a。

初审复核

1. “少算了为何还要减”这一回读点成立。正文给了负坡度和更新方向，读者推得 0−0.5×(−2)=1，符号正确。把这一行放到对照表前能帮助第一次见到负坡度的读者。
2. 练习的“两张订单的算例”存在指代歧义，意见成立。甲丙、乙丁合计四张，实际要从两批依次更新的计算中举例，建议按初审原话修改。
3. 读者对小数袋、负输入刻度、0.2 罚项的限制理解均成立。纸上可连续调整加数，本例标准差等于 1，中心化只影响截距；换其他尺度时系数也可能改变。罚项只体现对候选规则的偏好。其对照加数 2 和 6 的表述，分别用于旧输入和标准化输入，两条规则对 4 盒都给 10。
4. 图中验证时点的解读成立。正文用“各看一次”定义一轮，验证不构成轮次。图还应画出本轮尚有批次时回到取单的边，目前一次调数后只画了进入轮末验证的路径。建议补判断节点和循环，让图也能走完读者演算的两次更新。
5. 独立复核读者所有复述和补算。初始和两种步幅的平均半平方分数分别为 2.5、1、8.5。两批依次更新时坡度 −1、−2.5，加数 0.5、1.75，对应全体分数确为 1.625、0.53125。反序终点 1.25。固定起点、等大组时组均坡度的平均等于全体坡度，依次更新时不能套此等式。每轮四张且每批两张、每批一更新，故两轮更新四次。初审已能独立完成练习。

独立事实、来源与导航

- 独立计算甲、乙规则的四笔偏差为 (1,−1,1,−1)、(2,0,0,−2)。原分数 0.5、1，额外项 0.8、0.2，合计 1.3、1.2。文章明确仅罚每盒系数、用验证集比较实际误差。用每百盒表示输入，其数值变为原来的 1/100，输出相同要求新系数变为原来的 100 倍，固定惩罚强度时平方项确会放大一万倍。《动手学深度学习》的 Weight Decay 源稿支持平方权重罚项和常不惩罚偏置的做法。[官方教材源码](https://github.com/d2l-ai/d2l-en/blob/master/chapter_linear-regression/weight-decay.md)
- 本文将归一化限定为广义数值缩放，并明确不同书和工具的约定可能不同。Google 的 Numerical data: Normalization 同样在此范围讨论 z-score。均值 2、总体标准差 1、4 盒换算为 +2 均正确；训练时拟合、验证和预测时复用，以及零方差处理均有 scikit-learn 文档支持。三个词条首次讲解和相关词锚点有效，宽式 IPA 可与 Cambridge 的美式读音对应。目录、第二十五章末尾和本章首尾导航均通向实存页面。[Google 归一化教程](https://developers.google.com/machine-learning/crash-course/numerical-data/normalization) · [StandardScaler](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.StandardScaler.html)
- 建议替换第 84 行的小批量引用。我的环境访问 d2l.ai 三个生成页得到 HTTP 403，未能验证原指针在当前站点的最终渲染结果。主笔报告观察到重定向；不同发布版本可能合并过页面，故不把“当前页面确定失效”作为结论。官方教材仓库内 sgd.md 标题为 Stochastic Gradient Descent，minibatch-sgd.md 标题为 Minibatch Stochastic Gradient Descent，并有 sec_minibatch_sgd 锚。本稿需要的正是后者的小批平均与更新，采纳主笔计划改用可核验的官方教材原文。[Minibatch Stochastic Gradient Descent](https://github.com/d2l-ai/d2l-en/blob/master/chapter_optimization/minibatch-sgd.md)

准确性 9/10，深度 8/10。结论 revise。建议本轮合并修正练习指代、更新流程图与小批量文献指向，并补出首次更新的负号演算，再以新版本送两审。
