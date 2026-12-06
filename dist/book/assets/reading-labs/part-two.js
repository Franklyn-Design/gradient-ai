function element(tag, text, className) {
  const item = document.createElement(tag);
  if (text !== undefined) item.textContent = text;
  if (className) item.className = className;
  return item;
}

function action(label, onClick) {
  const button = element("button", label);
  button.type = "button";
  button.addEventListener("click", onClick);
  return button;
}

function choices(parent) {
  const group = element("div", undefined, "lab-options");
  parent.append(group);
  return group;
}

function control(parent, name, min, max, step, initial, change) {
  const label = element("label", undefined, "lab-slider");
  const value = element("strong", String(initial));
  const input = element("input");
  input.type = "range";
  Object.assign(input, { min, max, step, value: initial });
  input.setAttribute("aria-label", name);
  input.addEventListener("input", () => {
    value.textContent = input.value;
    change();
  });
  label.append(element("span", name), value, input);
  parent.append(label);
  return input;
}

function status(parent) {
  const line = element("p");
  line.setAttribute("role", "status");
  parent.append(line);
  return line;
}

function svgNode(name, attributes, label) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  if (label !== undefined) node.textContent = label;
  return node;
}

function graphic(parent, width, height, label) {
  const svg = svgNode("svg", { viewBox: `0 0 ${width} ${height}`, role: "img", "aria-label": label });
  svg.style.width = "100%";
  svg.style.maxWidth = width + "px";
  svg.style.height = "auto";
  svg.style.display = "block";
  parent.append(svg);
  return svg;
}

function number(value) {
  return String(Number(value.toFixed(4)));
}

export function mountPartTwo(article, chapter, english) {
  const mount = [reviews, gradient, layers, attention][chapter - 5];
  const anchor = article.querySelector("#part-two-lab");
  if (!mount || !anchor || article.querySelector(".part-two-lab")) return;
  const card = element("section", undefined, "chapter-lab part-two-lab");
  const t = (zh, en) => english ? en : zh;
  mount(card, t);
  card.setAttribute("aria-label", card.querySelector("h3").textContent);
  const insertionPoint = anchor.closest("p") || anchor;
  insertionPoint.after(card);
}

