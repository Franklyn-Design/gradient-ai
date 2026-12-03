d2f22d3d676471142b76799d3f888dee22dd9a35ee45d2bf9c6e8426958d64b4

# 第三十四章　东门和西门，在谁的地图上挨得近？

[全书目录](../../README.md)　｜　[第五部导读](../00-guide/part-5.md)

你在学校东门等人，家里人却去了西门。手机上，“我在东门等你”和“我在西门等你”都很通顺。可要是把消息里的地点换成“食堂”，你还会先去校门口找吗？上一章说过，文字切成小块之后会领到编号。假如碰巧把东门编成 3 号，把西门编成 98 号，这两个号码差得远，怎么让续写机学出这两个地点用起来很像？

<a id="learning-map"></a>
## 先给地点画一张用途地图

找张方格纸。向右一格，代表多一条接人的消息；向上一格，代表多一条吃饭的消息。下面是一组为练习自拟的计数。每条消息只记一次，大家数的是同一批消息。

| 地点 | 接人消息 | 吃饭消息 |
|---|---:|---:|
| 东门 | 4 | 0 |
| 西门 | 3 | 1 |
| 车站 | 2 | 0 |
| 食堂 | 0 | 4 |

在纸上标出东门。从原点向右四格，停下。再标西门：向右三格，再向上一格。东门与西门一横一竖只隔一格；食堂则落在左上方。你现在能用这张图回答一个窄问题：在这批消息里，哪些地点的**使用情况**比较像？要是你真走错了门，请抬头看校内路标。这张图压根没量过两个门之间隔了多少米。

把“向右几格、向上几格”按固定顺序记成一组数，就得到了一个[向量](../../appendix/glossary.md#term-vector)。东门对应（4，0），西门对应（3，1）。用这样一组数给一个对象找位置，以便计算它和别的对象的关系，就有了[嵌入](../../appendix/glossary.md#term-embedding)的直觉。编号能帮我们拿到属于东门的那一行；真正用来比较的是行里的数。如果把地点编号全部重新发一遍，同时把表搬到对应的新行，图上的点一个也不用挪。

## 先定好尺子，再找邻居

拿直尺量两点间的直线。东门到西门是一个单位正方形的对角线，比一格长，比两格短。东门到车站恰好两格，到食堂则是一个边长四格的正方形的对角线。按这把尺子，东门最近的邻居是西门。

现在改一个条件。图里的车站只有两条接人消息，却和东门一样，一条吃饭消息也没有。如果你只关心“人们提起它通常是为了什么”，可以把每行计数除以该地点的消息总数。东门变成（1，0），车站也变成（1，0），西门变成（四分之三，四分之一）。刚才隔两格的车站如今和东门重合。数据一条没动，是你换了问题：先前把使用次数也算进去了，现在只比两种用途的比例。若有个地点连一条消息也没有，先留下空白；这时没有总数可供相除。

```mermaid
flowchart LR
 A["同一批接人和吃饭的消息"] --> B["按各地点的消息条数作图"]
 A --> C["按各地点两种用途的比例作图"]
 B --> D["东门最近的邻居是西门"]
 C --> E["车站和东门重合"]
```

## 续写机怎样得到自己的坐标？

在纸上，你先规定了轴，再数消息。在一种常见的做法里，程序先给每个[词元](../../appendix/glossary.md#term-token)准备一行可以调整的数。读到某个编号，便取出对应那一行。真实的一处地名可能被切成好几个片段，起步时每个片段各取一行。我们的纸上实验为了好画，才让整处地名占一个点。[PyTorch 的查表接口与输入输出示例](https://docs.pytorch.org/docs/stable/generated/torch.nn.Embedding.html)

假设旧消息里有很多句以“我在东门”或“我在西门”开头，后面常接“等你”。续写机用当前取到的数字给各种接法打分。如果它给实际出现的接法打了低分，学习程序就会据此调整参与计算的数，地点那一行也可以跟着调整。经过许多这样的练习，两处地点的数字可能对“等你”这个接法起到相近的作用。这个目标没有要求哪一列一定叫“接人”，也没有规定两个地点的坐标必须相同。手机最后能接出同一句话，仍不足以告诉你家人该去哪个门。

## 动手试试：多来两条消息会怎样？

回到最初那张表。现在又收到两条在西门吃饭的消息。先在纸上更新西门的位置，再猜东门的最近邻居会不会换。如果改用用途比例，答案又是什么？

<details><summary>展开核对两把尺下的结果</summary>

西门移到（3，3）。从东门去西门，单是向上就要跨三格，直线距离也超过两格。车站离东门仍是两格，比西门和食堂都近。若按用途比例，西门现在一半接人、一半吃饭；东门和车站依然全是接人，位置仍重合。两种算法碰巧选中同一处地点，理由却不同。
</details>

## 常见误区

**挨得近，就能在通知里互相替换吗？** “东门关闭，请走西门。”两个门都常跟“等候”“集合”一起出现，替换一个门名却会把通知改错。同样的使用环境可以指向有关联、相对甚至相反的事物。写通知仍须确认具体指哪一个。

**同一个词在哪句话里都只有一个位置吗？** 想想“果园里种着苹果”和“那家发布电脑的公司叫苹果”。两句末尾的“苹果”写法完全一样。假定切出来的编号也一样，查表时就会取出相同的行。可从左向右读到“苹果”时，续写机已经看到了不同的线索：一句里有果园，一句里有发布电脑的公司。经过后续几层计算，这两处“苹果”的表示可以不同。如果线索只出现在“苹果”后面，这种只看左边和当前位置的续写机，在“苹果”那个位置还用不上它。另外也有能同时利用左右两边文字的办法。[Vaswani 等，第 3.2.3 节的遮挡规则](https://arxiv.org/abs/1706.03762)　｜　[Peters 等，第 3 节的双向表示](https://aclanthology.org/N18-1202/)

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
