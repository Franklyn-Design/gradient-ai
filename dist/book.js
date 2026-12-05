"use strict";
let englishEdition = document.documentElement.lang === "en";
const localized = (chinese, english) => englishEdition ? english : chinese;
let bookRoot = localized("../book/", "../book/en/");
const repository = "Franklyn-Design/gradient-ai";
const gitRoot = "https://github.com/" + repository;
const readingPath = () => new URLSearchParams(location.search).get("read");
const $ = (id) => document.getElementById(id);
const route = (path, hash = "") => path === "README.md" ? "./" : "?read=" + encodeURIComponent(path) + hash;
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
  let size = $("reading-size").valueAsNumber;
  try {
    const saved = Number(localStorage.getItem("gradient.readingSize"));
    if (Number.isInteger(saved) && saved >= Number($("reading-size").min) && saved <= Number($("reading-size").max)) size = saved;
  } catch { /* The control also works without browser storage. */ }
  function sync() {
    const control = $("reading-size");
    control.value = String(size);
    $("reader").style.setProperty("--reading-size", (size / 16) + "rem");
    $("size-value").value = size + " px";
    control.setAttribute("aria-valuetext", size + localized(" 像素", " pixels"));
  }
  document.addEventListener("input", event => {
    if (event.target.id !== "reading-size") return;
    size = event.target.valueAsNumber;
    sync();
    try { localStorage.setItem("gradient.readingSize", String(size)); } catch { /* Optional preference. */ }
  });
  return sync;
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

function mountChapterNavigation(article, previous, next) {
  const heading = article.querySelector("h1");
  const oldTop = heading?.nextElementSibling;
  const oldBottom = article.querySelector(":scope > p:last-of-type");
  // The manuscript keeps its own navigation for readers on GitHub.
  for (const row of [oldTop, oldBottom]) {
    if (row?.matches("p") && row.querySelector(':scope > a[href="./#contents"]')) row.remove();
  }

  function chapterLink(label, chapter, relation) {
    const anchor = link(label, chapter.path);
    anchor.rel = relation;
    anchor.title = chapter.number + " · " + chapter.title;
    anchor.setAttribute("aria-label", label + " · " + anchor.title);
    return anchor;
  }
  const bottom = element("nav", "", "chapter-turns chapter-end");
  bottom.setAttribute("aria-label", localized("章末导航", "Chapter ending"));
  if (previous) {
    const back = chapterLink(localized("← 上一章", "← Previous"), previous, "prev");
    const top = element("nav", "", "chapter-turns");
    top.setAttribute("aria-label", localized("章首导航", "Chapter opening"));
    top.append(back);
    bottom.append(back.cloneNode(true));
    heading?.after(top);
  }
  const references = element("span", "", "chapter-references");
  references.append(link(localized("目录", "Contents"), "README.md"),
    link(localized("术语词典", "Glossary"), "appendix/glossary.md"));
  bottom.append(references);
  if (next) bottom.append(chapterLink(localized("下一章 →", "Next →"), next, "next"));
  article.append(bottom);
}