function reviews(card, t) {
  const words = t(["好吃", "难吃", "慢", "香", "还行", "鬼"], ["tasty", "awful", "slow", "fragrant", "okay", "as if"]);
  const practice = [
    ["好吃，下次再点", "Tasty. I'd order it again.", true],
    ["难吃，一口没动", "Awful. Left it untouched.", false],
    ["送得慢，还难吃", "Slow service and awful food.", false],
    ["打开盖子真香", "Opened the lid. So fragrant!", true],
    ["还行，会再点", "Okay. Would go back.", true],
    ["好吃个鬼，咸得发苦", "Tasty? As if. Nothing but salt.", false],
    ["等得慢，但真香", "Slow, but wonderfully fragrant.", true],
    ["太慢了，午休都过了", "Too slow. My lunch break was over.", false],
    ["又香又好吃", "Fragrant and tasty.", true],
    ["味道还行，就是太慢，不会再点", "The food was okay, but too slow. Never again.", false],
    ["汤洒了一袋子", "Soup all over the bag.", false],
    ["不好吃，下次换家店", "Not tasty. I'll try somewhere else.", false]
  ];
  const exam = [
    ["挺好吃，就是送得慢了点。", "Tasty, even if the service was a little slow.", true],
    ["又慢又难吃，再见。", "Slow and awful. Goodbye.", false],
    ["天冷，汤到家还香。", "Cold day, and the soup was still fragrant when I got home.", true],
    ["不难吃，我会再点。", "Not awful. I'd order it again.", true],
    ["好吃个鬼，都凉了。", "Tasty? As if. It was cold.", false],
    ["比预期来得快，好吃！", "Here sooner than expected, and tasty!", true]
  ];
  card.append(element("h3", t("外卖评论打分器", "Score the restaurant reviews")),
    element("p", t("调六个词的分数。每个词出现就记一次，大于 0 判好评，其余判差评。先用 12 条练习评论调分，再锁定设置做考试。", "Adjust six word scores. Count each word once if it appears. A total above zero means positive; zero or below means negative. Tune on 12 practice reviews, then lock the scores for the exam.")));
  let testing = false;
  let seenExam = false;
  const controls = words.map(word => control(card, word, -5, 5, 1, 0, render));
  const bar = choices(card);
  const presets = [
    [t("甲组分数", "Team A scores"), [2, -2, -1, 2, 1, -3]],
    [t("乙组分数", "Team B scores"), [2, -2, -3, 4, 1, -3]]
  ].map(([title, values]) => {
    const button = action(title, () => {
      controls.forEach((input, index) => {
        input.value = values[index];
        input.previousElementSibling.textContent = input.value;
      });
      render();
    });
    bar.append(button);
    return button;
  });
  let practiceCorrect;
  const toggle = action("", () => {
    testing = !testing;
    seenExam = true;
    for (const input of [...controls, ...presets]) input.disabled = testing;
    render();
  });
  bar.append(toggle);
  const summary = status(card);
  const rows = element("ol");
  card.append(rows);
  function render() {
    const data = testing ? exam : practice;
    let correct = 0;
    rows.replaceChildren();
    for (const [zh, en, target] of data) {
      const text = t(zh, en);
      const englishWords = " " + en.toLowerCase().match(/[a-z]+/g).join(" ") + " ";
      const indices = words.map((word, i) => t(zh.includes(word), englishWords.includes(" " + word + " ")) ? i : -1)
        .filter(i => i >= 0);
      const total = indices.reduce((sum, i) => sum + Number(controls[i].value), 0);
      const predicted = total > 0;
      if (predicted === target) correct++;
      const sentiment = positive => positive ? t("好评", "positive") : t("差评", "negative");
      const row = element("li");
      const terms = indices.map(i => words[i] + " (" + controls[i].value + ")").join(" + ") || t("无命中", "no matches");
      row.append(element("strong", text), element("br"),
        document.createTextNode(t(`标签：${sentiment(target)}。算分：${terms} = ${total}。判为${sentiment(predicted)}，${predicted === target ? "正确" : "错误"}。`,
          `Label: ${sentiment(target)}. Score: ${terms} = ${total}. Prediction: ${sentiment(predicted)} (${predicted === target ? "correct" : "incorrect"}).`)));
      rows.append(row);
    }
    toggle.textContent = testing ? t("回到练习", "Back to practice") : t("开始考试", "Take the exam");
    const label = testing ? t("考试", "Exam") : t("练习", "Practice");
    summary.textContent = t(`${label}答对 ${correct} / ${data.length} 条。`, `${label}: ${correct} of ${data.length} correct.`);
    if (testing) {
      summary.textContent += t(` 同组分数练习答对 ${practiceCorrect} / 12 条。六个分数已锁定。`,
        ` The same scores got ${practiceCorrect} of 12 practice reviews right. All six scores are locked.`);
    } else {
      practiceCorrect = correct;
    }
    if (seenExam && !testing) summary.textContent += t(" 已看过这组考试题。再次考试仍是同六条，成绩只供对照。", " You have seen these exam reviews. A retake uses the same six for comparison.");
  }
  render();
}

