const paper = "https://www.nature.com/articles/s41598-023-41032-5";

const englishText = {
  title: "Which claims would you keep?",
  instruction: "Use the study summary below to decide what the researchers actually established. You can change each verdict.",
  evidence: "Walters and Wilder asked GPT-3.5 and GPT-4 to write on 42 topics. They examined 636 references in the resulting 84 texts, checking whether the works existed and whether the references gave accurate publication details.",
  link: "Read the study",
  verdicts: ["Supported", "Contradicted", "Unverified"],
  matched: "Agreed.",
  retry: "Take another look.",
  cases: [
    ["“The authors studied 636 separate topics.”", 1, "The number 636 counts references. The researchers used 42 topics. Both numbers appear in the source, but their units matter."],
    ["“The researchers checked publication details even for papers they could identify.”", 0, "The study separately examined whether the work existed and whether the entry for a real work contained errors."],
    ["“A reference produced by the assistant on my phone today has the same chance of being wrong.”", 2, "The study describes two models, specific tasks and a sample of references. This passage gives no measurement of your assistant today."]
  ]
};

const chineseText = {
  title: "这三句话，哪句能留？",
  instruction: "读下面这段研究概述，逐句判断原研究能支持什么。每一项都可以重新选择。",
  evidence: "Walters 和 Wilder 请 GPT-3.5 和 GPT-4 围绕 42 个题目写作。他们从生成的 84 篇文本中取出 636 条参考文献，检查作品是否存在，也核对真实作品的书目信息有没有写对。",
  link: "打开论文原文",
  verdicts: ["有依据", "与材料冲突", "材料不足"],
  matched: "判断一致。",
  retry: "再看一眼。",
  cases: [
    ["“两位作者研究了 636 个不同的题目。”", 1, "636 数的是参考文献，题目数是 42。两个数字都在原文里，得看各自数的是什么。"],
    ["“即便已经找到了对应的论文，研究者也核对它的书目信息。”", 0, "研究者分开核查了两件事：作品是否存在，以及真实作品的书目信息有没有差错。"],
    ["“今天我手机上的助手列出的文献，出错概率也一样。”", 2, "材料说的是特定模型、题目和一批引用。这段研究没有测量你手机上的助手今天的表现。"]
  ]
};

function element(tag, value) {
  const result = document.createElement(tag);
  if (value) result.textContent = value;
  return result;
}

export function mountCitations(article, english) {
  const headings = article.querySelectorAll("h2");
  if (!headings[4] || article.querySelector("#citation-check")) return;
  const copy = english ? englishText : chineseText;
  const card = element("section");
  card.id = "citation-check";
  card.className = "chapter-lab";
  card.setAttribute("aria-labelledby", "citation-check-title");
  const title = element("h3", copy.title);
  title.id = "citation-check-title";
  const source = element("p", copy.evidence + " ");
  const link = element("a", copy.link);
  link.href = paper;
  source.append(link);
  card.append(title, element("p", copy.instruction), source);

  for (const [index, [claim, answer, explanation]] of copy.cases.entries()) {
    const question = element("p", claim);
    question.id = "citation-claim-" + index;
    const options = element("div");
    options.className = "lab-options";
    options.setAttribute("role", "group");
    options.setAttribute("aria-labelledby", question.id);
    const feedback = element("div");
    feedback.className = "lab-output";
    feedback.setAttribute("aria-live", "polite");
    for (const [choice, label] of copy.verdicts.entries()) {
      const button = element("button", label);
      button.type = "button";
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        for (const other of options.children) {
          other.setAttribute("aria-pressed", String(other === button));
        }
        const verdict = choice === answer ? copy.matched : copy.retry;
        feedback.replaceChildren(element("p", verdict + " " + explanation));
      });
      options.append(button);
    }
    card.append(question, options, feedback);
  }
  headings[4].before(card);
}
