import numpy as np
import torch

areas = np.array([50.0, 70.0])
prices = np.array([106.0, 150.0])
if areas.ndim != 1 or areas.shape != prices.shape or areas.size == 0:
    raise ValueError("请给每个面积配一个成交价，并至少保留一套房。")

quotes = 2 * areas + 4
print("起点报价", quotes.tolist())
print("起点分数", np.mean((quotes - prices) ** 2).item())

# 两套房共用同一个加数，只追踪分数对这个加数的变化率。
area = torch.tensor(areas)
price = torch.tensor(prices)
offset = torch.tensor(4.0, dtype=torch.float64, requires_grad=True)
loss = ((2 * area + offset - price) ** 2).mean()
loss.backward()
print("起点坡度", offset.grad.item())

# 用旧坡度只走一步，再按照新报价重新打分。
with torch.no_grad():
    offset -= 0.25 * offset.grad
    new_loss = ((2 * area + offset - price) ** 2).mean()
print("新加数", offset.item())
print("新分数", new_loss.item())