function gradient(card, t) {
  const loss = (x, y) => 5 + (x - 5) ** 2 + (y - 4) ** 2;
  card.append(element("h3", t("试一小步，再沿坡走", "Probe the slope, then take a step")),
    element("p", t("每次试探都从 (3, 5) 出发，起点损失为 10。挑一个位置，比较损失。", "Every probe starts at (3, 5), where the loss is 10. Choose a position to compare its loss.")));
  const probes = choices(card);
  const probeResult = status(card);
  const offsets = [[3.1, 5], [2.9, 5], [3, 5.1], [3, 4.9], [3.4, 4.8]];
  for (const [x, y] of offsets) {
    const coordinate = `(${x}, ${y})`;
    const title = x === 3.4 ? t("两项同步更新（学习率 0.1）", "Update both (rate 0.1)") : coordinate;
    const pick = action(title, () => {
      for (const other of probes.children) other.setAttribute("aria-pressed", String(other === pick));
      probeResult.textContent = t(`位置 ${coordinate}，损失 ${number(loss(x,y))}。与起点相比，变化为 ${number(loss(x,y) - 10)}。`,
        `Position ${coordinate}. Loss ${number(loss(x,y))}. Change from the starting loss: ${number(loss(x,y) - 10)}.`);
    });
    pick.setAttribute("aria-pressed", "false");
    probes.append(pick);
  }
  card.append(element("h4", t("在同一张地形图上连续走", "Take successive steps on the same map")),
    element("p", t("颜色越深损失越高。圆环中心是谷底 (5, 4)。点五次“走一步”，再回到同一起点，换个学习率比较。", "Darker shades mean higher loss. The centre of the rings is the minimum at (5, 4). Take five steps, then reset the position and compare a different learning rate.")));
  const rate = control(card, t("学习率", "Learning rate"), 0.01, 1.1, 0.01, 0.25, () => {});
  let trail = [[3, 5]];
  const group = choices(card);
  group.append(action(t("走一步", "Take one step"), () => {
    const [x, y] = trail.at(-1);
    const step = Number(rate.value);
    trail.push([x - step * 2 * (x - 5), y - step * 2 * (y - 4)]);
    draw();
  }), action(t("回到起点", "Reset position"), () => {
    trail = [[3, 5]];
    draw();
  }));
  const result = status(card);
  const svg = graphic(card, 320, 285, t("损失地形、经过的位置及当前位置", "Loss contours, path and current position"));
  function draw() {
    const [x, y] = trail.at(-1);
    const count = trail.length - 1;
    result.textContent = t(`第 ${count} 步。位置 (${number(x)}, ${number(y)})，损失 ${number(loss(x,y))}。`,
      `Step ${count}. Position (${number(x)}, ${number(y)}). Loss ${number(loss(x,y))}.`);
    const distance = Math.max(Math.abs(x - 5), Math.abs(y - 4));
    const extent = 4 * 2 ** Math.max(0, Math.ceil(Math.log2(distance / 4)));
    const scale = 100 / extent;
    const point = ([a,b]) => [160 + (a-5)*scale, 115 - (b-4)*scale];
    const plot = svgNode("svg", { x: 20, y: 8, width: 280, height: 214, viewBox: "20 8 280 214", overflow: "hidden" });
    plot.append(svgNode("rect", {x:20,y:8,width:280,height:214,fill:"#63527c"}));
    const colors = ["#7f6d96","#9a8cab","#b3a7c0","#cfc6d8","#e5dfea","#f4eff6"];
    colors.forEach((fill,i) => plot.append(svgNode("circle", {cx:160,cy:115,r:(6-i)*scale,fill})));
    plot.append(svgNode("path", {d:"M20 115H300 M160 8V222",stroke:"#5d5568","stroke-width":1}));
    const path = trail.map(p => point(p).join(",")).join(" ");
    plot.append(svgNode("polyline",{points:path,fill:"none",stroke:"#27213b","stroke-width":2}));
    for (const entry of trail.slice(-25,-1)) {
      const [cx,cy] = point(entry);
      plot.append(svgNode("circle",{cx,cy,r:2.5,fill:"#27213b"}));
    }
    const [cx,cy] = point([x,y]);
    plot.append(svgNode("circle",{cx,cy,r:5,fill:"#ad3a11",stroke:"white","stroke-width":1.5}));
    svg.replaceChildren(plot,
      svgNode("text",{x:160,y:244,"text-anchor":"middle","font-size":13},t("横轴：旋钮 1 →　纵轴：旋钮 2 ↑","Horizontal: knob 1 →    Vertical: knob 2 ↑")),
      svgNode("text",{x:160,y:267,"text-anchor":"middle","font-size":12},t(`圆心 (5, 4) · 相邻圆环的距离：1`, "Centre (5, 4) · Spacing between rings: 1 unit")));
    // Stop once further growth would make the chart and its readout uninformative.
    group.firstElementChild.disabled = extent > 1000000;
    if (group.firstElementChild.disabled) result.textContent += t(" 轨迹已远离谷底，请回到起点比较。", " The path has diverged. Reset the position to compare another rate.");
  }
  draw();
}

