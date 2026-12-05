// Packed from Qwen2.5-0.5B revision bae5ceaee026f0d0592858b2bd27645a06f19c42.
// See scripts/build_token_lab.py and assets/token-lab/LICENSE.
const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8", {fatal: true, ignoreBOM: true});
// The upstream regexp uses Unicode whitespace. JS's \s additionally includes BOM.
const chunks = /'(?:s|t|re|ve|m|ll|d)|[^\r\n\p{L}\p{N}]?\p{L}+|\p{N}| ?[^\p{White_Space}\p{L}\p{N}]+[\r\n]*|\p{White_Space}*[\r\n]+|\p{White_Space}+(?![^\p{White_Space}])|\p{White_Space}+/giu;
const rankKey = (left, right) => left * 262144 + right;
let tablePromise;

export function readTokenTable(buffer) {
  const view = new DataView(buffer);
  const length = view.getUint32(0, true);
  const added = JSON.parse(decoder.decode(new Uint8Array(buffer, 4, length)));
  const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const special = new RegExp("(" + Object.keys(added).map(escape).join("|") + ")", "gu");
  const byteId = new Uint8Array(256);
  const offset = 4 + length;
  for (let id = 0; id < 256; id++) byteId[view.getUint8(offset + id)] = id;
  const ranks = new Map();
  for (let i = offset + 256, id = 256; i < buffer.byteLength; i += 8, id++) {
    ranks.set(rankKey(view.getUint32(i, true), view.getUint32(i + 4, true)), id);
  }
  return {added, special, byteId, ranks};
}

function getTable() {
  if (!tablePromise) {
    tablePromise = fetch(new URL("./assets/token-lab/qwen25-bpe.bin", import.meta.url))
      .then(response => {
        if (!response.ok) throw new Error("Missing token table");
        return response.arrayBuffer();
      }).then(readTokenTable).catch(error => {
        tablePromise = undefined;
        throw error;
      });
  }
  return tablePromise;
}

function encodeChunk(text, table) {
  const bytes = encoder.encode(text);
  let items = Array.from(bytes, (byte, index) => ({id: table.byteId[byte], start: index, end: index + 1}));
  while (items.length > 1) {
    let lowest = Infinity;
    let pair;
    for (let i = 1; i < items.length; i++) {
      const key = rankKey(items[i - 1].id, items[i].id);
      const rank = table.ranks.get(key);
      if (rank < lowest) {
        lowest = rank;
        pair = key;
      }
    }
    if (lowest === Infinity) break;
    const next = [];
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (i + 1 < items.length && rankKey(item.id, items[i + 1].id) === pair) {
        next.push({id: lowest, start: item.start, end: items[++i].end});
      } else {
        next.push(item);
      }
    }
    items = next;
  }
  return items.map(({id, start, end}) => {
    const piece = bytes.subarray(start, end);
    try {
      return {id, text: decoder.decode(piece)};
    } catch {
      return {id, hex: Array.from(piece, b => b.toString(16).padStart(2, "0").toUpperCase()).join(" ")};
    }
  });
}

export function encodeTokens(input, table) {
  const tokens = [];
  for (const part of input.split(table.special)) {
    if (Object.hasOwn(table.added, part)) {
      tokens.push({id: table.added[part], text: part});
      continue;
    }
    for (const [chunk] of part.normalize("NFC").matchAll(chunks)) tokens.push(...encodeChunk(chunk, table));
  }
  return tokens;
}

const examples = [
  ["中文", "Chinese", "明天下午两点开会，请把去年的租房合同带上。"],
  ["英文", "English", "Meeting at 2 PM tomorrow. Please bring last year's lease agreement."],
  ["中英混排", "Mixed", "明天下午 2 PM 开会。"],
  ["apple", "apple", "apple"], ["␠apple", "␠apple", " apple"], ["Apple", "Apple", "Apple"],
  ["数字", "Digits", "184930275"], ["日期 1", "Date 1", "2026-12-05"], ["日期 2", "Date 2", "2026年12月5日"],
  ["龘", "龘", "龘"], ["asdfghjkl", "asdfghjkl", "asdfghjkl"],
];

