import { denoisingData } from "./denoising-frames.js";

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(text, handler) {
  const control = element("button", text);
  control.type = "button";
  control.addEventListener("click", handler);
  return control;
}

export function mountDenoising(article, english) {
  const marker = article.querySelector("#try-denoising");
  if (!marker || article.querySelector(".denoising-lab")) return;
  const t = (zh, en) => english ? en : zh;
  const { size, runs } = denoisingData;
  let run = runs[0];
  let step = 0;
  const lastStep = run.frames.length - 1;

  const card = element("section", undefined, "chapter-lab denoising-lab");
  const heading = element("h3", t("从噪点到圆环或方环", "From noise to a round or square ring"));
  heading.id = "denoising-lab-heading";
  card.setAttribute("aria-labelledby", heading.id);
  card.append(heading, element("p", t(
    "先固定种子，拖动滑块或逐步前进。再停在同一步，换一个种子比较画面。回到原来的种子，就能重看同一帧。",
    "Keep one seed and advance a step at a time or use the slider. Pause at any step and switch seeds to compare images. Return to the original seed to see the same frame again."
  )));

  const seeds = element("div", undefined, "lab-options");
  seeds.setAttribute("role", "group");
  seeds.setAttribute("aria-label", t("选择固定种子", "Choose a fixed seed"));
  const seedButtons = runs.map(candidate => {
    const control = button(t(`种子 ${candidate.seed}`, `Seed ${candidate.seed}`), () => {
      run = candidate;
      render();
    });
    seeds.append(control);
    return control;
  });
  card.append(seeds);

  const canvas = element("canvas");
  canvas.width = size;
  canvas.height = size;
  canvas.setAttribute("role", "img");
  canvas.style.display = "block";
  canvas.style.width = "min(100%, 16rem)";
  canvas.style.height = "auto";
  canvas.style.margin = "1rem 0";
  canvas.style.imageRendering = "pixelated";
  const context = canvas.getContext("2d");
  card.append(canvas);

  const label = element("label", undefined, "lab-slider");
  const value = element("strong");
  const slider = element("input");
  slider.type = "range";
  slider.min = "0";
  slider.max = String(lastStep);
  slider.step = "1";
  slider.setAttribute("aria-label", t("已完成的去噪步数", "Denoising steps completed"));
  slider.addEventListener("input", () => {
    step = Number(slider.value);
    render();
  });
  label.append(element("span", t("已完成的去噪步数", "Denoising steps completed")), value, slider);
  card.append(label);

  const controls = element("div", undefined, "lab-options");
  const previous = button(t("上一步", "Previous step"), () => { step--; render(); });
  const next = button(t("下一步", "Next step"), () => { step++; render(); });
  const restart = button(t("回到第 0 步", "Return to step 0"), () => { step = 0; render(); });
  controls.append(previous, next, restart);
  card.append(controls);

  const status = element("p");
  status.setAttribute("role", "status");
  card.append(status);
  const method = element("details");
  method.append(element("summary", t("这些帧怎样生成？", "How were the frames generated?")), element("p", t(
    "这是一个 16 × 16 的教学模型。它只认识编者用几何规则画出的 54 种圆环和方环。同一个种子决定起始噪点以及后续的随机抽样。每一步都用当前的像素重新计算各种环的可能性，抽一个候选，用它和当前像素抽出下一帧。最后一步才确定成图。滑块显示预先算出的每一步真实像素状态；中间帧仍带着当步的噪声。",
    "This 16 × 16 teaching model has 54 possible clean images: round and square rings drawn with geometric rules. A seed determines the initial noise and later random draws. At each step the model uses the current pixels to recalculate the chances of the possible rings, draws a candidate and samples the next frame using that candidate and the current pixels. The last step determines the final image. The slider shows the actual pixel state sampled at each step, including the noise still present in intermediate frames. All frames were computed in advance."
  )), element("p", t(
    "圆环概率按当前图中未经显示取整的像素计算，页面显示到小数点后一位。这些数字只适用于这套图案。模型直接用已知的分布计算，没有训练神经网络，也没有读取文字提示。实际图像模型怎样训练、是否会复现训练图，需要另外检验。",
    "The probability of a round ring uses the underlying pixel values before display rounding and is shown to one decimal place. It applies only to this set of patterns. The model computes a known distribution directly. It uses no trained neural network or text prompt. Training and image memorization in a production model would need separate tests."
  )));
  card.append(method);

  function render() {
    const frame = run.frames[step];
    const pixels = atob(frame.pixels);
    if (context) {
      const image = context.createImageData(size, size);
      for (let i = 0; i < pixels.length; i++) {
        const intensity = pixels.charCodeAt(i);
        image.data.set([intensity, intensity, intensity, 255], i * 4);
      }
      context.putImageData(image, 0, 0);
    }
    seedButtons.forEach((control, i) => control.setAttribute("aria-pressed", String(runs[i] === run)));
    value.textContent = `${step} / ${lastStep}`;
    slider.value = String(step);
    previous.disabled = restart.disabled = step === 0;
    next.disabled = step === lastStep;
    const location = t(`种子 ${run.seed}，第 ${step} 步。`, `Seed ${run.seed}, step ${step}. `);
    let description;
    if (step === 0) {
      description = t("起始的灰度噪点。", "Initial grayscale noise. ");
    } else if (step === lastStep) {
      description = run.shape === "circle" ? t("最终图案为圆环。", "The final image is a round ring. ")
                                           : t("最终图案为方环。", "The final image is a square ring. ");
    } else {
      description = t("本次去噪得到的灰度图。", "Grayscale image from this reverse step. ");
    }
    const probability = t(`此帧对应的圆环概率：${frame.circlePercent.toFixed(1)}%。`,
      `Probability of a round ring from this frame: ${frame.circlePercent.toFixed(1)}%.`);
    canvas.setAttribute("aria-label", location + description + probability);
    status.textContent = location + description + probability;
  }

  const insertionPoint = marker.closest("p") || marker;
  insertionPoint.after(card);
  render();
}