async function renderChapter(article, requested, parts) {
  const chapters = parts.flatMap(part => part.rows);
  const index = chapters.findIndex(chapter => chapter.path === requested);
  if (!readable(requested) || !(index >= 0 || requested.startsWith("appendix/") || requested.startsWith("docs/00-guide/") || requested.startsWith("code/"))){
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
  if (requested === "appendix/glossary.md") {
    const {mountGlossary} = await import("./glossary.js");
    if (article.isConnected) mountGlossary(article);
  }
  if (index >= 0) {
    const practice = await import("./practice.js").catch(() => null);
    if (!article.isConnected) return;
    await practice?.mountPractice(article, requested);
  }
  if (!article.isConnected) return;
  if (index >= 0) mountChapterNavigation(article, chapters[index - 1], chapters[index + 1]);
  scrollToAnchor();
  await diagrams(article).catch(()=>{});
  if (article.isConnected) scrollToAnchor();
}

function showReadError() {
  $("notice").replaceChildren(document.createTextNode(localized("暂时无法打开这一页。","This page could not be opened. ")),link(localized("返回首页","Return home"),"README.md"));
}

function prepareEdition(saved) {
  const parts = contents(saved);
  if (!parts.length) return parts;
  const extent = (englishEdition ? /^\*\*Edition length\*\* +(.+)$/m : /^\*\*本版篇幅\*\*[　 ]+(.+)$/m).exec(saved);
  const method = (englishEdition ? /^Word counts include.*$/m : /^篇幅按目录.*$/m).exec(saved);
  if (extent && method) {
    $("book-extent").textContent = extent[1];
    $("extent-method").textContent = method[0];
    $("extent-note").hidden = false;
  }
  showCatalog(parts);
  $("filter").addEventListener("input",e=>showCatalog(parts,e.target.value));
  $("shelf").open = matchMedia("(min-width:651px)").matches;
  return parts;
}

async function main() {
  const syncMusic = setupReadingMusic();
  const syncSize = setupReadingSize();
  const editions = new Map();
  const shellParts = ["header", "main", "footer", ".skip"];
  let shellPath = location.pathname;
  let routeKey;
  let sequence = 0;

  // Keep the audio element outside both translated page shells.
  async function editionAt(path) {
    if (!editions.has(path)) {
      const load = async () => {
        const isEnglish = path === "/en/";
        const root = isEnglish ? "../book/en/" : "../book/";
        const html = path === shellPath ? document : new DOMParser().parseFromString(await fetchText(path), "text/html");
        const nodes = shellParts.map(selector => html.querySelector(selector));
        const saved = await fetchText(root + "README.md");
        return {nodes, saved, root, lang: html.documentElement.lang, title: html.title,
          description: html.querySelector('meta[name="description"]').content};
      };
      editions.set(path, load().catch(error => { editions.delete(path); throw error; }));
    }
    return editions.get(path);
  }

  function updateLanguageLink() {
    $("edition-switch").href = (englishEdition ? "/zh-cn/" : "/en/") + location.search + location.hash;
  }
  async function navigate(focus = false) {
    const ticket = ++sequence;
    const path = location.pathname;
    let requested = readingPath();
    if (requested && requested !== "appendix/glossary.md") {
      history.replaceState(null, "", path);
      requested = null;
    }
    routeKey = path + location.search;
    try {
      const edition = await editionAt(path);
      if (ticket !== sequence) return;
      if (shellPath !== path) {
        shellParts.forEach((selector, i) => document.querySelector(selector).replaceWith(edition.nodes[i]));
        shellPath = path;
      }
      document.documentElement.lang = edition.lang;
      document.querySelector('meta[name="description"]').content = edition.description;
      englishEdition = edition.lang === "en";
      bookRoot = edition.root;
      document.title = edition.title;
      if (!edition.parts) edition.parts = prepareEdition(edition.saved);
      updateLanguageLink();
      const home = !requested || requested === "README.md";
      $("hero").hidden = !home;
      $("contents").hidden = !home;
      $("reader").hidden = home;
      const music = $("reading-music");
      if (home) $("contents").prepend(music);
      else document.querySelector(".reader-tools").prepend(music);
      syncMusic();
      syncSize();
      $("notice").replaceChildren();
      const previous = $("article");
      const article = previous.cloneNode(false);
      article.classList.remove("glossary");
      previous.replaceWith(article);
      if (focus) {
        (home ? $("main") : article).focus({preventScroll:true});
        window.scrollTo(0, 0);
      }
      if (home) { scrollToAnchor(); return; }
      if (edition.parts.length) sidebar(edition.parts, requested);
      await renderChapter(article, requested, edition.parts);
    } catch {
      if (ticket === sequence) showReadError();
    }
  }
  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target.closest("a[href]");
    if (!(anchor instanceof HTMLAnchorElement) || anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self")) return;
    const url = new URL(anchor.href);
    if (url.origin !== location.origin || !["/en/", "/zh-cn/"].includes(url.pathname)) return;
    if (url.pathname + url.search === routeKey && url.hash) return;
    event.preventDefault();
    if (url.href !== location.href) history.pushState(null, "", url);
    navigate(true);
  });
  window.addEventListener("popstate", () => {
    if (location.pathname + location.search !== routeKey) navigate();
  });
  window.addEventListener("hashchange", updateLanguageLink);
  await navigate();
}
main().catch(showReadError);
