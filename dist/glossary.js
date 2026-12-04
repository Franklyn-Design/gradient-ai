import terms from "./assets/pronunciation/terms.js";
import {formatChinesePronunciation} from "./assets/pronunciation/pinyin.js";

let currentClip;
let requestNumber = 0;
const fallback = new Audio();
fallback.preload = "none";
fallback.volume = 0.70;

async function pronounce(slug) {
  const request = ++requestNumber;
  if (currentClip) currentClip.stop();
  currentClip = null;
  const url = new URL("./assets/pronunciation/" + slug + ".mp3", import.meta.url);
  const mixer = getReadingMixer();
  if (!mixer) {
    fallback.src = url.href;
    await fallback.play();
    return;
  }
  await mixer.context.resume();
  const response = await fetch(url);
  if (!response.ok) throw Error("Audio unavailable");
  const buffer = await mixer.context.decodeAudioData(await response.arrayBuffer());
  if (request !== requestNumber) return;
  const source = mixer.context.createBufferSource();
  source.buffer = buffer;
  source.connect(mixer.speech);
  source.onended = () => {
    source.disconnect();
    if (currentClip === source) currentClip = null;
  };
  currentClip = source;
  source.start();
}

export function mountGlossary(article) {
  article.classList.add("glossary");
  const english = document.documentElement.lang === "en";
  if (!english) {
    const index = article.querySelector('a[href="#letter-a"]')?.closest("p");
    const guide = document.createElement("p");
    guide.textContent = "近似读法里的空格分隔拼音音节，声调按普通话标注。听英语发音，请点词条旁的小喇叭。";
    index?.before(guide);
  }
  const status = document.createElement("span");
  status.className = "pronunciation-status";
  status.setAttribute("role", "status");

  for (const marker of article.querySelectorAll('a[id^="term-"]')) {
    const slug = marker.id.slice(5);
    const heading = (marker.closest("p") || marker).nextElementSibling;
    if (heading?.tagName !== "H3") continue;
    const table = heading.nextElementSibling?.querySelector("table");
    if (table?.tBodies.length) {
      const fields = document.createElement("dl");
      fields.className = "term-fields";
      for (const row of table.tBodies[0].rows) {
        const pair = document.createElement("div");
        const label = document.createElement("dt");
        const value = document.createElement("dd");
        const field = row.cells[0].textContent.trim();
        if (!english && /^(?:\p{Script=Han}{2}){1,2}$/u.test(field)) {
          for (const pair of field.match(/\p{Script=Han}{2}/gu)) {
            const line = document.createElement("span");
            line.className = "term-label-pair";
            line.textContent = pair;
            label.append(line);
          }
        } else {
          label.append(...row.cells[0].childNodes);
        }
        value.append(...row.cells[1].childNodes);
        if (!english && field === "读音") {
          const nodes = document.createTreeWalker(value, NodeFilter.SHOW_TEXT);
          while (nodes.nextNode()) {
            nodes.currentNode.textContent = formatChinesePronunciation(nodes.currentNode.textContent);
          }
        }
        pair.append(label, value);
        fields.append(pair);
      }
      table.closest(".table-wrap").replaceWith(fields);
    }
    if (!Object.hasOwn(terms, slug)) continue;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "term-sound";
    button.dataset.term = slug;
    button.title = english ? "Hear " + terms[slug] : "听 " + terms[slug] + " 的英文发音";
    button.setAttribute("aria-label", button.title);
    button.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4zM15 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/></svg>';
    heading.append(button);
  }
  article.addEventListener("click", async event => {
    const button = event.target.closest("button.term-sound");
    if (!button) return;
    status.textContent = "";
    button.after(status);
    try {
      await pronounce(button.dataset.term);
    } catch (error) {
      if (error.name !== "AbortError") status.textContent = english ? "Could not play. Try again." : "暂时无法播放，请重试。";
    }
  });
}
