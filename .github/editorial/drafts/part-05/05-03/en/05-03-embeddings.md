# Chapter 34 · On Whose Map Are the East and West Gates Neighbours?

[Contents](../../README.md) · [Part V introduction](../00-guide/part-5.md)

You’re waiting at the east gate. Your ride pulls up at the west gate. “I’m waiting at the east gate” and “I’m waiting at the west gate” both sound perfectly natural. Replace the gate with “the cafeteria”, and you might look for your ride somewhere else entirely. The previous chapter showed how pieces of text get IDs. If the east gate happens to get ID 3 and the west gate gets 98, how could a text predictor learn that the two names have something in common?

<a id="learning-map"></a>
## Draw a Map of What People Use a Place For

Take a sheet of squared paper. One step right stands for one more pickup message. One step up stands for one more message about eating. Here are invented counts for this exercise. Each message is counted once and all the counts come from the same batch.

| Place | Pickup messages | Meal messages |
|---|---:|---:|
| East gate | 4 | 0 |
| West gate | 3 | 1 |
| Station | 2 | 0 |
| Cafeteria | 0 | 4 |

Mark the east gate by walking your pencil four squares right from the origin. To mark the west gate, go three right and one up from the origin. The gates differ by just one square horizontally and one vertically. The cafeteria sits towards the upper left. Your drawing can now answer a narrow question. Which places were **used in similar ways** in these messages? If you actually find yourself at the wrong gate, follow the signs on campus. Nobody measured the number of metres between the gates for this map.

Write “how far right, how far up” as an ordered list of numbers and you have a [vector](../../appendix/glossary.md#term-vector). The east gate gets (4, 0) and the west gate gets (3, 1). Giving each object a position described by numbers so that its relationships can be computed is the idea behind an [embedding](../../appendix/glossary.md#term-embedding). An ID helps you retrieve the east gate’s row. The numbers *in* the row do the work of comparison. Reassign every place ID and move the rows to match, and you needn’t move a single dot on the drawing.

## Choose Your Ruler Before You Choose a Neighbour

Use a ruler to measure straight-line distances. From the east gate to the west gate is the diagonal across a one-square cell, longer than one unit but shorter than two. From the east gate to the station is exactly two units. To reach the cafeteria you’d cross the diagonal of a square four units wide. The west gate is the east gate’s nearest neighbour by this measure.

Now change the question. Only two messages mentioned pickups at the station, but like the east gate, it had no meal messages. Suppose you care only what people usually mention each place *for*. Divide each count by the total number of messages about its place. The east gate becomes (1, 0), the station becomes (1, 0), and the west gate becomes (three quarters, one quarter). The station now sits right on the east gate. Every message stayed the same. The first map included how often people mentioned each place. The second compares the proportions of its uses. If nobody mentioned a place at all, leave its row blank. There’s no positive total to divide by.

```mermaid
flowchart LR
 A["The same pickup and meal messages"] --> B["Count messages at each place"]
 A --> C["Compare each place’s shares"]
 B --> D["Nearest to east gate is west gate"]
 C --> E["Station coincides with east gate"]
```

## Where Does a Predictor Get Its Own Coordinates?

On paper you named the axes and then counted messages. A common approach in software starts with a row of adjustable numbers for every [token](../../appendix/glossary.md#term-token). Given an ID, the program retrieves the corresponding row. A real place name might split into several pieces, each of which starts with its own lookup. Our drawing gave each whole place one dot to keep the arithmetic small. [PyTorch’s embedding lookup, with input and output examples](https://docs.pytorch.org/docs/stable/generated/torch.nn.Embedding.html)

Suppose many old messages start “At the east gate” or “At the west gate” and continue “waiting for you”. Using the numbers it looks up, the predictor scores possible continuations. If it scores the continuation that actually occurred too low, the learning procedure can adjust the numbers involved, including those in the place’s row. Over many examples the two places may come to play similar roles in scoring “waiting for you”. The learning objective doesn’t specify that any one column must mean “pickup” or that the coordinates of the gates must coincide. A phone that offers the same continuation at both gates still can’t tell your ride where to go from that continuation alone.

## Try It: Two More Messages Come In

Return to the original table and add two messages about eating at the west gate. Move its dot. Has the east gate’s nearest neighbour changed? What happens if you use the proportions instead?

<details><summary>Check the answer on both maps</summary>

The west gate moves to (3, 3). Getting there from the east gate takes three units in the vertical direction alone, so the straight-line distance is more than two. The station is still exactly two units from the east gate, closer than either the west gate or the cafeteria. On the map of proportions, half the west gate’s messages are about pickups and half about meals. Pickups still account for every message at both the east gate and the station, so those points coincide. Both methods now pick the station, for different reasons.
</details>

## Common Misunderstandings

**Can nearby words replace one another in a notice?** Try “East gate closed. Please use the west gate.” Both gates may often appear alongside “wait” and “meet”. Swap either name and the notice goes wrong. Similar surroundings can bring together related words, including words with contrasting or opposite meanings. You still need the right name for this particular gate.

**Does a word have the same position in every sentence?** Take two Chinese sentences that both end with exactly the same characters, 苹果. “果园里种着苹果” means “Apples grow in the orchard”; “那家发布电脑的公司叫苹果” means “The company that unveiled the computer is called Apple”. The spelling on the Chinese page is identical. Assume the same token IDs for 苹果 in both. The input lookup returns the same rows. By the time a left-to-right predictor reaches these characters, it has already read either the orchard clue or the company clue. Its later layers can represent the two uses differently. A clue added only *after* 苹果 cannot change the representation at its earlier position in this kind of predictor. A bidirectional method can also use evidence from the right. [Vaswani and colleagues, section 3.2.3 on masking](https://arxiv.org/abs/1706.03762) · [Peters and colleagues, section 3 on bidirectional representations](https://aclanthology.org/N18-1202/)

## Going Further: What Do You Get from King Minus Man Plus Woman?

In this classic English analogy, the researchers first scaled each of the three word vectors to unit length. Then they subtracted the coordinates for man from those for king and added the resulting displacement to the coordinates for woman. Generally the result doesn’t land exactly on a word. The paper’s method looks through candidate words for the one closest in direction to the result. The measure of direction is called cosine similarity. Picture two arrows with their tails together and check whether they point the same way. That asks a different question from measuring the straight-line gap between two points on our paper map. [Mikolov and colleagues, 2013, section 5](https://aclanthology.org/N13-1090/)

The paper uses queen to illustrate how some learned relationships can be approximated by displacements. There’s no guarantee that every vocabulary will return queen, and this calculation tells you nothing about how to determine a person’s gender or identity. Learn from a different collection of texts or search a different list of candidate words and the nearest result can change. To find out how useful the pattern is, decide on a fresh set of word pairs in advance, try them on the same vocabulary, and record both successes and misses. One well-chosen success can’t tell you how far the rule travels.

[← Chapter 33](05-02-tokenizer.md) · [Contents](../../README.md)
