
function node(tag, text, className) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (className) el.className = className;
  return el;
}

function button(text) {
  const el = node("button", text);
  el.type = "button";
  return el;
}

function drawResult(container, outcome) {
  const paragraph = node("p", outcome.text);
  container.replaceChildren(paragraph);
  if (outcome.code) {
    const block = node("pre", undefined, "lab-code");
    const code = node("code");
    outcome.code.forEach((line, index) => {
      const row = node("span", line);
      if (index === outcome.line) row.setAttribute("aria-current", "step");
      code.append(row);
    });
    block.append(code);
    container.append(block);
  }
  for (const [name, value, max] of outcome.bars) {
    const row = node("div", undefined, "lab-meter");
    const caption = node("span", name + "　" + value);
    const track = node("div", undefined, "lab-rail");
    const fill = node("span");
    fill.style.width = (100 * value / max) + "%";
    track.setAttribute("aria-hidden", "true");
    track.append(fill);
    row.append(caption, track);
    container.append(row);
  }
}

function mountActivity(article, activity) {
  const headings = [...article.querySelectorAll("h2")];
  const heading = Number.isInteger(activity.section) ? headings[activity.section] : headings.find(h => h.textContent.startsWith(activity.section));
  if (!heading) return;
  let next = heading.nextElementSibling;
  while (next && next.tagName !== "H2") next = next.nextElementSibling;
  const card = node("section", undefined, "chapter-lab");
  card.id = "try-it";
  card.setAttribute("aria-label", activity.title);
  card.append(node("h3", activity.title), node("p", activity.prompt));
  const output = node("div", undefined, "lab-output");
  output.setAttribute("aria-live", "polite");
  if (activity.cases) {
    const options = node("div", undefined, "lab-options");
    for (const [name, explanation] of activity.cases) {
      const item = button(name);
      item.setAttribute("aria-pressed", "false");
      item.addEventListener("click", () => {
        for (const other of options.children) other.setAttribute("aria-pressed", String(other === item));
        output.replaceChildren(node("p", explanation));
      });
      options.append(item);
    }
    card.append(options);
  } else {
    const control = node("label", undefined, "lab-slider");
    const value = node("strong");
    const input = node("input");
    input.type = "range";
    input.min = activity.min;
    input.max = activity.max;
    input.value = activity.start;
    const update = () => {
      value.textContent = input.value;
      drawResult(output, activity.compute(input.valueAsNumber));
    };
    input.addEventListener("input", update);
    control.append(node("span", activity.label), value, input);
    card.append(control);
    update();
  }
  card.append(output);
  article.insertBefore(card, next);
}