export function mountTokens(article, english) {
  const anchor = article.querySelector("#try-tokens");
  if (!anchor || article.querySelector(".token-lab")) return;
  const host = anchor.closest("p") || anchor;
  const intro = host.nextElementSibling;
  const after = intro?.tagName === "P" ? intro : host;
  const localLink = after.querySelector('a[href*="#try-tokens"]');
  if (localLink) localLink.href = "#try-tokens";
  if (!document.querySelector("link[data-token-lab]")) {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = new URL("./assets/token-lab/panel.css", import.meta.url).href;
    css.dataset.tokenLab = "";
    document.head.append(css);
  }

  const element = (tag, text) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const panel = element("section");
  panel.className = "chapter-lab token-lab";
  const title = element("h3", english ? "Inside the tokenizer" : "看一看词元");
  panel.setAttribute("aria-label", title.textContent);
  const label = element("label", english ? "Enter text or choose an example" : "输入文字，或选一个例句");
  const input = element("textarea");
  input.rows = 3;
  input.maxLength = 1024;
  input.spellcheck = false;
  input.id = "token-lab-input";
  label.htmlFor = input.id;
  input.value = examples[english ? 1 : 0][2];
  const buttons = element("div");
  buttons.className = "lab-options";
  const status = element("output");
  status.setAttribute("aria-live", "polite");
  status.setAttribute("for", input.id);
  const pieces = element("ol");
  pieces.setAttribute("aria-label", english ? "Token fragments and IDs" : "词元片段和编号");
  const hint = element("p", english
    ? "␠ marks a space. ↵ marks a line break. A hex label gives the bytes of a piece that cuts through a character."
    : "␠ 表示空格，↵ 表示换行。边界落在一个字内部时，色块会用十六进制显示这块的字节。");
  const source = element("p", english
    ? "Qwen2.5-0.5B · revision bae5cea · Text is split in your browser."
    : "Qwen2.5-0.5B · 版本 bae5cea · 文字在浏览器内完成切分。");
  const retry = element("button", english ? "Reload token table" : "重新载入词表");
  retry.type = "button";
  retry.hidden = true;
  let table;
  let loading = false;
  function render() {
    for (const [i, btn] of Array.from(buttons.children).entries()) {
      btn.setAttribute("aria-pressed", String(input.value === examples[i][2]));
    }
    if (!table) return;
    const result = encodeTokens(input.value, table);
    status.textContent = english ? result.length + (result.length === 1 ? " token" : " tokens") : "共 " + result.length + " 个词元";
    const list = document.createDocumentFragment();
    for (const token of result) {
      const item = element("li");
      const visible = token.hex ? (english ? "bytes " : "字节 ") + token.hex
        : token.text.replaceAll(" ", "␠").replaceAll("\n", "↵").replaceAll("\r", "␍").replaceAll("\t", "⇥")
          .replace(/[\p{Cc}\p{Cf}\p{Z}]/gu, c => "U+" + c.codePointAt(0).toString(16).toUpperCase().padStart(4, "0"));
      item.append(element("code", visible), element("small", "ID " + token.id));
      list.append(item);
    }
    pieces.replaceChildren(list);
  }
  async function load() {
    if (loading || table) return;
    loading = true;
    retry.hidden = true;
    status.textContent = english ? "Loading token table…" : "正在载入词表……";
    try {
      table = await getTable();
      if (panel.isConnected) render();
    } catch {
      status.textContent = english ? "The token table could not be loaded." : "词表载入失败。";
      retry.hidden = false;
    } finally {
      loading = false;
    }
  }
  for (const [zh, en, text] of examples) {
    const btn = element("button", english ? en : zh);
    btn.type = "button";
    btn.addEventListener("click", () => { input.value = text; render(); load(); });
    buttons.append(btn);
  }
  input.addEventListener("input", () => { render(); load(); });
  input.addEventListener("focus", load);
  retry.addEventListener("click", load);
  panel.append(title, label, input, buttons, status, retry, pieces, hint, source);
  after.after(panel);
  render();
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); load(); }
    }, {rootMargin: "300px"});
    observer.observe(panel);
  } else {
    load();
  }
}
