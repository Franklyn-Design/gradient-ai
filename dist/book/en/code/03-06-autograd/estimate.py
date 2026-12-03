import numpy as np
import torch

areas = np.array([50.0, 70.0])
prices = np.array([106.0, 150.0])
if areas.ndim != 1 or areas.shape != prices.shape or areas.size == 0:
    raise ValueError("Give each area a sale price and include at least one home.")

quotes = 2 * areas + 4
print("Starting quotes", quotes.tolist())
print("Starting score", np.mean((quotes - prices) ** 2).item())

# Both homes share one offset. Track how the score changes with that offset.
area = torch.tensor(areas)
price = torch.tensor(prices)
offset = torch.tensor(4.0, dtype=torch.float64, requires_grad=True)
loss = ((2 * area + offset - price) ** 2).mean()
loss.backward()
print("Starting slope", offset.grad.item())

# Take one step using the old slope, then score the new quotes.
with torch.no_grad():
    offset -= 0.25 * offset.grad
    new_loss = ((2 * area + offset - price) ** 2).mean()
print("New offset", offset.item())
print("New score", new_loss.item())
