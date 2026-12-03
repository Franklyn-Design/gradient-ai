# 第二十一章工程终审，第一轮

判定 **revise**。准确性 9/10，深度 9/10。版本 `b0ffe939b37ca49a87bc410bbd45602383c09ec0c4f4535b6b0d7234e159e8fc`。出版清单五个文件的 SHA-256 与聚合版号均已核对。已读同版初审原文，其文件 SHA-256 为 `47744c395e90b6d0f3abceb77e6401af28d21c7837800b5596dabfdf2e065908`。未改仓库。

## 初审逐项复核

1. 复述“两行各算、统一加数、报价与本行成交价配对、偏差分别平方再平均”成立。数组逐项运算，标量在每个位置用一次；“更贴近”已限定在这两笔成交。
2. 复述“4 附近往上挪，分数下降；−8 配合步幅 0.25 令加数提高 2，还需重算分数”成立。把报价公式中的统一加数记为 b，分数是 ((b−6)²+(b−10)²)/2，即 (b−8)²+4，坡度是 2(b−8)。从 4 到 6 的分数下降 12。程序对标量 loss 求导，梯度进入需要求导的叶张量 offset。
3. 复核试算表四行，均成立。旧报价 104、144，起点分数 20，两端 29、13 得对称变化率 −8，新分数 8。成交价各涨 2 万元时，分数为 (b−10)²+4，在 4 处为 40，坡度 −12，新加数 7、新分数 13。步幅 1 时加数 12、分数 20。只填一个成交价时，形状检查先于数组广播抛出文中所列 ValueError。四项已在指定 Linux 环境独立复跑。
4. “下载 estimate.py 可能先看到代码预览”成立。第 23 行用仓库相对链接指向文件，在 GitHub 的页面上需点 Download raw file。前章第 24 行教过该按钮。把按钮名放在本章实际下载处，可让首次按本章操作的人直接拿到脚本。
5. “另存后要回第一步找命令”成立。第 71 行明确了副本名和同一解释器，第一步最后一行仍会运行旧文件。直接写明只把命令末尾换成 my_estimate.py，两种系统均可沿用。此处影响读者验证自己确实改了数据。
6. 初审的 pass、易懂度 9/10 和“只在已准备好的 Linux 环境实测”与其报告的实际经历相符。终审另在排错路径发现一处尚未覆盖的初学者定位步骤。

## 工程、验收与导航

- 指定 Linux 环境实测为 Python 3.12.14、NumPy 2.3.5、torch 2.15.0+cpu，CUDA 版本字段为空。直接启动原脚本，完整五行为起点报价 [104.0, 144.0]、起点分数 20.0、起点坡度 -8.0、新加数 6.0、新分数 8.0。
- 另从全新、默认不继承系统依赖的 Linux venv 按照正文顺序执行两条安装命令，安装成功，当前取得 NumPy 2.5.5、torch 2.15.0+cpu；原脚本的五行与上列相同。正文所说的 NumPy 2.3.5 是验算环境，无版本限制的安装命令会取得当时相容的发行版。
- 临时修改数组为空或多套一层方括号也会触发预期 ValueError。将 requires_grad 改为 False，先打印两行，然后在 backward() 收到 `RuntimeError: element 0 of tensors does not require grad and does not have a grad_fn`。恢复后五行正常。第 82 行给中文大意和正确修法；第一次看到英文错误的 A 类读者尚缺识别线索。请在排错表加入实际片段 `does not require grad`，再用一句话说明可复制末行和报错指向的代码行求助。检查表可要求读者认出这个片段并恢复参数。
- 进阶实测从 6 继续，清空 .grad 后得到当前坡度 −4、加数 7、分数 5；故意不清空时得到累积值 −12、加数 9、分数也为 5。平方曲线在 8 的两侧对称，说明只核对分数确实可能漏掉错误。第十八章、第二十一章使用相同成交、单位、斜率及公式，前章为本章提供独立纸笔证据。
- README、本章、上章、词典的全部本地文件链接和显式锚点可解析；四份 Markdown 分别含 27、44、25、353 处内外链接。书目、前后章跳转、按中文查词以及四个术语的首次讲解目标正确。仓库术语检查通过。第三部另有 03-07，此次不作整部分部收尾判定。

## 一手来源与读音

- Python 官方《venv — 虚拟环境的创建》支持独立解释器及不用激活直接调用的步骤。PyTorch《Get Started Locally》提供按平台选安装方案的入口。官方 CPU 轮包索引有版本 2.15.0 的 CPython 3.12 Linux、Windows 轮包，PyPI 有面向 macOS 14 或更新版本的 Apple 芯片轮包。Windows 和 macOS 仅核对发布文件，未实机安装。[Python venv](https://docs.python.org/zh-cn/3/library/venv.html) · [PyTorch 安装选择页](https://pytorch.org/get-started/locally/) · [CPU 轮包](https://download.pytorch.org/whl/cpu/torch/) · [PyPI](https://pypi.org/project/torch/#files)
- PyTorch《Automatic Differentiation with torch.autograd》的官方教程源码演示 requires_grad、backward、.grad 与链式法则。《Autograd mechanics》的 No-grad Mode 节直接列出参数更新和不记录更新运算的理由。正文的两个教程 HTML 在本次请求中返回 403，已对照同项目的原始文档。NumPy《NumPy: the absolute basics for beginners》中的 Broadcasting 解释数组同标量相乘。[教程源文件](https://github.com/pytorch/tutorials/blob/main/beginner_source/basics/autogradqs_tutorial.py) · [Autograd mechanics](https://github.com/pytorch/pytorch/blob/main/docs/source/notes/autograd.md) · [NumPy 教程源文件](https://github.com/numpy/numpy/blob/main/doc/source/user/absolute_beginners.rst)
- Tensor 词条限定计算场景，囊括标量和一维数组。Automatic Differentiation 的逐步组合定义与官方教程一致。CMU 发音词典给 tensor 主重音在首节、automatic 在 mat、differentiation 在 /eɪ/，与条目相符。NumPy、PyTorch 按 Num/Py、Py/torch 的常见读法处理，未取得两个品牌自身发布的音标，中文近似读音已标明。[CMUdict](https://github.com/cmusphinx/cmudict/blob/master/cmudict.dict)

建议同轮处理第 23、71、82 行，再以修订版提交双审。
