# 第二十章研究与工程终审（第一轮）

判定 **revise**。准确性 9/10，深度 8/10。版本 `09c55fa5ba1ad8952ae82d389c46c11095ddb4ee134baecc66c5322a2be9a34c`。出版包五个文件的 SHA-256 和聚合指纹均已重算匹配。已读同版全文、起步文件、词条、十九章与目录、初审完整原文。计数和运行证据齐全，需修正主操作路径上的报错识别线索。

## 初审复核

- “带不带 >>> 足以辨认”成立。第 23–24、38 行用空白编辑页录入和保存，Run Module 后看 Shell 最新一组，与 IDLE 官方说明一致。初审注明根据文字推演桌面操作，证据范围恰当。
- “遍历的范围”一时对不上“循环”，成立。第 47 行教的是“循环”；第 56 行突然两次改用“遍历”，并让读者判断缩进位置。把最后两行都缩进四个空格，在原十项输入上实跑确实显示十组。初审建议给出四个空格和每项显示一组的具体做法准确。读者能继续完成练习，这个问题影响的是能否复现实验。
- 复述“每次一格、重复也记、另存副本、只换方括号、用英文逗号、看最新两行”成立，与第 23–24、38、60–62 行逐项相符。独立试跑其自拟输入 `[1, 7, 0, 6, 6, 9]`，第 2、4、5 项命中，屏幕为 6、3。
- 复述“四项只算一次，先找出两次 5，再补回左端等号”成立。实际得 4、1，恢复后 4、3。复述“NameError 点名 book_counts，统一为 book_count”成立。把最后一个显示语句中的名字改错，先印出总数，随后报该 NameError；改回即可恢复。
- 初审报告的原件 10、4，四项 4、3，空列表 0、0，改错、修复和六项自选记录的结果均可独立复现。类比登记表保留了重复记录，与上章放回再抽一致。初审判 pass、易懂度 4/5 体现其个人完成情况；其未实测的图形报错存在下述问题。

## 独立工程核查

1. 正文代码围栏和链接的可执行文件逐字相同。用 Python 3.12.14 在 Linux 终端实际执行，无依赖安装，得到“记录总数 10”“抽到书的次数 4”。另试 `[0, 5, 6, 7, 8, 9, 5]` 得 7、4；越界输入 `[13]` 得 1、0，与第 62 行预告一致。进阶三组有 4、4、2 条，4 和 5 分属笔和书。即使总数正确，也可能分错或重复、遗漏相抵；逐组边界测试的理由成立。十九章给书三成机会，和单轮十条中出现四次能同时成立。
2. 在临时副本中漏冒号，终端报 `SyntaxError: expected ':'`；撤掉 if 前缩进，报 `IndentationError: expected an indented block after 'for' statement on line 4`；运行不存在的文件得到 `can't open file`；把整份源码按交互窗口的单次输入编译会报 `SyntaxError: multiple statements found while compiling a single statement`。没有实点图形菜单、安装器或 GitHub 下载按钮。
3. **需修正第 71、76 行。** 本章主路径是 IDLE 的 Run Module。查 CPython 3.12.14 的 `ScriptBinding.checksyntax`，其中捕获 SyntaxError（包括子类 IndentationError），把异常说明传给标题统一为 SyntaxError 的弹窗，并在编辑器标出出错位置。也就是说，读者确实可能看到 `expected an indented block`，却看不到表头线索 `IndentationError` 或 Shell 末尾的 traceback。把表格入口改为“弹窗或终端出现 expected an indented block（终端通常以 IndentationError 开头）”，求助说明接受“弹窗正文及编辑器标出的位置”；可覆盖两条路径。[CPython 3.12.14 IDLE 源码](https://github.com/python/cpython/blob/v3.12.14/Lib/idlelib/runscript.py#L93-L105)
4. 目录、来回章链接、起步文件、词典与首次讲解锚点均能解析。目录第 48 行“少算的一张签”与演示中的两次记录容易混同。实验漏掉同一种编号 5，在记录中出现两次。可把目录问句改为“为什么两次抽到 5 都没被算进去”。
5. A 类读者能先运行原件，再更换数据、核对预期、制造和修复逻辑错误，词条也能支持重新认读；求助时带哪些信息仅在第 76 行对主入口的弹窗交代不足。B 类不看起步代码数三组，有总数与临界值可查。没有界面操作实测，本报告只对终端输出及界面文档、源码可证的行为作判断。

## 来源与术语

实际打开 Python.org 的《Download Python》、Python 文档《IDLE — Python editor and shell》《4. 更多控制流工具》及语言参考《6. Expressions》中的 Comparisons，均返回 200。它们分别支持官方下载入口、Shell/编辑器和 Run Module 的分工、for 按序访问项目、if 条件与连写比较的含义。[下载](https://www.python.org/downloads/) · [IDLE](https://docs.python.org/3.12/library/idle.html) · [控制流](https://docs.python.org/zh-cn/3/tutorial/controlflow.html) · [比较](https://docs.python.org/3/reference/expressions.html#comparisons)

Python、Interpreter、Loop 三条的英文名、中文释义、类比及前置关系与正文相符。Cambridge 美式读音分列 /ˈpaɪ.θɑːn/、/ɪnˈtɝː.prə.t̬ɚ/、/luːp/；稿中采用宽式记录，主重音与元音吻合，中文标为近似。[Python](https://dictionary.cambridge.org/dictionary/english/python) · [Interpreter](https://dictionary.cambridge.org/dictionary/english/interpreter) · [Loop](https://dictionary.cambridge.org/dictionary/english/loop)
