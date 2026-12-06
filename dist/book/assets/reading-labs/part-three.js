// This teaching transcript illustrates role metadata without invoking a model.
export function mountChatFormat(article, english) {
  const anchor = article.querySelector("#try-chat-format");
  if (!anchor || article.querySelector("#chat-format-demo")) return;
  const panel = document.createElement("section");
  panel.id = "chat-format-demo";
  panel.className = "chapter-lab";
  const element = (tag, zh, en) => {
    const item = document.createElement(tag);
    item.textContent = english ? en : zh;
    return item;
  };
  const title = element("h3", "同一句要求，放在哪一栏？", "Who supplied this instruction?");
  const intro = element("p", "切换输入位置，看看角色标记怎样变化。不同产品使用的标记各不相同。", "Switch where the instruction was entered and compare the role markers. Products use different formats.");
  const options = document.createElement("div");
  options.className = "lab-options";
  const user = element("button", "普通聊天框", "Chat box");
  const system = element("button", "应用的系统栏", "App’s system field");
  options.append(user, system);
  const result = document.createElement("div");
  result.setAttribute("aria-live", "polite");
  const transcript = document.createElement("pre");
  transcript.style.whiteSpace = "pre-wrap";
  const note = element("p", "", "");
  result.append(transcript, note);
  const instruction = english ? "Answer in three sentences." : "请用三句话回答。";
  const question = english ? "Why do we sometimes see a rainbow after rain?" : "雨后为什么有时会看到彩虹？";
  function render(useSystem) {
    user.setAttribute("aria-pressed", String(!useSystem));
    system.setAttribute("aria-pressed", String(useSystem));
    const userRole = english ? "[user]" : "[用户]";
    const systemRole = english ? "[system]" : "[系统]";
    transcript.textContent = useSystem
      ? systemRole + " " + instruction + "\n" + userRole + " " + question
      : userRole + " " + instruction + "\n" + question;
    note.textContent = useSystem
      ? (english ? "The app supplies the instruction in a separate message." : "应用把这条要求放在独立的系统消息里。")
      : (english ? "Both lines belong to the user’s message. Typing a role name in that box leaves the sender unchanged." : "两行都属于用户发出的同一条消息。在聊天框里打出角色名，发送者依然是用户。");
  }
  user.type = system.type = "button";
  user.addEventListener("click", () => render(false));
  system.addEventListener("click", () => render(true));
  panel.append(title, intro, options, result);
  render(false);
  (anchor.closest("p") || anchor).after(panel);
}
