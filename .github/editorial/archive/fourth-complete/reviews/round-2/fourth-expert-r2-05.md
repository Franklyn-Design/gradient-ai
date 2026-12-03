# 第二十七章 · 专家终审第二轮

送审版本 3d5d1e8f37b018c7b2d80030e49dffcca0179ba0993291e0ff48ace9ae128442

已读逐章初审原文 SHA256 c0ba3084f70734a9c9b95adea21a2b8e56c50755caaef288ddd24fd539330b06

结论 pass

准确性 9/10，深度 9/10。

初审复核。六处响应与峰值平移的复述成立。PyTorch 的 conv2d 扫原图实得上排 0、2、0，下排 1、1、0。互相关保留模板方向，翻转固定模板后成 0、−2、0 和 −1、−1、0。把两排边同时右移的纸上例题使用另一张三行完全一样的输入图，得到 0、0、2。读者把卷积核、特征图和互相关分别对应乘数、输出表和运算约定，成立。

独立检查。六个有效窗口、每窗四个乘数、共享前后 24 对 4 个参数的比较均在同一无偏置条件下成立。平移示范限定有效窗口、步幅和边界；同加常数之所以抵消，是这个特定模板和为零。页面互动按行列从原图重算右列和减左列和。目录与前后章可达，四个术语的中英文、读音与首次讲解锚点对应正确。没有待修的读者卡点。

依据。D2L 的《Convolutions for Images》6.2.1 展示二维互相关，PyTorch 的 Conv2d 定义明确其算子为 valid 2D cross-correlation。[D2L](https://d2l.ai/chapter_convolutional-neural-networks/conv-layer.html) · [Conv2d](https://docs.pytorch.org/docs/2.15/generated/torch.nn.Conv2d.html)
