"use strict";
const englishEdition = document.documentElement.lang === "en";
const localized = (chinese, english) => englishEdition ? english : chinese;
const bookRoot = localized("../book/", "../book/en/");
const repository = "Franklyn-Design/gradient-ai";
const gitRoot = "https://github.com/" + repository;
const readingPath = () => new URLSearchParams(location.search).get("read");
const $ = (id) => document.getElementById(id);
const route = (path, hash = "") => path === "README.md" ? "./#contents" : "?read=" + encodeURIComponent(path) + hash;
const readable = (p) => /^(?:docs|appendix|code)\/[\w./-]+$/.test(p) && !p.includes("..");
const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`]/g, "");
function element(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}
function link(label, path, className) {
  const a = element("a", label, className);
  a.href = route(path);
  return a;
}
async function fetchText(url, timeout = 4000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, {signal: controller.signal});
    if (!response.ok) throw Error(String(response.status));
    return await response.text();
  } finally { clearTimeout(timer); }
}
function contents(markdown) {
  const parts = [];
  let part;
  for (const line of markdown.split("\n")) {
    const group = (englishEdition ? /^## (Part [IVXLCDM]+) · (.+)$/ : /^## (第[^　 ]+部)[　 ]+(.+)$/).exec(line);
    if (group) {
      part = {number:group[1], name:group[2], rows:[]};
      parts.push(part);
    }
    const guide = (englishEdition ? /^\[(Part [IVXLCDM]+ introduction)\]\((docs\/00-guide\/[\w-]+\.md)\) +(.+)$/ : /^\[(第[^\]]+部导读)\]\((docs\/00-guide\/[\w-]+\.md)\)[　 ]+(.+)$/).exec(line);
    if (part && guide) part.guide = {title:guide[1], path:guide[2], description:plain(guide[3])};
    const row = /^\| \[([^\]]+)\]\((docs\/[\w./-]+\.md)\) \| (.*?) \|(?: ([\d,]+) \|)?$/.exec(line);
    if (part && row) {
      const [number, ...rest] = row[1].split(localized("　", " · "));
      part.rows.push({path:row[2], number, title:rest.join(localized("　", " · ")) || row[1], question:plain(row[3]), words:row[4]});
    }
  }
  return parts.filter(group => group.rows.length);
}
function showCatalog(parts, term = "") {
  const root = $("parts");
  root.replaceChildren();
  const needle = term.trim().toLowerCase();
  parts.forEach((part, i) => {
    const rows = part.rows.filter(row => (part.name + row.number + row.title + row.question).toLowerCase().includes(needle));
    if (!rows.length) return;
    const section = element("details", "", "part");
    section.open = !!needle || i === 0;
    const heading = element("summary");
    heading.append(element("span",part.number,"part-no"),element("span",part.name),element("span",rows.length+localized(" 章", rows.length === 1 ? " chapter" : " chapters"),"count"));
    const list = element("ol","","rows");
    rows.forEach(row => {
      const item = element("li"), a=link("",row.path);
      const title = element("span",row.title);
      if (row.words) title.append(element("small"," · "+row.words+localized(" 字"," words"),"chapter-extent"));
      a.append(element("small",row.number),title);
      item.append(a); list.append(item);
    });
    section.append(heading);
    if (part.guide) {
      const intro = element("p", "", "part-intro");
      intro.append(link(part.guide.title,part.guide.path), document.createTextNode("　"+part.guide.description));
      section.append(intro);
    }
    section.append(list); root.append(section);
  });
  if (!root.children.length) root.append(element("p",localized("没有找到匹配章节，请试试另一个词。","No matching chapters. Try another word.")));
}
function sidebar(parts, requested) {
  const root = $("shelf-list");
  root.replaceChildren();
  function readingLink(label, path) {
    const a = link(label, path, "side-link");
    if (path === requested) { a.classList.add("current"); a.setAttribute("aria-current", "page"); }
    return a;
  }
  root.append(readingLink(localized("前言","Preface"), "docs/00-guide/00-00-preface.md"));
  for (const part of parts) {
    const group = element("details");
    group.open = part.guide?.path === requested || part.rows.some(row => row.path === requested);
    group.append(element("summary",part.number+"　"+part.name));
    if (part.guide) group.append(readingLink(part.guide.title,part.guide.path));
    part.rows.forEach(row => group.append(readingLink(row.number+"　"+row.title,row.path)));
    root.append(group);
  }
  root.append(readingLink(localized("入门自测","Opening quiz"),"docs/00-guide/00-03-self-check.md"),readingLink(localized("术语词典","Glossary"),"appendix/glossary.md"));
}
function rewriteLinks(article,path,ref) {
  for(const a of article.querySelectorAll("a[href]")) {
    const raw = a.getAttribute("href");
    if(raw.startsWith("#")) continue;
    const target = new URL(raw,new URL(path,"https://book.invalid/"));
    if (target.origin!=="https://book.invalid") continue;
    const file = decodeURIComponent(target.pathname.slice(1));
    if(file==="README.md" || (readable(file) && file.endsWith(".md"))) a.href=route(file,target.hash);
    else if(readable(file) && file.startsWith("code/")) a.href=bookRoot+file;
    else a.href=gitRoot+"/blob/"+ref+"/"+(englishEdition ? "en/" : "")+file+target.hash;
  }
  // Chinese full-width spaces can hang past the screen between chapter links.
  for (const anchor of article.querySelectorAll("p > a + a")) {
    const separator = anchor.previousSibling;
    if (separator?.nodeType === Node.TEXT_NODE && separator.textContent.trim() === "｜") {
      separator.textContent = " ｜ ";
    }
  }
  for(const img of article.querySelectorAll("img[src]")){
    const dest=new URL(img.getAttribute("src"),new URL(path,"https://book.invalid/"));
    if(dest.origin==="https://book.invalid") img.src=bookRoot+dest.pathname.slice(1);
  }
  for(const table of article.querySelectorAll("table")){
    const frame=element("div","","table-wrap");table.before(frame);frame.append(table);
  }
}
let diagramLibrary;
let diagramId = 0;
function loadDiagramLibrary() {
  if (!diagramLibrary) {
    diagramLibrary = new Promise((resolve, reject) => {
      const tag = element("script");
      tag.src = "../vendor/mermaid.js";
      tag.onload = resolve;
      tag.onerror = reject;
      document.head.append(tag);
    }).then(() => {
      mermaid.initialize({startOnLoad:false,securityLevel:"strict",theme:"base",themeVariables:{primaryColor:"#eee7fb",primaryBorderColor:"#aa93d0",primaryTextColor:"#261936",lineColor:"#705790",fontFamily:"system-ui, sans-serif"}});
    }).catch(error => {
      diagramLibrary = null;
      throw error;
    });
  }
  return diagramLibrary;
}
async function diagrams(article) {
  const blocks = article.querySelectorAll("pre > code.language-mermaid");
  if (!blocks.length) return;
  await loadDiagramLibrary();
  for (const block of blocks) {
    if (!article.isConnected) return;
    try {
      const result = await mermaid.render("book-diagram-" + (++diagramId), block.textContent);
      const frame = element("div", "", "diagram");
      frame.innerHTML = result.svg;
      block.parentElement.replaceWith(frame);
    } catch { /* Keep the text diagram if rendering is unavailable. */ }
  }
}
// A glossary link often touches Chinese prose on both sides. CommonMark can
// treat its surrounding asterisks as punctuation instead of emphasis.
marked.use({ extensions: [{
  name: "glossaryEmphasis",
  level: "inline",
  start(text) { return text.indexOf("**["); },
  tokenizer(text) {
    const match = /^\*\*(\[[^\]\n]+\]\((?:\.\.\/)*appendix\/glossary\.md#term-[\w-]+\)(?:（[^*\n]*）)?)\*\*/u.exec(text);
    if (match) return {type: "strong", raw: match[0], tokens: this.lexer.inlineTokens(match[1])};
  }
}] });

function setupReadingSize() {
  const control = $("reading-size");
  const key = "gradient.readingSize";
  try {
    const saved = Number(localStorage.getItem(key));
    if (Number.isInteger(saved) && saved >= Number(control.min) && saved <= Number(control.max)) {
      control.value = String(saved);
    }
  } catch { /* The control still works without storage. */ }
  function apply() {
    const size = control.valueAsNumber;
    $("reader").style.setProperty("--reading-size", (size / 16) + "rem");
    $("size-value").value = size + " px";
    control.setAttribute("aria-valuetext", size + localized(" 像素"," pixels"));
  }
  control.addEventListener("input", () => {
    apply();
    try { localStorage.setItem(key, control.value); } catch { /* Optional preference. */ }
  });
  apply();
}

function scrollToAnchor() {
  if (!location.hash) return;
  let id;
  try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
  const target = document.getElementById(id);
  if (!target) return;
  for (let parent = target.parentElement; parent; parent = parent.parentElement) {
    if (parent.tagName === "DETAILS") parent.open = true;
  }
  target.scrollIntoView();
}

async function renderChapter(article, requested, parts) {
  const found=parts.some(part=>part.rows.some(row=>row.path===requested));
  if (!readable(requested) || !(found || requested.startsWith("appendix/") || requested.startsWith("docs/00-guide/") || requested.startsWith("code/"))){
    throw Error(localized("这一页不在本书目录中。","This page is outside the book."));
  }
  const md=await fetchText(bookRoot+requested);
  if (!article.isConnected) return;
  if(!requested.endsWith(".md")){
    const pre=element("pre"),code=element("code",md);pre.append(code);article.append(pre);return;
  }
  article.innerHTML=DOMPurify.sanitize(marked.parse(md),{ADD_TAGS:["details","summary"],ADD_ATTR:["id","open"]});
  // Summary labels inside raw HTML blocks bypass the Markdown inline lexer.
  for (const summary of article.querySelectorAll("summary")) {
    if (!summary.childElementCount && /\[[^\]]+\]\(/.test(summary.textContent)) {
      summary.innerHTML = DOMPurify.sanitize(marked.parseInline(summary.textContent), {
        ALLOWED_TAGS: ["a", "strong", "em", "code"], ALLOWED_ATTR: ["href"]
      });
    }
  }
  document.title=(article.querySelector("h1")?.textContent || localized("阅读","Read"))+" · Gradient";
  rewriteLinks(article,requested,"main");
  const practice = await import("./practice.js").catch(() => null);
  if (!article.isConnected) return;
  practice?.mountPractice(article, requested);
  scrollToAnchor();
  await diagrams(article).catch(()=>{});
  if (article.isConnected) scrollToAnchor();
}

function showReadError() {
  $("notice").replaceChildren(document.createTextNode(localized("暂时无法打开这一页。","This page could not be opened. ")),link(localized("回到目录","Return to contents"),"README.md"));
}

async function main(){
  const language = $("edition-switch");
  const alternate = language.getAttribute("href");
  const updateLanguageLink = () => { language.href = alternate + location.search + location.hash; };
  updateLanguageLink();
  window.addEventListener("hashchange", updateLanguageLink);
  const saved=await fetchText(bookRoot+"README.md");
  const parts=contents(saved);
  const requested = readingPath();
  if (!requested || requested==="README.md"){
    const extent = (englishEdition ? /^\*\*Edition length\*\* +(.+)$/m : /^\*\*本版篇幅\*\*[　 ]+(.+)$/m).exec(saved);
    const method = (englishEdition ? /^Word counts include.*$/m : /^篇幅按目录.*$/m).exec(saved);
    if (extent && method) {
      $("book-extent").textContent = extent[1];
      $("extent-method").textContent = method[0];
      $("extent-note").hidden = false;
    }
    showCatalog(parts);
    $("filter").addEventListener("input",e=>showCatalog(parts,e.target.value));
    if (["#contents", "#music-credits", "#credits-title"].includes(location.hash)) $(location.hash.slice(1)).scrollIntoView();
    return;
  }
  $("hero").hidden = true;
  $("contents").hidden = true;
  $("reader").hidden = false;
  $("shelf").open = matchMedia("(min-width:651px)").matches;
  setupReadingSize();
  setupReadingMusic();

  // Keep the reader controls and its playing audio alive across chapter changes.
  let currentPath;
  function openChapter(path, focus = false) {
    currentPath = path;
    updateLanguageLink();
    sidebar(parts, path);
    $("notice").replaceChildren();
    const previous = $("article");
    const article = previous.cloneNode(false);
    previous.replaceWith(article);
    if (focus) {
      article.focus({preventScroll:true});
      window.scrollTo(0, 0);
    }
    renderChapter(article, path, parts).catch(() => {
      if (article.isConnected) showReadError();
    });
  }
  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target.closest("a[href]");
    if (!(anchor instanceof HTMLAnchorElement) || anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self")) return;
    const url = new URL(anchor.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname) return;
    const path = url.searchParams.get("read");
    if (!path || !readable(path) || (url.search === location.search && url.hash)) return;
    event.preventDefault();
    if (url.href !== location.href) history.pushState(null, "", url);
    openChapter(path, true);
  });
  window.addEventListener("popstate", () => {
    const path = readingPath();
    if (path && path !== currentPath) openChapter(path);
  });
  openChapter(requested);
}
main().catch(showReadError);
