export async function mountContinuations(article, english) {
  const anchor = article.querySelector("#try-choices");
  const introduction = anchor?.closest("p")?.nextElementSibling;
  const host = introduction?.tagName === "P" ? introduction : anchor;
  if (!host) return;
  const prefix = english ? "en/" : "";
  const response = await fetch("../book/" + prefix + "docs/01-continuations/continuations.json");
  if (!response.ok || !article.isConnected) return;
  const data = await response.json();
  if (!article.isConnected) return;
  const title = english ? "Continue the sentence" : "逐步续写";
  const panel = document.createElement("section");
  panel.className = "chapter-lab";
  panel.setAttribute("aria-label", title);
  const heading = document.createElement("h3");
  heading.textContent = title;
  const result = document.createElement("p");
  result.setAttribute("aria-live", "polite");
  const options = document.createElement("div");
  options.className = "lab-options";
  const message = document.createElement("p");
  const reset = document.createElement("button");
  reset.type = "button";
  reset.textContent = english ? "Start again" : "重新开始";
  let key = "";
  let text = data.prompts[0];
  function display() {
    result.textContent = text.replaceAll("�", english ? "[partial character]" : "〔字待补全〕");
    options.replaceChildren();
    const choices = data.tree[key] || [];
    for (const [index, choice] of choices.entries()) {
      const btn = document.createElement("button");
      btn.type = "button";
      const blank = english ? "space" : "空格";
      const newline = english ? "new line" : "换行";
      const fragment = choice.text.slice(text.replace(/�+$/, "").length);
      const label = fragment.replaceAll("�", english ? "partial character" : "字的一部分")
        .replaceAll("\n", " ↵ " + newline).trim() || blank;
      btn.textContent = label + " · " + choice.percent.toFixed(2) + "%";
      btn.addEventListener("click", () => {
        key += index;
        text = choice.text;
        display();
        (options.firstElementChild || reset).focus({preventScroll:true});
      });
      options.append(btn);
    }
    message.textContent = choices.length
      ? (english ? "Choice " : "第 ") + (key.length + 1) + (english ? " of 6" : " / 6 步")
      : (english ? "End of this recorded path." : "这条实测路径已走完。");
    reset.disabled = !key.length;
  }
  reset.addEventListener("click", () => {
    key = "";
    text = data.prompts[0];
    display();
    options.firstElementChild?.focus({preventScroll:true});
  });
  panel.append(heading, result, message, options, reset);
  host.after(panel);
  const link = introduction?.querySelector('a[href*="#try-choices"]');
  if (link) link.href = "#try-choices";
  display();
}