function layers(card, t) {
  const words = t(["好吃","难吃","不"],["good","bad","not"]);
  const comments = t(["好吃","难吃","不难吃","不好吃"],["good","bad","not bad","not good"]);
  const examples = [[1,0,0,true],[0,1,0,false],[0,1,1,true],[1,0,1,false]];
  let layered = false;
  card.append(element("h3",t("三词四句过关挑战","Three words, four reviews")),
    element("p",t("调三个词的分数，试着让四句都判对。总分大于 0 为好评，其他为差评。", "Adjust the three word scores and try to classify all four reviews. A total above zero predicts positive; otherwise it predicts negative.")));
  const simple = element("div");
  card.append(simple);
  const controls = words.map((word,i) => control(simple,word,-6,6,1,[3,-3,0][i],render));
  const toggle = action(t("加一层：使用预设参数","Add a layer with preset parameters"), () => {
    layered = !layered;
    render();
  });
  choices(card).append(toggle);
  const extra = element("div");
  extra.append(element("p",t("预设保留好吃 +3、难吃 −3 两路。1 号检测“不”和“难吃”，2 号检测“不”和“好吃”。每个单元从命中项数减去门槛，负数归零。", "The preset keeps the good (+3) and bad (−3) inputs. Unit 1 checks for not and bad, unit 2 for not and good. Each subtracts the threshold from its count of matching words and sends zero if the result is negative.")));
  const threshold = control(extra,t("组合单元的门槛","Threshold for both units"),1,2,0.1,1.5,render);
  card.append(extra);
  const summary = status(card);
  const rows = element("ol");
  card.append(rows);
  function render() {
    toggle.setAttribute("aria-pressed",String(layered));
    extra.hidden = !layered;
    simple.hidden = layered;
    rows.replaceChildren();
    let correct = 0;
    examples.forEach(([g,b,n,target],i) => {
      const unit1 = Math.max(0,n+b-Number(threshold.value));
      const unit2 = Math.max(0,n+g-Number(threshold.value));
      const score = layered ? 3*g-3*b+12*unit1-12*unit2
        : g*Number(controls[0].value)+b*Number(controls[1].value)+n*Number(controls[2].value);
      const positive = score > 0;
      if (positive === target) correct++;
      const label = v => v ? t("好评","positive") : t("差评","negative");
      const row = element("li");
      row.append(element("strong",comments[i]),element("br"));
      if (layered) row.append(document.createTextNode(t(`1 号：${number(unit1)}，2 号：${number(unit2)}。`,`Unit 1: ${number(unit1)}. Unit 2: ${number(unit2)}. `)));
      row.append(document.createTextNode(t(`总分 ${number(score)}，判为${label(positive)}；标签为${label(target)}。`,
        `Score ${number(score)}. Prediction: ${label(positive)}. Label: ${label(target)}.`)));
      rows.append(row);
    });
    summary.textContent = t(`答对 ${correct} / 4 句。`,`${correct} of 4 correct.`);
  }
  render();
}

