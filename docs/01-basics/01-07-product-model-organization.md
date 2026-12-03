# 第七章　我用的是 ChatGPT，还是 OpenAI？

[目录](../../README.md)　｜　[上一章　第一次用好 AI 助手](01-06-first-assistant.md)

**阅读约 8 分钟，可用纸笔完成。** 读完你可以给一次聊天记下来源，判断一份历史公告能证明什么，也能看懂下载页上需要另查的许可条件。

## 交接单底下该署哪个名字

读书会的值班员小林整理完交接单，留下一句：“用 OpenAI 做的。”下周接班的阿乔看了却犯难。要重新做这件事，他该打开哪个页面？要调查漏掉的那一行，他怎样知道上次用的是什么？

先把一张借书凭条翻过来，画三个格子。第一格写谁提供服务，第二格写你打开的工具，第三格写帮助生成回答的那套系统。一个名字通常只够填一格。

想想你在手机上听有声书。谁经营这个平台、你点开哪款播放器、某一章究竟是谁朗读，是三件可以分别查证的事。同一本书可以换朗读者，播放器图标仍然眼熟。这个比方只用来帮我们分清署名：朗读者照着已有文字念，聊天助手则会根据你给的文字生成回答。

## 三个格子，三处证据

把格子换成正式名称。**组织**是发布或运营服务的一方，可以是公司或机构。**产品**是你实际使用的东西，例如能打开、输入并翻看对话的聊天服务。**[模型](../../appendix/glossary.md#term-model)**是经过学习、能够根据输入计算输出的系统。聊天产品会调用它，还能另外提供附件、历史记录等功能。

下表截至 **2026 年 12 月**核对。每行记录的是来源里指明的历史时点。带着日期读，才知道能从那一行推出多远。

| 哪天的材料 | 谁发布 | 读者用哪个产品 | 原文支持怎样的关系 |
|---|---|---|---|
| 2022 年 11 月 30 日 | OpenAI | ChatGPT | 当时支撑聊天服务的系统也叫 ChatGPT，来自对 GPT-3.5 系列中一个[模型](../../appendix/glossary.md#term-model)的进一步[训练](../../appendix/glossary.md#term-training)。[发布说明](https://openai.com/index/chatgpt/) |
| 2024 年 5 月 13 日 | OpenAI | ChatGPT | GPT-4o 的文字和图像能力从当天起陆续进入 ChatGPT。[发布说明](https://openai.com/index/hello-gpt-4o/) |
| 2024 年 4 月 18 日 | Meta | [Meta AI](https://about.fb.com/news/2024/04/meta-ai-assistant-built-with-llama-3/) 聊天助手 | Meta 在这次公告中明确说助手采用了 Llama 3。公告没有列出某次对话使用的具体版本。[发布说明](https://about.fb.com/news/2024/04/meta-ai-assistant-built-with-llama-3/) |

先把表里的第一、二行连起来。产品名字相同，两个日期对应的技术说明却有变化。再看第三行，产品名里有公司名，剩下的两个字母也没告诉你它采用哪一代系统。要知道这些关系，要看公告怎么写。

```mermaid
flowchart LR
    A["OpenAI · 发布方"] -->|提供| B["ChatGPT · 聊天产品"]
    B -->|2024 年 5 月开始陆续提供相应能力| C["GPT-4o · 模型"]
    B -->|保存的聊天页面能佐证| D["小林用过这个产品"]
    D --> E["具体哪次用了哪个版本？还要看当次记录"]
```

## 替小林填单，哪里该停笔

小林找回了一张当天的截图。假设截图上只有 ChatGPT 的字样、输入的值班便签和生成的交接表，看不见版本。他记得是 2024 年 5 月 14 日在官方服务上做的。把截图、小林对日期和官网的回忆，以及上表里 OpenAI 的两条公告摆在一起。试填三格，每一格旁边记下你用了哪份材料。

<details><summary>哪些材料支持哪一格？</summary>

产品填 ChatGPT。把官方发布说明放在截图旁，可以填提供方 OpenAI。第三格写“这次使用的具体[模型](../../appendix/glossary.md#term-model)待核实”。公告能证明当时已开始推出 GPT-4o，不能证明这一个账号在这一轮已经使用它。若能补到这轮回复附带的版本标注或对应服务记录，再照录标识，并注明来源。截图日期来自小林回忆，也应和截图上直接可见的内容分开记。
</details>

阿乔想用这份记录排查漏行。若只有“上次用 OpenAI”几个字，他连要打开的产品都得重问。一张能用的交接单可以写成：“小林回忆 5 月 14 日在 ChatGPT 中整理。原便签和回答见附件。这一轮的版本未知。”阿乔已经可以拿同一张便签重做，检查有没有再次漏行。若出现差异，[提示词](../../appendix/glossary.md#term-prompt)、附件或产品处理方式都可能影响结果；版本信息只提供一条查找线索。

## 能打开聊天窗口，能拿到里面的东西吗？

阿乔接着问：“既然我能用网页，能不能把它搬到图书馆自己的电脑上？”回到三格，先说清楚想搬什么。想把聊天记录带走，要看产品的导出功能；想在别的机器运行[模型](../../appendix/glossary.md#term-model)，需要运行程序、合适的硬件和学到的那组数值。[权重](../../appendix/glossary.md#term-weight)就是这些数值中的一类，也是[参数](../../appendix/glossary.md#term-parameter)的例子。能取得它们，是“[开放权重](../../appendix/glossary.md#term-open-weights)”关心的那一步。对只提供远程服务、没有提供[权重](../../appendix/glossary.md#term-weight)下载的版本，你仍然可以使用服务，却不能凭一个网址就把那一版搬走。

以 2024 年 4 月发布的 Meta Llama 3 为例，它的代码仓库说明了如何申请下载[权重](../../appendix/glossary.md#term-weight)，写明接受许可证的步骤。下一页的社区许可证还单列了额外商业条款。看见下载入口，可以记录“有[权重](../../appendix/glossary.md#term-weight)获取途径”；准备修改或分发时，要读选中版本的条款。聊天助手 [Meta AI](https://about.fb.com/news/2024/04/meta-ai-assistant-built-with-llama-3/)、Llama 3 的下载材料和社区许可证分别回答三个不同问题。[2024 年 4 月 18 日的仓库说明](https://github.com/meta-llama/llama3/blob/7f91eaa1037954c4600d4a80126933408103aba6/README.md) · [这版的社区许可证](https://github.com/meta-llama/llama3/blob/7f91eaa1037954c4600d4a80126933408103aba6/LICENSE)

<a id="open-source-ai"></a>
有人会把这些情况都简写成“开源”。若要使用**[开源人工智能](../../appendix/glossary.md#term-open-source-ai)（[Open Source AI](../../appendix/glossary.md#term-open-source-ai)）**这个说法，最好同时写明判断依据。依照开放源代码促进会（OSI）的 1.0 版定义，人们应能自由使用、研究、修改和分享系统，同时要能取得可供修改的形式，包括足够详细的[训练](../../appendix/glossary.md#term-training)数据信息、相应代码和[参数](../../appendix/glossary.md#term-parameter)。它对数据信息有具体要求，不能简写成“每一份原始数据必须公开下载”。只拿到[权重](../../appendix/glossary.md#term-weight)，还不足以逐项作出这个判断。[OSI 定义原文](https://opensource.org/ai/open-source-ai-definition)

## 动手试试：纠正一张消息卡

> “我们用的都是 Meta。群友能打开 [Meta AI](https://about.fb.com/news/2024/04/meta-ai-assistant-built-with-llama-3/)，所以这次回答一定来自某个指定大小的 Llama 3，我们也可以把它原样装到馆里的电脑，再发给别的馆。”

拿笔给消息里的四个判断分别圈出依据。你手上只有表中的 Meta 公告、Llama 3 仓库说明和对应的许可证。哪些信息已经够，哪些需要去找别的记录？

<details><summary>一张可以发回群里的更正</summary>

“请先写明所用产品叫 [Meta AI](https://about.fb.com/news/2024/04/meta-ai-assistant-built-with-llama-3/)。2024 年 4 月的公告说明它当时采用 Llama 3，没有给出你这次对话使用的具体大小。Llama 3 的相应文件可以按说明申请取得；在自己的机器运行还要核对资源和软件，能否按计划分发要核对该版本的许可条款。即使成功在馆里运行了[模型](../../appendix/glossary.md#term-model)，也还没有复制 [Meta AI](https://about.fb.com/news/2024/04/meta-ai-assistant-built-with-llama-3/) 聊天服务的全部功能。”

回看这段话，发布方是谁、发布过什么、一次实际使用留下了什么证据，各自都有落脚处。
</details>

## 常见误区

**“回答说自己叫某某，就能把名字填进版本栏。”** 回答里也可能出现猜测。把这句话当作一条待核实的线索，再看服务给这轮请求留下了什么标注。

**“一个[模型](../../appendix/glossary.md#term-model)答得准，所有接入它的产品都会同样准。”** 值班便签如果只在一个产品里作为附件传进去，两个产品实际给[模型](../../appendix/glossary.md#term-model)看的材料就可能不同。先比较送进去的材料、允许使用的功能和交付要求，再解释回答的差异。

## 进阶：解释一次差异，到底需要记多细？

为方便别的值班人重做，先保存对结果最有用、自己又确切知道的几项：当时输入的便签原文、提问、返回的交接表、产品名称、日期和可以看到的版本标注。若使用了附件，记下是哪一份。这样能从“感觉这次变差了”走到“同一份三行便签，这回第二行丢了负责人”。

**专家视角。** 即使两次页面都显示相同名字，也要决定你在比较哪一层。若问题是“接班的人拿到的表能不能用”，就按完整产品交付的表来核对；若问题是“换一套[模型](../../appendix/glossary.md#term-model)会怎样”，则尽量固定输入、附件内容、可用工具和其他设置，只改变选择的[模型](../../appendix/glossary.md#term-model)。若服务没有公开精确版本或不能固定其他环节，把结果写成两次产品体验的差别，同时列出尚不能排除的原因。这样的记录给后来人保留了检验别种解释的机会。

## 小结与自测

小林最初留下一句“用 OpenAI 做的”。现在他能替下一班留下产品、发布方、原材料、日期，以及版本栏里一个有缘由的“未知”。这个空格本身也有用：它提醒后来的人，哪一个结论还缺证据。

<details><summary>① 同事说“帮我打开 GPT-4o”，你先问什么？</summary>

问他想使用哪个产品或服务入口，以及要完成什么事。GPT-4o 是[模型](../../appendix/glossary.md#term-model)名，不能单独确定他指的页面。
</details>

**② 两张截图都写着 ChatGPT，能据此确定两次回复用的是同一版本的[模型](../../appendix/glossary.md#term-model)吗？**

<details><summary>展开第②题答案</summary>

只能据此识别产品。还要核对两次使用的日期、当次可见标注或服务记录；若查不到，就保留未知。
</details>

<details><summary>③ 想在馆里的电脑上运行生成回答的那套系统，公告里的“免费试用”够吗？</summary>

先查所需文件和程序能否获得、硬件能否运行，再核对相关用途的许可。免费试用只回答了服务入口的一部分问题。
</details>

**本章词语**　[模型](../../appendix/glossary.md#term-model) · [开放权重](../../appendix/glossary.md#term-open-weights) · [开源人工智能](../../appendix/glossary.md#term-open-source-ai)

[← 第六章　第一次用好 AI 助手](01-06-first-assistant.md)　｜　[按词查找](../../appendix/glossary.md)　｜　[回到目录](../../README.md)　｜　[翻到第二部导读 →](../00-guide/part-2.md)
