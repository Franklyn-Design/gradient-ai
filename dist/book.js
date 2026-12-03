"use strict";
const repository = "Franklyn-Design/gradient-ai";
const rawRoot = "https://raw.githubusercontent.com/" + repository + "/";
const gitRoot = "https://github.com/" + repository;
const query = new URLSearchParams(location.search);
const requested = query.get("read");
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
    const group = /^## (第[^　 ]+部)[　 ]+(.+)$/.exec(line);
    if (group) {
      part = {number:group[1], name:group[2], rows:[]};
      parts.push(part);
    }
    const row = /^\| \[([^\]]+)\]\((docs\/[\w./-]+\.md)\) \| (.*) \|$/.exec(line);
    if (part && row) {
      const [number, ...rest] = row[1].split("　");
      part.rows.push({path:row[2], number, title:rest.join("　") || row[1], question:plain(row[3])});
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
    heading.append(element("span",part.number,"part-no"),element("span",part.name),element("span",rows.length+" 章","count"));
    const list = element("ol","","rows");
    rows.forEach(row => {
      const item = element("li"), a=link("",row.path);
      a.append(element("small",row.number),element("span",row.title));
      item.append(a); list.append(item);
    });
    section.append(heading,list); root.append(section);
  });
  if (!root.children.length) root.append(element("p","没有找到匹配章节，请试试另一个词。"));
}
function sidebar(parts) {
  $("shelf").open = matchMedia("(min-width:651px)").matches;
  const root = $("shelf-list");
  for (const part of parts) {
    const group = element("details");
    group.open = part.rows.some(row => row.path === requested);
    group.append(element("summary",part.number+"　"+part.name));
    part.rows.forEach(row => {
      const a=link(row.number+"　"+row.title,row.path,"side-link");
      if (row.path===requested) {a.classList.add("current");a.setAttribute("aria-current","page");}
      group.append(a);
    });
    root.append(group);
  }
  root.append(link("入门自测","docs/00-guide/00-03-self-check.md","side-link"),link("术语词典","appendix/glossary.md","side-link"));
}
function rewriteLinks(article,path,ref) {
  for(const a of article.querySelectorAll("a[href]")) {
    const raw = a.getAttribute("href");
    if(raw.startsWith("#")) continue;
    const target = new URL(raw,new URL(path,"https://book.invalid/"));
    if (target.origin!=="https://book.invalid") continue;
    const file = decodeURIComponent(target.pathname.slice(1));
    if(file==="README.md" || (readable(file) && file.endsWith(".md"))) a.href=route(file,target.hash);
    else if(readable(file) && file.startsWith("code/")) a.href="book/"+file;
    else a.href=gitRoot+"/blob/"+ref+"/"+file+target.hash;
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
    if(dest.origin==="https://book.invalid") img.src=rawRoot+ref+dest.pathname;
  }
  for(const table of article.querySelectorAll("table")){
    const frame=element("div","","table-wrap");table.before(frame);frame.append(table);
  }
}
async function diagrams(article) {
  const blocks=[...article.querySelectorAll("pre > code.language-mermaid")];
  if (!blocks.length) return;
  await new Promise((resolve,reject)=>{
    const tag=element("script");tag.src="vendor/mermaid.js";tag.onload=resolve;tag.onerror=reject;document.head.append(tag);
  });
  mermaid.initialize({startOnLoad:false,securityLevel:"strict",theme:"base",themeVariables:{primaryColor:"#eee7fb",primaryBorderColor:"#aa93d0",primaryTextColor:"#261936",lineColor:"#705790",fontFamily:"system-ui, sans-serif"}});
  for(const [i,block] of blocks.entries()){
    try{
      const result=await mermaid.render("book-diagram-"+i,block.textContent);
      const frame=element("div","","diagram");frame.innerHTML=result.svg;block.parentElement.replaceWith(frame);
    } catch { /* The text diagram stays readable if rendering is unavailable. */ }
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

function setupReadingSize(article) {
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
    article.style.setProperty("--reading-size", (size / 16) + "rem");
    $("size-value").value = size + " px";
    control.setAttribute("aria-valuetext", size + " 像素");
  }
  control.addEventListener("input", () => {
    apply();
    try { localStorage.setItem(key, control.value); } catch { /* Optional preference. */ }
  });
  apply();
}

async function main(){
  const saved=await fetchText("book/README.md");
  const parts=contents(saved);
  if (!requested || requested==="README.md"){
    showCatalog(parts);
    $("filter").addEventListener("input",e=>showCatalog(parts,e.target.value));
    if (["#contents", "#music-credits", "#credits-title"].includes(location.hash)) $(location.hash.slice(1)).scrollIntoView();
    return;
  }
  $("hero").hidden=true;$("contents").hidden=true;$("reader").hidden=false;sidebar(parts);
  const article=$("article");
  const found=parts.some(part=>part.rows.some(row=>row.path===requested));
  if (!readable(requested) || !(found || requested.startsWith("appendix/") || requested.startsWith("docs/00-guide/") || requested.startsWith("code/"))){
    throw Error("这一页不在本书目录中。");
  }
  const md=await fetchText("book/"+requested);
  setupReadingSize(article);
  setupReadingMusic();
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
  document.title=(article.querySelector("h1")?.textContent || "阅读")+" · Gradient";
  rewriteLinks(article,requested,"main");
  const practice = await import("./practice.js").catch(() => null);
  practice?.mountPractice(article, requested);
  const scrollToAnchor=()=>{
    if (!location.hash) return;
    let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
    const target=document.getElementById(id);
    if(target){for(let e=target.parentElement;e;e=e.parentElement) if(e.tagName==="DETAILS") e.open=true;target.scrollIntoView();}
  };
  scrollToAnchor();
  await diagrams(article).catch(()=>{});
  scrollToAnchor();
}
main().catch(()=>{
  $("notice").replaceChildren(document.createTextNode("暂时无法打开这一页。"),link("回到目录","README.md"));
});
