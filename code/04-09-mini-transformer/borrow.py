"""用 CPU 运行：python borrow.py；仅需 PyTorch，无需下载数据。"""
import torch
from torch import nn

# 用一套词表同时表示输入和答案，索引从左到右依次为 0 到 5。
words = ["甲", "乙", "借", "东", "西", "还"]
records = ["甲 借 东", "乙 借 西", "甲 还 西", "乙 还 东"]
rows = torch.tensor([[words.index(word) for word in row.split()] for row in records])
inputs = rows[:, :-1]  # 每行前两词送入网络。
targets = rows[:, 1:]  # 整行左移一格，得到两个要猜的词。


class TinyBook(nn.Module):
    def __init__(self, vocab_size, width=16):
        super().__init__()
        self.word = nn.Embedding(vocab_size, width)  # 给每个词一行可学习的数。
        self.position = nn.Embedding(2, width)  # 本实验只接收两个位置。
        self.qkv = nn.Linear(width, 3 * width)  # 一次生成查询、键和值。
        self.mix = nn.Linear(width, width)  # 把取回的内容映回原宽度。
        self.norm1 = nn.LayerNorm(width)  # 沿每个位置的列校准尺度。
        self.ff = nn.Sequential(nn.Linear(width, 32), nn.ReLU(), nn.Linear(32, width))
        self.norm2 = nn.LayerNorm(width)  # 逐位置网络后的第二次校准。
        self.readout = nn.Linear(width, vocab_size)  # 给六个候选分别打分。

    def forward(self, ids):
        length = ids.shape[1]  # 一行输入里有几个位置。
        x = self.word(ids) + self.position(torch.arange(length, device=ids.device))
        q, k, v = self.qkv(x).chunk(3, dim=-1)  # 按列均分成三份。
        scores = (q @ k.transpose(-2, -1)) / (q.shape[-1] ** 0.5)
        future = torch.ones(length, length, dtype=torch.bool, device=ids.device).triu(1)
        scores = scores.masked_fill(future, float("-inf"))  # 遮住严格位于将来的格子。
        shares = scores.softmax(dim=-1)  # 只在同一个问题的候选位置之间分配份额。
        x = self.norm1(x + self.mix(shares @ v))  # 按份额取内容，再加回原输入。
        x = self.norm2(x + self.ff(x))  # 各位置分别处理，共用一套小网络。
        return self.readout(x)


def main():
    torch.manual_seed(7)  # 相同软件环境下重复初始化。
    torch.set_num_threads(1)  # 极小的 CPU 实验只需要一个计算线程。
    net = TinyBook(len(words))
    optimizer = torch.optim.Adam(net.parameters(), lr=0.02)
    for _ in range(240):
        optimizer.zero_grad()  # 清去上一次的斜率。
        logits = net(inputs)  # 产生 4 × 2 × 6 个分数。
        loss = nn.functional.cross_entropy(logits.flatten(0, 1), targets.flatten())
        loss.backward()  # 根据八个预测位置的平均损失追溯各参数。
        optimizer.step()  # 更新后再用同一组记录练习。

    with torch.no_grad():
        logits = net(inputs)
        print("输出形状", list(logits.shape))
        for row, guess in zip(records, logits[:, 1].argmax(-1)):
            print(" ".join(row.split()[:2]), "→", words[guess.item()])
        # 四行同时交换第二张输入卡，第一张输入卡原样保留。
        swapped = inputs.clone()
        swapped[:, 1] = torch.where(inputs[:, 1] == words.index("借"),
                                    words.index("还"), words.index("借"))
        unchanged = torch.allclose(logits[:, 0], net(swapped)[:, 0], atol=1e-6, rtol=0)
        print("换第二张卡，第一行分数相同", unchanged)
        print("第二个位置答对", (logits[:, 1].argmax(-1) == targets[:, 1]).sum().item(), "/ 4")


if __name__ == "__main__":
    main()
