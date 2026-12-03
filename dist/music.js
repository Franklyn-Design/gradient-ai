"use strict";

// Use one mixer so a pronunciation can sound over the music on mobile browsers.
let readingMixer;
function getReadingMixer() {
  if (readingMixer !== undefined) return readingMixer;
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return (readingMixer = null);
  const audio = document.getElementById("music-audio");
  try {
    const context = new Context();
    const background = context.createGain();
    const speech = context.createGain();
    background.gain.value = 0.30;
    speech.gain.value = 0.70;
    background.connect(context.destination);
    speech.connect(context.destination);
    context.createMediaElementSource(audio).connect(background);
    audio.volume = 1; // The gain node now controls the music level.
    return (readingMixer = {context, speech});
  } catch {
    return (readingMixer = null); // Native media playback remains available.
  }
}

function setupReadingMusic() {
  const audio = document.getElementById("music-audio");
  const tracks = Array.from(document.querySelectorAll("#music-credits [data-file]"));
  const key = "gradient.readingMusic";
  let saved = null;
  try {
    saved = JSON.parse(sessionStorage.getItem(key));
  } catch { /* Playback also works when browser storage is unavailable. */ }

  let index = Number.isInteger(saved?.index) && tracks[saved.index] ? saved.index : 0;
  let offset = Number.isFinite(saved?.offset) && saved.offset >= 0 ? saved.offset : 0;
  audio.volume = 0.30;

  function showTrack() {
    document.getElementById("music-track").textContent = tracks[index].textContent;
  }
  function syncButton() {
    const en = document.documentElement.lang === "en";
    const button = document.getElementById("music-toggle");
    button.textContent = audio.paused ? (en ? "Play" : "播放") : (en ? "Pause" : "暂停");
    button.setAttribute("aria-label", button.textContent + (en ? " reading music" : "轻音乐"));
  }
  async function play() {
    document.getElementById("music-message").hidden = true;
    if (audio.getAttribute("src") !== tracks[index].dataset.file || audio.error) {
      audio.src = tracks[index].dataset.file;
      if (offset > 0) audio.currentTime = offset;
    }
    try {
      const mixer = getReadingMixer();
      await Promise.all([audio.play(), mixer?.context.resume()]);
    } catch (error) {
      if (error.name !== "NotAllowedError" && error.name !== "AbortError") {
        const message = document.getElementById("music-message");
        message.textContent = document.documentElement.lang === "en" ? "This track could not be played. Select Play to try again." : "这首音乐暂时无法播放，点播放可重试。";
        message.hidden = false;
      }
      syncButton();
    }
  }

  document.addEventListener("click", event => {
    if (!event.target.closest("#music-toggle")) return;
    if (audio.paused) play();
    else audio.pause();
  });
  audio.addEventListener("play", syncButton);
  audio.addEventListener("pause", syncButton);
  audio.addEventListener("ended", () => {
    index = (index + 1) % tracks.length;
    offset = 0;
    showTrack();
    play();
  });

  window.addEventListener("pagehide", () => {
    const state = { index, offset: audio.hasAttribute("src") ? audio.currentTime : offset,
      playing: !audio.paused && !audio.ended };
    try { sessionStorage.setItem(key, JSON.stringify(state)); } catch { /* Optional state. */ }
  });
  showTrack();
  const previous = document.referrer && new URL(document.referrer);
  if (saved?.playing && previous?.origin === location.origin && previous.searchParams.has("read")) play();
  return () => {
    showTrack();
    syncButton();
    document.getElementById("reading-music").hidden = false;
  };
}
