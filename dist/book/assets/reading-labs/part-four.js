// The two exercises run entirely in the reader's tab.
const finalReport = "https://www.uefa.com/newsfiles/EURO/2024/2036211_FR.pdf";

function element(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}

function panelAt(article, anchor, title) {
  const marker = article.querySelector("#" + anchor);
  if (!marker || article.querySelector(".chapter-lab")) return;
  const panel = element("section", "", "chapter-lab");
  panel.setAttribute("aria-label", title);
  panel.append(element("h3", title));
  (marker.closest("p") || marker).after(panel);
  return panel;
}

export function mountSourceCheck(article, en) {
  const t = (zh, english) => en ? english : zh;
  const panel = panelAt(article, "citation-check", t("终场报告能证明什么？", "What does the match report establish?"));
  if (!panel) return;
  const source = element("a", t("查看欧足联终场报告（PDF，第 1 页）", "Open UEFA’s full-time report (PDF, page 1)"));
  source.href = finalReport;
  panel.append(source, element("p", t("柏林，2024 年 7 月 14 日。半场 0 比 0，终场西班牙 2 比 1 英格兰。帕尔默第 73 分钟扳平。请对照这份报告判断以下三条说法。", "Berlin, 14 July 2024. The teams were level at 0–0 at half-time. Spain beat England 2–1. Palmer equalized in the 73rd minute. Compare each claim with the report.")));
  const claims = [
    [t("西班牙在柏林以 2 比 1 击败英格兰。", "Spain beat England 2–1 in Berlin."), 0,
      t("比赛地点和终场比分都能在第一页找到。", "The venue and final score are both on the first page.")],
    [t("帕尔默在第 73 分钟扳平，并在赛后表示自己事先练过这脚射门。", "Palmer equalized in the 73rd minute and said after the match that he had rehearsed the shot."), 1,
      t("进球有记录。赛后说过什么，需要另外找到采访原文。", "The goal is recorded. The remark needs a separate interview source.")],
    [t("西班牙在上半场结束时领先。", "Spain led at half-time."), 2,
      t("半场记录为 0 比 0，双方当时打平。", "The 0–0 half-time score shows the teams were level.")]
  ];
  const labels = [t("支持", "Supported"), t("部分支持", "Partly supported"), t("不支持", "Unsupported")];
  for (const [statement, correct, reason] of claims) {
    const options = element("div", "", "lab-options");
    options.setAttribute("role", "group");
    options.setAttribute("aria-label", statement);
    const feedback = element("p");
    feedback.setAttribute("aria-live", "polite");
    for (const [i, label] of labels.entries()) {
      const button = element("button", label);
      button.type = "button";
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        for (const item of options.children) item.setAttribute("aria-pressed", String(item === button));
        feedback.textContent = (i === correct ? t("判断一致。", "Agreed. ") : t("再看一眼。", "Take another look. ")) + reason;
      });
      options.append(button);
    }
    panel.append(element("p", statement), options, feedback);
  }
}

export function mountReceipts(article, en) {
  const t = (zh, english) => en ? english : zh;
  const panel = panelAt(article, "try-tools", t("哪些支出已经核实？", "Which expenses have you verified?"));
  if (!panel) return;
  panel.append(element("p", t("打开两张虚构的收据，算出有单据支持的金额。", "Open the two fictional receipts and total the amounts you can substantiate.")));
  const records = [
    ["R-41", t("北站 → 会场", "North Station → conference venue"), 4680],
    ["R-42", t("会场 → 北站", "Conference venue → North Station"), 3820]
  ];
  const seen = new Set();
  const tally = element("p");
  tally.setAttribute("aria-live", "polite");
  const draft = element("button", t("查看报销草稿", "View expense draft"));
  draft.type = "button";
  const result = element("p");
  result.setAttribute("aria-live", "polite");
  for (const [id, route, cents] of records) {
    const details = element("details");
    const summary = element("summary", id);
    details.append(summary, element("p", t("6 月 3 日 · 已付 · ", "3 June · Paid · ") + route + " · ¥" + (cents / 100).toFixed(2)));
    details.addEventListener("toggle", () => {
      if (details.open) seen.add(id);
      update();
    });
    panel.append(details);
  }
  function update() {
    const sum = records.reduce((v, [id, ,cents]) => v + (seen.has(id) ? cents : 0), 0);
    tally.textContent = t("已查看单据合计 ¥", "Total on receipts viewed: ¥") + (sum / 100).toFixed(2);
    draft.disabled = seen.size !== records.length;
  }
  draft.addEventListener("click", () => {
    result.textContent = t("草稿：R-41 与 R-42 合计 ¥85.00。现有材料没有报销政策。下一步是查政策，请有权限的人确认。", "Draft: R-41 and R-42 total ¥85.00. The materials do not include the reimbursement policy. Check the policy and ask the authorized approver.");
  });
  update();
  panel.append(tally, draft, result);
}