function mountQuiz(article, en) {
  const questions = [...article.querySelectorAll("h3")].map(heading => {
    const list = heading.nextElementSibling;
    const details = list?.nextElementSibling;
    const answer = details?.querySelector("p")?.textContent.match(en ? /^Answer ([AB])\./ : /^选 ([AB])。/);
    return {heading, list, details, key: answer?.[1]};
  });
  if (questions.length !== 10 || questions.some(q => q.list?.tagName !== "UL" || !q.key)) return;
  const picks = new Map();
  const score = node("p", undefined, "quiz-score");
  score.setAttribute("role","status");
  const reset = button(en ? "Try again" : "重新作答");
  const resultHeading = [...article.querySelectorAll("h2")].find(h => h.textContent === (en ? "Where to Start" : "从哪里读起"));
  if (!resultHeading) return;
  resultHeading.after(score, reset);
  const refresh = () => {
    const correct = questions.filter(q => picks.get(q) === q.key).length;
    score.textContent = picks.size === questions.length
      ? en ? `You answered ${correct} of 10 correctly on your first try. Use the guide below to choose a starting point.` : "十题已完成，第一次选对了 " + correct + " 题。按下面的分数段选阅读起点。"
      : en ? `${picks.size} of ${questions.length} answered.` : "已答 " + picks.size + " / " + questions.length + " 题。";
    reset.hidden = picks.size === 0;
  };
  refresh();
  for (const q of questions) {
    q.list.className = "quiz-options";
    const choices = [...q.list.children];
    for (const li of choices) {
      const option = button(li.textContent);
      const key = option.textContent.slice(0,1);
      option.addEventListener("click", () => {
        if (picks.has(q)) return;
        picks.set(q, key);
        option.setAttribute("aria-pressed", "true");
        for (const other of q.list.querySelectorAll("button")) other.setAttribute("aria-disabled", "true");
        q.details.querySelector("summary").textContent = key===q.key ? (en ? "Correct · See why" : "选对了 · 看理由") : (en ? "Take another look · See why" : "再想一想 · 看理由");
        q.details.open = true;
        refresh();
      });
      option.setAttribute("aria-pressed","false");
      li.replaceChildren(option);
    }
  }
  reset.addEventListener("click", () => {
    picks.clear();
    for (const q of questions) {
      for (const option of q.list.querySelectorAll("button")) {
        option.removeAttribute("aria-disabled");
        option.setAttribute("aria-pressed","false");
      }
      q.details.open = false;
      q.details.querySelector("summary").textContent = en ? "See why" : "看理由";
    }
    refresh();
    questions[0].list.querySelector("button").focus();
  });
}

export async function mountPractice(article, path) {
  const en = document.documentElement.lang === "en";
  if (path === "docs/01-continuations/01-01-next-piece.md") {
    const {mountContinuations} = await import("./continuations.js");
    return mountContinuations(article, en);
  }
  if (path === "docs/01-continuations/01-02-sampling.md") {
    const {mountSampling} = await import("./sampling.js");
    return mountSampling(article, en);
  }
  if (path === "docs/01-continuations/01-03-tokens.md") {
    const {mountTokens} = await import("./token-lab.js");
    return mountTokens(article, en);
  }
  if (path === "docs/01-continuations/01-04-hallucinations.md") {
    const {mountCitations} = await import("./citation-lab.js");
    return mountCitations(article, en);
  }
  const learning = /^docs\/02-learning-from-errors\/02-(0[1-4])-/.exec(path);
  if (learning) {
    const {mountPartTwo} = await import("./book/assets/reading-labs/part-two.js");
    if (article.isConnected) return mountPartTwo(article, Number(learning[1]) + 4, en);
    return;
  }
  if (path.startsWith("docs/03-assistants/")) {
    if (path === "docs/03-assistants/03-02-instructions.md") {
      const {mountChatFormat} = await import("./book/assets/reading-labs/part-three.js");
      if (article.isConnected) mountChatFormat(article, en);
    }
    return;
  }
  if (path.startsWith("docs/04-information/")) {
    if (path.endsWith("/04-02-retrieval.md") || path.endsWith("/04-04-tools.md")) {
      const {mountSourceCheck, mountReceipts} = await import("./book/assets/reading-labs/part-four.js");
      if (article.isConnected) {
        if (path.endsWith("/04-02-retrieval.md")) mountSourceCheck(article, en);
        else mountReceipts(article, en);
      }
    }
    return;
  }
  if (path.startsWith("docs/05-media/")) {
    if (path === "docs/05-media/05-02-image-generation.md") {
      const {mountDenoising} = await import("./book/assets/reading-labs/part-five.js");
      if (article.isConnected) mountDenoising(article, en);
    }
    return;
  }
  if (path === "docs/00-guide/00-03-self-check.md") return mountQuiz(article, en);
  const id = path.match(/^docs\/[^/]+\/(\d\d-\d\d)-/)?.[1];
  if (!id) return;
  const {activities} = await import(en ? "./book/en/assets/practice/chapters.js" : "./book/assets/practice/chapters.js");
  if (article.isConnected && activities[id]) mountActivity(article, activities[id]);
}
