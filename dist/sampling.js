const dataRoot = new URL("./book/", import.meta.url);

function element(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

function tokenLabel(labels, id, english) {
  const raw = labels[id];
  if (raw == null) return (english ? "Unassigned ID " : "未定义编号 ") + id;
  if (raw.includes("�")) return (english ? "Byte fragment #" : "字节片段 #") + id;
  return raw.replaceAll(" ", "␠").replaceAll("\n", "↵").replaceAll("\t", "⇥")
    .replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, char =>
      "⟨U+" + char.codePointAt(0).toString(16).toUpperCase() + "⟩");
}

function distribution(scores, temperature, first) {
  const cumulative = new Float64Array(scores.length);
  const weights = new Float64Array(scores.length);
  let total = 0;
  for (let id = 0; id < scores.length; id++) {
    // Zero is a separate greedy mode. The exponential formula requires T > 0.
    const weight = temperature === 0 ? Number(id === first) :
      Math.exp((scores[id] - scores[first]) / temperature);
    weights[id] = weight;
    total += weight;
    cumulative[id] = total;
  }
  return {cumulative, weights, total};
}

function draw({cumulative, total}) {
  const target = Math.random() * total;
  let lo = 0;
  let hi = cumulative.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (cumulative[mid] > target) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

async function resource(path, type) {
  const response = await fetch(new URL(path, dataRoot));
  if (!response.ok) throw new Error("Measurement data unavailable");
  return response[type]();
}

export async function mountSampling(article, english) {
  const anchor = article.querySelector("#try-sampling");
  if (!anchor) return;
  const introduction = anchor.closest("p")?.nextElementSibling;
  const host = introduction?.tagName === "P" ? introduction : (anchor.closest("p") || anchor);
  const link = introduction?.querySelector('a[href*="#try-sampling"]');
  if (link) link.href = "#try-sampling";
  const local = (zh, en) => english ? en : zh;
  const panel = element("section");
  panel.className = "chapter-lab";
  panel.setAttribute("aria-label", local("温度与采样", "Temperature and sampling"));
  host.after(panel);
  panel.append(element("p", local("正在载入实测分数…", "Loading measured scores…")));

  let scores, labels;
  try {
    const prefix = english ? "en/" : "";
    const [buffer, names] = await Promise.all([
      resource(prefix + "docs/01-continuations/sampling.f32", "arrayBuffer"),
      resource("assets/experiments/sampling-labels.json", "json")
    ]);
    const view = new DataView(buffer);
    if (view.byteLength !== names.length * 4 || !names.length) throw new Error("Size mismatch");
    scores = Float32Array.from({length: names.length}, (_, i) => view.getFloat32(i * 4, true));
    labels = names;
  } catch {
    panel.replaceChildren(element("p", local("暂时无法载入实测数据。下方表格保留了三个温度的结果。",
      "The measured scores could not be loaded. The table below lists results at three temperatures.")));
    return;
  }
  if (!panel.isConnected) return;
  const ranked = Array.from(scores.keys()).sort((a, b) => scores[b] - scores[a] || a - b).slice(0, 5);
  const heading = element("h3", local("温度与采样", "Temperature and sampling"));
  const prefix = element("p", local("固定开头　我饿了，想吃", "Fixed opening　I'm hungry and I'd like to eat"));
  const control = element("label", local("温度 ", "Temperature "));
  const value = element("output");
  const slider = element("input");
  slider.type = "range";
  slider.id = "sampling-temperature";
  slider.min = "0";
  slider.max = "1.8";
  slider.step = "0.1";
  slider.value = "1";
  value.setAttribute("for", slider.id);
  control.htmlFor = slider.id;
  control.append(value);
  const chart = element("div");
  const note = element("p", local(
    "图列前五名，各条均以 100% 为满格。每次从全部 151,936 个得分位置抽一项；␠ 表示空格。",
    "The chart shows five leaders on a 0–100% scale. Each draw uses all 151,936 scored positions. ␠ marks a space."
  ));
  const button = element("button", local("连续抽样十次", "Draw ten samples"));
  button.type = "button";
  const history = element("div");
  history.setAttribute("aria-live", "polite");
  let current;

  function update() {
    const temperature = Number(slider.value);
    value.textContent = temperature.toFixed(1);
    current = distribution(scores, temperature, ranked[0]);
    chart.replaceChildren();
    let topShare = 0;
    for (const id of ranked) {
      const percent = 100 * current.weights[id] / current.total;
      topShare += percent;
      const row = element("div");
      const bar = element("progress");
      bar.max = 100;
      bar.value = percent;
      bar.setAttribute("aria-hidden", "true");
      row.append(bar, document.createTextNode("　" + tokenLabel(labels, id, english) + " · " + percent.toFixed(2) + "%"));
      chart.append(row);
    }
    chart.append(element("p", local("其余合计　", "All others combined　") +
      Math.max(0, 100 - topShare).toFixed(2) + "%"));
  }

  slider.addEventListener("input", update);
  button.addEventListener("click", () => {
    const samples = Array.from({length: 10}, () => tokenLabel(labels, draw(current), english));
    const batch = element("p");
    batch.append(element("strong", local("温度 ", "Temperature ") + value.textContent + "　"));
    for (const [i, sample] of samples.entries()) {
      if (i > 0) batch.append(document.createTextNode(" · "));
      batch.append(element("bdi", sample));
    }
    history.prepend(batch);
    if (history.children.length > 3) history.lastElementChild.remove();
  });
  panel.replaceChildren(heading, prefix, control, slider, note, chart, button, history);
  update();
}
