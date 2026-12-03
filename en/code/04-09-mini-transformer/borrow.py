"""Run on the CPU with python borrow.py. Requires PyTorch and no data download."""
import torch
from torch import nn

# Inputs and answers share one vocabulary, indexed from 0 to 5 from left to right.
words = ["A", "B", "borrow", "East", "West", "return"]
records = ["A borrow East", "B borrow West", "A return West", "B return East"]
rows = torch.tensor([[words.index(word) for word in row.split()] for row in records])
inputs = rows[:, :-1]  # Send the first two words of each row to the network.
targets = rows[:, 1:]  # Shift left by one to get the two words to predict.


class TinyBook(nn.Module):
    def __init__(self, vocab_size, width=16):
        super().__init__()
        self.word = nn.Embedding(vocab_size, width)  # A learnable row of numbers for each word.
        self.position = nn.Embedding(2, width)  # This experiment accepts two positions.
        self.qkv = nn.Linear(width, 3 * width)  # Produce queries, keys and values together.
        self.mix = nn.Linear(width, width)  # Map the retrieved content back to the original width.
        self.norm1 = nn.LayerNorm(width)  # Normalize across the columns at each position.
        self.ff = nn.Sequential(nn.Linear(width, 32), nn.ReLU(), nn.Linear(32, width))
        self.norm2 = nn.LayerNorm(width)  # Normalize again after the position-wise network.
        self.readout = nn.Linear(width, vocab_size)  # Score each of the six candidates.

    def forward(self, ids):
        length = ids.shape[1]  # Number of input positions per row.
        x = self.word(ids) + self.position(torch.arange(length, device=ids.device))
        q, k, v = self.qkv(x).chunk(3, dim=-1)  # Split the columns into three equal groups.
        scores = (q @ k.transpose(-2, -1)) / (q.shape[-1] ** 0.5)
        future = torch.ones(length, length, dtype=torch.bool, device=ids.device).triu(1)
        scores = scores.masked_fill(future, float("-inf"))  # Hide positions strictly in the future.
        shares = scores.softmax(dim=-1)  # Divide shares among positions for the same query.
        x = self.norm1(x + self.mix(shares @ v))  # Retrieve content by share and add it to the input.
        x = self.norm2(x + self.ff(x))  # Each position uses the same small network separately.
        return self.readout(x)


def main():
    torch.manual_seed(7)  # Repeat the initialization in the same software environment.
    torch.set_num_threads(1)  # One CPU thread is enough for this tiny experiment.
    net = TinyBook(len(words))
    optimizer = torch.optim.Adam(net.parameters(), lr=0.02)
    for _ in range(240):
        optimizer.zero_grad()  # Clear the previous gradients.
        logits = net(inputs)  # Produce 4 × 2 × 6 scores.
        loss = nn.functional.cross_entropy(logits.flatten(0, 1), targets.flatten())
        loss.backward()  # Trace the average loss over eight predictions back to the parameters.
        optimizer.step()  # Update, then practise again on the same records.

    with torch.no_grad():
        logits = net(inputs)
        print("Output shape", list(logits.shape))
        for row, guess in zip(records, logits[:, 1].argmax(-1)):
            print(" ".join(row.split()[:2]), "→", words[guess.item()])
        # Swap all four second input cards while leaving the first cards in place.
        swapped = inputs.clone()
        swapped[:, 1] = torch.where(inputs[:, 1] == words.index("borrow"),
                                    words.index("return"), words.index("borrow"))
        unchanged = torch.allclose(logits[:, 0], net(swapped)[:, 0], atol=1e-6, rtol=0)
        print("First-row scores unchanged after swapping the second card", unchanged)
        print("Correct at the second position", (logits[:, 1].argmax(-1) == targets[:, 1]).sum().item(), "/ 4")


if __name__ == "__main__":
    main()