function attention(card, t) {
  const examples = t([
    { name: "钥匙与妈妈", words: ["小明","把","钥匙","交给了","妈妈","，","因为","她","明天","要","早起","。"], start: 7, nameAt: 0, keysAt: 2, momAt: 4 },
    { name: "果园", words: ["果农","把","苹果","装进","纸箱","。"], start: 2, clue: 0 },
    { name: "发布会", words: ["发布会","上","展示了","苹果","手机","。"], start: 3, clue: 0 }
  ], [
    { name: "The keys", words: ["Ming","gave","the","keys","to","his","mother","because","she","had","to","get","up","early","."], start: 8, nameAt: 0, keysAt: 3, momAt: 6 },
    { name: "A deposit", words: ["After","depositing","her","pay",",","she","left","the","bank","."], start: 8, clue: 1 },
    { name: "A canoe", words: ["She","tied","the","canoe","to","the","river","bank","."], start: 7, clue: 6 }
  ]);
  card.append(element("h3",t("教学示意图：点一个词，看它能取用哪里的线索","Teaching diagram: select a word to trace its clues")),
    element("p",t("连线的粗细表示本例分给各处的份额。所有数字由作者设定，未从真实模型测得。每个位置可以看自己和前文，不能看后文。", "Line thickness shows the share assigned to each source. The authors chose these values for the example. These shares were not measured in a model. A position can use itself and earlier words. Later words are hidden.")));
  let transfer = false;
  let selected = 0;
  let position = examples[0].start;
  const menu = choices(card);
  const sentence = element("p");
  card.append(sentence);
  const tokens = choices(card);
  const transferGroup = element("p");
  const transferButton = action(t("从妈妈移 20 个百分点给钥匙","Shift 20 percentage points from mother to keys"), () => {
    transfer = !transfer;
    draw();
  });
  transferGroup.append(transferButton);
  card.append(transferGroup);
  const line = status(card);
  const svg = graphic(card,340,170,t("从所选位置连向信息来源。相应份额列于图前。","Connections from the selected position to its sources. Shares are listed above."));
  const other = t("其他可见位置","Other visible positions");
  const menus = examples.map((example,i) => {
    const button = action(example.name, () => {
      selected = i;
      position = example.start;
      showSentence();
    });
    menu.append(button);
    return button;
  });
  function showSentence() {
    const example = examples[selected];
    menus.forEach((button,i) => button.setAttribute("aria-pressed",String(i === selected)));
    sentence.textContent = t(example.words.join(""),example.words.join(" ").replace(/ ([.,])/g,"$1"));
    tokens.replaceChildren();
    example.words.forEach((word,i) => {
      const button = action(word,() => {
        position = i;
        draw();
      });
      button.setAttribute("aria-label",t(`第 ${i+1} 个位置：${word}`,`Position ${i+1}: ${word}`));
      tokens.append(button);
    });
    draw();
  }
  function allocations(example) {
    const w = example.words;
    if (selected === 0 && position === example.start) {
      return [[w[example.momAt],transfer ? 40 : 60],[w[example.keysAt],transfer ? 30 : 10],[w[example.nameAt],10],[other,20]];
    }
    if (selected === 0 && position === example.keysAt) {
      return [[w[example.nameAt],30],[w[example.keysAt],50],[other,20],
        [w[example.momAt] + t("（后文）"," (later)"),0]];
    }
    if (selected > 0 && position === example.start) {
      return [[w[example.clue],65],[w[position],15],[other,20]];
    }
    if (position === 0) return [[w[0],100]];
    return [[w[position-1],60],[w[position],40]];
  }
  function draw() {
    const example = examples[selected];
    [...tokens.children].forEach((button,i) => button.setAttribute("aria-pressed",String(i === position)));
    const she = selected === 0 && position === example.start;
    transferGroup.hidden = !she;
    transferButton.setAttribute("aria-pressed", String(transfer));
    const shares = allocations(example);
    const word = example.words[position];
    line.textContent = t(`位置 ${position+1}「${word}」取用的份额：`,`Position ${position+1}, “${word}”. Shares: `)
      + shares.map(([name,percent]) => `${name} ${percent}%`).join(t("，",", "));
    if (she || (selected === 0 && position === example.keysAt)) {
      const values = new Map([[example.words[example.momAt],10],[example.words[example.keysAt],4],[example.words[example.nameAt],1]]);
      const mix = shares.reduce((sum,[label,percent]) => sum + (values.get(label) || 0)*percent/100, 0);
      line.textContent += t(`。小明传 1，钥匙传 4，妈妈传 10，其余传 0；按份额合计为 ${number(mix)}。`,
        `. Using 1 for Ming, 4 for keys, 10 for mother and 0 for all others gives a weighted result of ${number(mix)}.`);
    }
    svg.replaceChildren(svgNode("text",{x:8,y:89,"font-size":15,fill:"#282135"},word));
    shares.forEach(([name,percent],i) => {
      const y = 18 + i*42;
      if (percent > 0) svg.append(svgNode("path",{
        d:`M72 84 C105 84, 113 ${y}, 154 ${y}`,fill:"none",stroke:"#684099",
        "stroke-width":1+percent/8,"stroke-linecap":"round"
      }));
      svg.append(svgNode("text",{x:164,y:y+5,"font-size":13,fill:"#282135"},`${name} ${percent}%`));
    });
  }
  showSentence();
}
