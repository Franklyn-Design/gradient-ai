此次新增十六个词条，既有注意力与 Transformer 词条在新章中展开。

```markdown
<a id="term-convolution-kernel"></a>
### Convolution Kernel

| 项目 | 内容 |
|---|---|
| 全称 | Convolution Kernel |
| 中文 | 卷积核 |
| 读音 | /ˌkɑːnvəˈluːʃən ˈkɝːnəl/，近似“康沃卢申·克尔讷尔”。 |
| 别名 | 卷积核 |
| 一句话 | 一组在不同位置重复使用的数，规定局部各输入在加权求和时的系数。 |
| 小白类比 | 给一扇四格小窗写下各格的乘数，再拿它扫过贴纸。 |
| 难度 | ⭐⭐☆☆☆ |
| 首次讲解 | [第二十七章　卷积核](../docs/04-deep-learning/04-05-convolution.md#kernel) |
| 相关词 | [特征图](#term-feature-map) |

<a id="term-feature-map"></a>
### Feature Map

| 项目 | 内容 |
|---|---|
| 全称 | Feature Map |
| 中文 | 特征图 |
| 读音 | /ˈfiːtʃər mæp/，近似“菲彻尔·麦普”。 |
| 别名 | 特征图 |
| 一句话 | 将同一类局部响应按计算位置排列得到的一张数值表。 |
| 小白类比 | 在每扇小窗对应的位置记下黑白差，叠成一张位置表。 |
| 难度 | ⭐⭐☆☆☆ |
| 首次讲解 | [第二十七章　特征图](../docs/04-deep-learning/04-05-convolution.md#map) |
| 相关词 | [卷积核](#term-convolution-kernel) |

<a id="term-cnn"></a>
### Convolutional Neural Network

| 项目 | 内容 |
|---|---|
| 全称 | Convolutional Neural Network |
| 中文 | 卷积神经网络 |
| 读音 | /ˌkɑːnvəˈluːʃənəl ˈnʊrəl ˈnɛtwɝːk/，近似“康沃卢申讷尔·纽若尔·奈特沃克”；CNN 按 C、N、N 三个字母读。 |
| 别名 | CNN |
| 一句话 | 采用卷积类计算层提取局部信息的[神经网络](#term-neural-network)。 |
| 小白类比 | 几扇小窗各留下自己的线索，后面的层再把邻近的线索合起来。 |
| 难度 | ⭐⭐☆☆☆ |
| 首次讲解 | [第二十七章　卷积神经网络](../docs/04-deep-learning/04-05-convolution.md#network) |
| 相关词 | [卷积核](#term-convolution-kernel)、[特征图](#term-feature-map) |

<a id="term-cross-correlation"></a>
### Cross-correlation

| 项目 | 内容 |
|---|---|
| 全称 | Cross-correlation |
| 中文 | 互相关 |
| 读音 | /ˌkrɔːs ˌkɔːrəˈleɪʃən/，近似“克罗斯·科若雷申”。 |
| 别名 | 互相关 |
| 一句话 | 本章指在各位置用未经翻转的实数模板与局部输入逐项相乘再相加的运算。 |
| 小白类比 | 把小窗原样放到格子上，逐格对应，保持原来的朝向。 |
| 难度 | ⭐⭐☆☆☆ |
| 首次讲解 | [第二十七章　互相关](../docs/04-deep-learning/04-05-convolution.md#convention) |
| 相关词 | [卷积核](#term-convolution-kernel) |

<a id="term-hidden-state"></a>
### Hidden State

| 项目 | 内容 |
|---|---|
| 全称 | Hidden State |
| 中文 | 隐藏状态 |
| 读音 | /ˈhɪdən steɪt/，近似“希登 斯代特”。 |
| 别名 | 无 |
| 一句话 | 处理到某一步时留下的一组内部数值，可以供后续步骤使用。 |
| 小白类比 | 第四班能读到什么，取决于第三班写在便条上的内容。 |
| 难度 | ⭐⭐⭐☆☆ |
| 首次讲解 | [第二十八章　传了四班，那张借书单还记得什么？](../docs/04-deep-learning/04-06-recurrent.md) |
| 相关词 | [循环神经网络](#term-rnn) |

<a id="term-rnn"></a>
### RNN

| 项目 | 内容 |
|---|---|
| 全称 | Recurrent Neural Network |
| 中文 | 循环神经网络 |
| 读音 | 读作 R-N-N。 |
| 别名 | RNN |
| 一句话 | 逐个处理输入，把上一步留下的数和这一步的输入合起来，写出新的中间记录。 |
| 小白类比 | 每班沿用同一份手册，根据上班的便条和眼前的新消息写交接纸。 |
| 难度 | ⭐⭐⭐☆☆ |
| 首次讲解 | [第二十八章　传了四班，那张借书单还记得什么？](../docs/04-deep-learning/04-06-recurrent.md) |
| 相关词 | [隐藏状态](#term-hidden-state) |

<a id="term-lstm"></a>
### LSTM

| 项目 | 内容 |
|---|---|
| 全称 | Long Short-Term Memory |
| 中文 | 长短期记忆网络 |
| 读音 | 读作 L-S-T-M。 |
| 别名 | LSTM |
| 一句话 | 一种能控制旧内容保留多少、新内容写入多少的递归计算结构。 |
| 小白类比 | 交班纸单留一栏记取书馆，遇到改期消息可以保留原馆名。 |
| 难度 | ⭐⭐⭐☆☆ |
| 首次讲解 | [第二十八章　传了四班，那张借书单还记得什么？](../docs/04-deep-learning/04-06-recurrent.md) |
| 相关词 | [循环神经网络](#term-rnn) |

<a id="term-query-vector"></a>
### Query Vector

| 项目 | 内容 |
|---|---|
| 全称 | Query Vector |
| 中文 | 查询向量 |
| 读音 | /ˈkwɪri ˈvɛktər/，近似“奎里 维克特”。 |
| 别名 | 无 |
| 一句话 | 表示当前想从其他位置找什么的一列数。 |
| 小白类比 | 图书馆先写下问题，再拿问题和各卡的卡面提示比较。 |
| 难度 | ⭐⭐⭐☆☆ |
| 首次讲解 | [第二十九章　找取书地点，哪张卡片值得多看一眼？](../docs/04-deep-learning/04-07-attention.md) |
| 相关词 | [Attention](#term-attention) |

<a id="term-key-vector"></a>
### Key Vector

| 项目 | 内容 |
|---|---|
| 全称 | Key Vector |
| 中文 | 键向量 |
| 读音 | /kiː ˈvɛktər/，近似“基 维克特”。 |
| 别名 | 无 |
| 一句话 | 用来与本次问题比较、决定一条记录受到多少重视的一列数。 |
| 小白类比 | 卡面上写着取书地点，方便提问者判断该不该看这张卡。 |
| 难度 | ⭐⭐⭐☆☆ |
| 首次讲解 | [第二十九章　找取书地点，哪张卡片值得多看一眼？](../docs/04-deep-learning/04-07-attention.md) |
| 相关词 | [查询向量](#term-query-vector) |

<a id="term-value-vector"></a>
### Value Vector

| 项目 | 内容 |
|---|---|
| 全称 | Value Vector |
| 中文 | 值向量 |
| 读音 | /ˈvæljuː ˈvɛktər/，近似“瓦柳 维克特”。 |
| 别名 | 无 |
| 一句话 | 从某个位置实际取出的内容，用一列数表示。 |
| 小白类比 | 卡面告诉你是否值得翻开，卡内才写读者去哪个馆。 |
| 难度 | ⭐⭐⭐☆☆ |
| 首次讲解 | [第二十九章　找取书地点，哪张卡片值得多看一眼？](../docs/04-deep-learning/04-07-attention.md) |
| 相关词 | [键向量](#term-key-vector) |

<a id="term-self-attention"></a>
### Self-Attention

| 项目 | 内容 |
|---|---|
| 全称 | Self-Attention |
| 中文 | 自注意力 |
| 读音 | /sɛlf əˈtɛnʃən/，近似“塞尔夫 额滕申”。 |
| 别名 | 无 |
| 一句话 | 同一组输入位置各自产生问题、提示与内容，并按匹配程度交换信息。 |
| 小白类比 | 一句话中的每张词卡都能向这句话中允许查看的位置提问。 |
| 难度 | ⭐⭐⭐☆☆ |
| 首次讲解 | [第三十章　把“我 借 书”译出来，三张词卡怎样走完全程？](../docs/04-deep-learning/04-08-transformer.md) |
| 相关词 | [Attention](#term-attention) |

<a id="term-cross-attention"></a>
### Cross-Attention

| 项目 | 内容 |
|---|---|
| 全称 | Cross-Attention |
| 中文 | 交叉注意力 |
| 读音 | /krɔs əˈtɛnʃən/，近似“克罗斯 额滕申”。 |
| 别名 | 无 |
| 一句话 | 一组位置提出问题，从另一组位置取回按匹配程度混合的内容。 |
| 小白类比 | 写英文译文时，每个英文位置都可以向中文原句询问信息。 |
| 难度 | ⭐⭐⭐☆☆ |
| 首次讲解 | [第三十章　把“我 借 书”译出来，三张词卡怎样走完全程？](../docs/04-deep-learning/04-08-transformer.md) |
| 相关词 | [Attention](#term-attention) |

<a id="term-residual-connection"></a>
### Residual Connection

| 项目 | 内容 |
|---|---|
| 全称 | Residual Connection |
| 中文 | 残差连接 |
| 读音 | /rɪˈzɪdʒuəl kəˈnɛkʃən/，近似“里齐朱尔 克内克申”。 |
| 别名 | 无 |
| 一句话 | 把一路输入绕过中间计算，与该计算的输出相加。 |
| 小白类比 | 在原稿上叠加修订量，原来的信息仍有一条直接通过的路。 |
| 难度 | ⭐⭐⭐☆☆ |
| 首次讲解 | [第三十章　把“我 借 书”译出来，三张词卡怎样走完全程？](../docs/04-deep-learning/04-08-transformer.md) |
| 相关词 | [Neural Network](#term-neural-network) |

<a id="term-layer-normalization"></a>
### Layer Normalization

| 项目 | 内容 |
|---|---|
| 全称 | Layer Normalization |
| 中文 | 层归一化 |
| 读音 | /leɪər ˌnɔrmələˈzeɪʃən/，近似“莱尔 诺默勒泽申”。 |
| 别名 | 无 |
| 一句话 | 本章在每个位置内部，根据这一行各列的均值和方差校准尺度，再施加可学习的缩放和平移。 |
| 小白类比 | 同一张卡上的几项数彼此比较，各张卡各算自己的基准。 |
| 难度 | ⭐⭐⭐☆☆ |
| 首次讲解 | [第三十章　把“我 借 书”译出来，三张词卡怎样走完全程？](../docs/04-deep-learning/04-08-transformer.md) |
| 相关词 | [Normalization](#term-normalization) |

<a id="term-softmax"></a>
### Softmax

| 项目 | 内容 |
|---|---|
| 全称 | Softmax |
| 中文 | 软最大函数 |
| 读音 | /ˈsɔftmæks/，近似“索夫特麦克斯”。 |
| 别名 | 无 |
| 一句话 | 把各个分数取指数，再各除以所有指数之和，得到总和为一的正份额。 |
| 小白类比 | 两张取书卡得分都是零，换算后各拿一半份额。 |
| 难度 | ⭐⭐⭐☆☆ |
| 首次讲解 | [第二十九章　找取书地点，哪张卡片值得多看一眼？](../docs/04-deep-learning/04-07-attention.md) |
| 相关词 | [注意力](#term-attention) |


<a id="term-decoder"></a>
### Decoder

| 项目 | 内容 |
|---|---|
| 全称 | Decoder |
| 中文 | 解码器 |
| 读音 | /diːˈkoʊdər/，近似“迪科德尔”。 |
| 别名 | 无 |
| 一句话 | 在本章的翻译结构中，根据已有的译文和原文表示，计算下一词各候选的分数。 |
| 小白类比 | 译文已经写出“I”，生成侧可以结合这一词和中文原句给后继词打分。 |
| 难度 | ⭐⭐⭐☆☆ |
| 首次讲解 | [第三十章　把“我 借 书”译出来，三张词卡怎样走完全程？](../docs/04-deep-learning/04-08-transformer.md) |
| 相关词 | [Transformer](#term-transformer) |

```
