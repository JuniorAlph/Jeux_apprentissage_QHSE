(function () {
  "use strict";

  const imagePath = "../image/WhatsApp Image 2026-12-10 at 12.52.38.jpeg";
  let speechTimer = null;
  let activeText = "";
  let activeTarget = null;
  let activeToken = 0;
  let speechPaused = false;
  let speechElapsed = 0;
  let speechStartedAt = 0;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[character]));
  }

  function renderVisual(title, text, type) {
    return `<div class="wolf-guide wolf-reader wolf-${escapeHtml(type || "guide")}">
      <img class="wolf-avatar" src="${imagePath}" alt="Illustration pédagogique QHSE">
      <div class="wolf-speech"><strong>${escapeHtml(title)}</strong><p>${escapeHtml(text)}</p></div>
      <div class="wolf-mouth-caption" aria-live="polite"></div>
    </div>`;
  }

  function setGuide(host, message, expression) {
    if (!host) return;
    host.innerHTML = renderVisual("Mascotte SIMUQHSE", message || "Observe la situation avant d'agir.", expression || "guide");
  }

  function stop() {
    activeToken++;
    if (speechTimer) window.clearInterval(speechTimer);
    speechTimer = null;
    speechPaused = false;
    speechElapsed = 0;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    document.querySelectorAll(".wolf-speaking, .wolf-paused").forEach(node => node.classList.remove("wolf-speaking", "wolf-paused"));
  }

  function speak(text, target) {
    stop();
    activeText = String(text || "");
    activeTarget = target;
    if (!activeTarget || !activeText) return;
    const token = activeToken;
    speechPaused = false;
    speechElapsed = 0;
    speechStartedAt = performance.now();
    activeTarget.textContent = "";
    activeTarget.classList.add("narration-active");
    document.querySelectorAll(".wolf-reader").forEach(node => node.classList.add("wolf-speaking"));
    const duration = Math.max(1800, activeText.length * 42);
    speechTimer = window.setInterval(() => {
      if (token !== activeToken || speechPaused) return;
      speechElapsed += performance.now() - speechStartedAt;
      speechStartedAt = performance.now();
      const progress = Math.min(1, speechElapsed / duration);
      activeTarget.textContent = activeText.slice(0, Math.floor(activeText.length * progress));
      if (progress >= 1) finish(token);
    }, 35);
    if ("speechSynthesis" in window && "SpeechSynthesisUtterance" in window) {
      const utterance = new SpeechSynthesisUtterance(activeText);
      utterance.lang = "fr-FR";
      utterance.rate = 0.92;
      utterance.pitch = 1.05;
      utterance.onboundary = event => {
        if (token === activeToken && typeof event.charIndex === "number") activeTarget.textContent = activeText.slice(0, event.charIndex);
      };
      utterance.onend = () => finish(token);
      window.speechSynthesis.speak(utterance);
    }
  }

  function finish(token) {
    if (token !== activeToken) return;
    if (speechTimer) window.clearInterval(speechTimer);
    speechTimer = null;
    if (activeTarget) {
      activeTarget.textContent = activeText;
      activeTarget.classList.remove("narration-active");
    }
  }

  function pause() {
    if (speechPaused || !activeText) return;
    speechElapsed += performance.now() - speechStartedAt;
    speechPaused = true;
    if ("speechSynthesis" in window) window.speechSynthesis.pause();
    document.querySelectorAll(".wolf-speaking").forEach(node => node.classList.add("wolf-paused"));
  }
  function resume() {
    if (!speechPaused) return;
    speechPaused = false;
    speechStartedAt = performance.now();
    if ("speechSynthesis" in window) window.speechSynthesis.resume();
    document.querySelectorAll(".wolf-paused").forEach(node => node.classList.remove("wolf-paused"));
  }
  function replay() { if (activeText && activeTarget) speak(activeText, activeTarget); }
  function controls() {
    return `<div class="wolf-audio-controls" role="group" aria-label="Commandes audio"><button class="security-action" onclick="WolfGuide.pause()">Ⅱ Pause</button><button class="security-action" onclick="WolfGuide.resume()">▶ Reprendre</button><button class="security-filter" onclick="WolfGuide.replay()">↻ Réécouter</button><span class="wolf-audio-status">🔊 La mascotte lit la leçon</span></div>`;
  }

  window.WolfUI = { escapeHtml, renderVisual, imagePath };
  window.WolfGuide = { set: setGuide, speak, stop, pause, resume, replay, controls };
}());
