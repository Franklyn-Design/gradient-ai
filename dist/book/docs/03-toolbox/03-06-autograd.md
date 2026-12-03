# 第二十一章　让电脑沿着坡度改一次报价

[目录](../../README.md)　｜　[上一章　把抽签记录交给电脑，能数对几张？](03-05-python.md)

**难度 ⭐⭐⭐☆☆　动手约 35 分钟，另留软件下载时间。** 准备一台能运行 [Python](../../appendix/glossary.md#term-python) 的电脑，第一次安装需要联网。练习在本机运行，费用为零，普通处理器就够。会运行上一章的文件即可开始；想回顾坡度怎么算，可以备好[第十八章的纸笔例题](03-03-derivatives.md)。

两套房的面积为 50 和 70 平方米，成交价为 106 和 150 万元。你给出一条报价规则：每平方米 2 万元，每套房再统一加 4 万。两套都报低了，但是统一加多少才合适？第十八章留下三项可以核对的数字：当前的误差分数是 20，加数为 4 时的局部坡度是 −8，改成加 6 万元后分数是 8。今天把同一笔账交给电脑。只核对第一项的 20，只能说明两套房合起来的错误分数对上了。还要分别看两笔报价，再看坡度和改价后的分数，才能判断调整方向是否正确。

## 先看运行结果

```text
起点报价 [104.0, 144.0]
起点分数 20.0
起点坡度 -8.0
新加数 6.0
新分数 8.0
```

这五行分别告诉你旧报价、旧误差、旋钮在当前位置的影响、转过之后的位置和重新计算的误差。最后的 8.0 是分数，前面的 −8.0 是变化率，不能只盯着数字的绝对值。

## 第一步　给练习准备独立的房间

**起步文件。** 建一个名叫 `house_lab` 的空文件夹，点下方的文件链接，在 GitHub 文件页面选择右上角的 **Download raw file**（下载原始文件），把下载的 `estimate.py` 放进去。打开文件夹里的终端窗口。Windows 可以在文件夹空白处右击，选“在终端中打开”；macOS 可以在终端输入 `cd `（后留一个空格），把文件夹拖进去并按回车。Linux 桌面通常可在文件夹内右击打开终端。[下载 estimate.py](../../code/03-06-autograd/estimate.py)

这里给这个练习单独装两件工具（[NumPy](../../appendix/glossary.md#term-numpy) 负责整排数字的运算，[PyTorch](../../appendix/glossary.md#term-pytorch) 负责根据运算过程计算坡度），避免改动别的项目。用 [Python](../../appendix/glossary.md#term-python) 3.12 的机器可以照抄下面对应系统的命令。第一行会在当前文件夹里建立 `.venv`，里面有这个练习专用的[解释器](../../appendix/glossary.md#term-interpreter)。后面每行都直接点名那个[解释器](../../appendix/glossary.md#term-interpreter)。先逐行执行安装命令，看到安装完成再运行最后一行。

**Windows（64 位，已装 [Python](../../appendix/glossary.md#term-python) 3.12 和 py 启动器）**

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install numpy
.\.venv\Scripts\python.exe -m pip install torch --index-url https://download.pytorch.org/whl/cpu
.\.venv\Scripts\python.exe estimate.py
```

**Linux（64 位，使用 [Python](../../appendix/glossary.md#term-python) 3.12）**

```bash
python3.12 -m venv .venv
.venv/bin/python -m pip install numpy
.venv/bin/python -m pip install torch --index-url https://download.pytorch.org/whl/cpu
.venv/bin/python estimate.py
```

**macOS（使用受支持的 Apple 芯片与 [Python](../../appendix/glossary.md#term-python) 3.12）** 沿用 Linux 的四行，只把第三行换成 `.venv/bin/python -m pip install torch`。若你的系统或[解释器](../../appendix/glossary.md#term-interpreter)版本不在这些组合里，先打开安装选择页确认受支持的组合。安装包较大，下载没结束时不要先运行脚本。以下数值已在 Linux、[Python](../../appendix/glossary.md#term-python) 3.12.14、[NumPy](../../appendix/glossary.md#term-numpy) 2.3.5 和 [PyTorch](../../appendix/glossary.md#term-pytorch) 2.15.0 的 [CPU](../../appendix/glossary.md#term-cpu) 版本验证，计算由电脑的通用处理器完成。[PyTorch 安装选择页](https://pytorch.org/get-started/locally/) · [Python 独立环境说明](https://docs.python.org/zh-cn/3/library/venv.html)

## 第二步　先让两笔报价对上账

<a id="arrays"></a>
打开起步文件，先找到 `areas` 和 `prices` 两行。每行里的两个数按同一顺序放：面积的第一个数必须配成交价的第一个数。[NumPy](../../appendix/glossary.md#term-numpy) 是让 [Python](../../appendix/glossary.md#term-python) 能成组计算数字的工具。代码开头的 `import numpy as np` 是请它进来工作，并给它取个短名。用 `np.array(...)` 把数字装进数组，像把两张成交卡的同一栏抄成一排，之后整排都能接受同样的算术操作。

看 `quotes = 2 * areas + 4`。电脑把 50 和 70 分别乘 2，再分别加上同一个 4，得到 104 和 144。它不会把两套的面积相加。两笔报价减各自的成交价就剩下 −2、−6。代码里的 `** 2` 把每个差分别平方，变成 4 和 36；`np.mean` 取平均，得到 20。你已经算出屏幕上的前两行。文件开头还有一道检查，防止成交价漏填一项时，整个计算照跑却配错卡。

## 第三步　把“这个数可以调”告诉电脑

<a id="trace"></a>
现在读 `import torch` 所请来的另一件工具 [PyTorch](../../appendix/glossary.md#term-pytorch)。它有一种存放数字并支持成组运算的对象，叫[张量](../../appendix/glossary.md#term-tensor)（[Tensor](../../appendix/glossary.md#term-tensor)）。这里一个[张量](../../appendix/glossary.md#term-tensor)装两笔面积，一个装两笔成交价；旋钮也用[张量](../../appendix/glossary.md#term-tensor)装，但里面只有一个数。可以把它们想成装数字的格子。先分清谁有两项、谁只有一项，共同调价才不会误写成每套房各调各的。

旋钮那行是 `offset = torch.tensor(4.0, dtype=torch.float64, requires_grad=True)`。`4.0` 是起点；`float64` 指用一种可表示小数的数值格式；最后一项请软件记下后续计算怎样用到了这个旋钮。接下来照同一套减法、平方、平均得到 `loss`，也就是一项总分。对它调用 `loss.backward()` 后，旋钮的 `offset.grad` 里就有了分数相对于加数的坡度。逐步记录实际运算，再用各步的求导规则合成整体变化率，这里的“求导”就是求当前位置的变化率，这个办法叫**[自动求导](../../appendix/glossary.md#term-automatic-differentiation)（[Automatic Differentiation](../../appendix/glossary.md#term-automatic-differentiation)）**。[PyTorch 官方入门示例](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html)

想独立验算第三行，可以把统一加数往左、右各挪 1。加数为 3，报价 103 和 143，分数是 (9 + 49) ÷ 2 = 29；加数为 5，分数是 (1 + 25) ÷ 2 = 13。用两端分数的差除以两端加数的差，(13 − 29) ÷ (5 − 3) = −8。这里恰好等于中点坡度，是因为打分曲线是二次曲线。程序用的是各步运算的规则，你手里则有一条完全不同的核验路径。

## 第四步　只调一次，重新报价

最后找到 `offset -= 0.25 * offset.grad`。这行相当于“新加数等于旧加数减去 0.25 乘起点坡度”。把数代入得到 4 − 0.25 × (−8) = 6。这里的[学习率](../../appendix/glossary.md#term-learning-rate) 0.25 决定一步迈多远。`with torch.no_grad():` 下面缩进的两行在做实际调整和验算，这一段不再记录求导所需的计算过程。打印时用的 `.item()` 把单个数取出来给人看。[PyTorch 对梯度记录模式的说明](https://docs.pytorch.org/docs/stable/notes/autograd.html)

新报价是 106 和 146，偏差是 0 和 −4，平方后平均是 8。这就是最后一行。若把步幅换成 1，电脑会把加数一下调到 12，两套报价都偏高，得分又回到 20。坡度对方向的提示正确，走多远仍要单独选。

## 换自己的数据，先做一道有答案的题

另存一份 `my_estimate.py`。让两套房的成交价都比原先多 2 万元，把 `prices` 改成 `np.array([108.0, 152.0])`，其他行不动。请先写下旧报价和两个偏差，再运行副本。将第一步最后一条命令末尾的 `estimate.py` 换成 `my_estimate.py`，前面的部分照旧。若换对了，起点报价仍是 104 和 144，分数变为 40，起点坡度是 −12，新加数为 7，新分数为 13。可以用新报价 107 和 147 对 108 和 152，再算一次 (1 + 25) ÷ 2。

接下来换成自己编的两三笔成交也可以。面积与价格一一对应，单位保持平方米和万元，保留小数点的写法。若调换一列的顺序而另一列不动，长度检查仍能通过，报价和真价却已不属于同一套房。把两列第一条念给同伴听，是一道便宜而管用的检查。

## 看报错先查哪一步

| 现象 | 先怎么查 | 怎么修 |
|---|---|---|
| 系统找不到 `python3.12` 或 `py -3.12` 无法启动 | 查看本机是否安装该版本，Windows 可运行 `py -0p` 查看已有[解释器](../../appendix/glossary.md#term-interpreter) | 安装与本页步骤相符的 3.12，重新打开终端后建环境 |
| `ModuleNotFoundError` 提到 `torch` 或 `numpy` | 是否安装时用了一个[解释器](../../appendix/glossary.md#term-interpreter)，运行文件时换成另一个 | 在同一文件夹里，用第一步的专用[解释器](../../appendix/glossary.md#term-interpreter)重新执行相应安装命令，再用它运行文件 |
| `ValueError` 提示“请给每个面积配一个成交价” | 数两排各有几项，查看是否有一排意外多套了一层方括号 | 补上缺失的对应项，确保每排只有一层方括号且至少有一项 |
| `backward()` 报错含 `does not require grad`，表示结果不需要[梯度](../../appendix/glossary.md#term-gradient) | 回看旋钮那一行，以及计算起点分数时是否过早进入 `no_grad` | 恢复 `requires_grad=True`，只在最后更新段停记，再从头运行 |

遇到其他错误，可以复制终端最后一行的英文原文，以及上方指向脚本的代码行，请同伴帮你判断。若程序跑完但结果可疑，同时附上两笔输入、预期与实际的五行输出。

## 验收与进阶

- [ ] 我能运行起步文件，用两张旧成交卡解释屏幕上的五行数字。
- [ ] 我能换一组成交价，先预报再核对。若算出来不对，我会先查对应关系和单位。
- [ ] 我能从报错中分辨是工具还没装到这个环境，还是程序没有记住旋钮的计算过程。

**进阶挑战。** 若打算连续调几次，每一步都要用新旋钮重算分数，再求当前位置的坡度。[PyTorch](../../appendix/glossary.md#term-pytorch) 会把新得到的[梯度](../../appendix/glossary.md#term-gradient)加到已有的 `.grad` 上；要单独得到新一步的坡度，第二轮重算前可先执行 `offset.grad = None`。用默认的两笔成交和步幅，第二轮应从 6 走到 7，分数从 8 降到 5。若你得到更大的变化，先检查是否把上一步的 −8 又算了一遍。追踪完整的一步，比只看最终分数更容易发现这一类错误。

**本章词语**　[NumPy](../../appendix/glossary.md#term-numpy) · [PyTorch](../../appendix/glossary.md#term-pytorch) · [张量](../../appendix/glossary.md#term-tensor) · [自动求导](../../appendix/glossary.md#term-automatic-differentiation)

[← 第二十章　把抽签记录交给电脑，能数对几张？](03-05-python.md)　｜　[按词查找](../../appendix/glossary.md)　｜　[回到目录](../../README.md)　｜　[第二十二章　一千个帮厨，为什么有时比一个厨师慢？ →](03-07-gpu.md)
