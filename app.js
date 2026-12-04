const toolInfo = {
  chat: { title: "AI Chat", icon: "✧" },
  writer: { title: "AI Writer", icon: "✎" },
  image: { title: "AI Image", icon: "▧" },
  video: { title: "AI Video", icon: "▶" },
  study: { title: "AI Study", icon: "⌘" },
  translator: { title: "AI Translator", icon: "文" },
  timer: { title: "AI Timer", icon: "◷" },
  profile: { title: "My Profile", icon: "◎" }
};

const homeView = document.getElementById("home-view");
const toolView = document.getElementById("tool-view");
const toolTitle = document.getElementById("tool-title");
const toolIcon = document.getElementById("tool-icon");
const toolContent = document.getElementById("tool-content");
let timerInterval = null;
let timerSeconds = 0;
let timerRunning = false;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
  });
}

function aiNotice() {
  return '<div class="demo-note"><span>✦</span><span>This screen is in demo mode. Connect a secure AI provider to enable real generated results.</span></div>';
}

function resultBox(id) {
  return '<div id="' + id + '" class="result-box" aria-live="polite"></div>';
}

function showResult(id, text) {
  const box = document.getElementById(id);
  if (!box) return;
  box.textContent = text;
  box.classList.add("visible");
}

function setTool(tool) {
  const info = toolInfo[tool];
  if (!info) return;
  homeView.hidden = true;
  toolView.hidden = false;
  toolTitle.textContent = info.title;
  toolIcon.textContent = info.icon;
  toolContent.innerHTML = renderTool(tool);
  document.querySelectorAll(".nav-item").forEach(function (item) {
    item.classList.toggle("active", item.dataset.tool === tool || (tool === "writer" && item.dataset.tool === "chat"));
  });
  bindTool(tool);
  window.scrollTo(0, 0);
}

function showHome() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRunning = false;
  }
  homeView.hidden = false;
  toolView.hidden = true;
  document.querySelectorAll(".nav-item").forEach(function (item) {
    item.classList.toggle("active", item.hasAttribute("data-home"));
  });
  window.scrollTo(0, 0);
}

function renderTool(tool) {
  if (tool === "chat") {
    return '<div class="tool-card"><h3>What would you like to think through?</h3><p>Write a message to see how the chat screen will work.</p><form id="chat-form"><label class="field-label" for="chat-prompt">Your message</label><textarea class="text-field" id="chat-prompt" placeholder="Type a question or idea..." required></textarea><button class="primary-button" type="submit">Send message</button></form>' + resultBox("chat-result") + aiNotice() + '</div>';
  }
  if (tool === "writer") {
    return '<div class="tool-card"><h3>Start with a few words</h3><p>Describe what you want to write. The demo will show a preview message.</p><form id="writer-form"><label class="field-label" for="writer-prompt">Writing idea</label><textarea class="text-field" id="writer-prompt" placeholder="A thank-you note to my teacher..." required></textarea><button class="primary-button" type="submit">Preview writing flow</button></form>' + resultBox("writer-result") + aiNotice() + '</div>';
  }
  if (tool === "image" || tool === "video") {
    const noun = tool === "image" ? "visual" : "short video";
    return '<div class="tool-card"><h3>Describe your ' + noun + '</h3><p>Keep the idea simple. A connected image or video service will turn it into a real creation.</p><form id="media-form"><label class="field-label" for="media-prompt">Your idea</label><textarea class="text-field" id="media-prompt" placeholder="A bright, peaceful morning in Nairobi..." required></textarea><button class="primary-button" type="submit">Check my idea</button></form>' + resultBox("media-result") + aiNotice() + '</div>';
  }
  if (tool === "study") {
    return '<div class="tool-card"><h3>Make a study session</h3><p>Enter a topic to preview the study tool.</p><form id="study-form"><label class="field-label" for="study-prompt">What are you learning?</label><textarea class="text-field" id="study-prompt" placeholder="Photosynthesis, fractions, or a history topic..." required></textarea><button class="primary-button" type="submit">Preview study plan</button></form>' + resultBox("study-result") + aiNotice() + '</div>';
  }
  if (tool === "translator") {
    return '<div class="tool-card"><h3>Translate a message</h3><p>Choose the direction and enter text to preview this screen.</p><form id="translate-form"><label class="field-label" for="language-pair">Language direction</label><select class="select-field" id="language-pair"><option>English to Swahili</option><option>Swahili to English</option><option>English to French</option><option>English to Spanish</option></select><label class="field-label" for="translate-prompt">Text to translate</label><textarea class="text-field" id="translate-prompt" placeholder="Type or paste text..." required></textarea><button class="primary-button" type="submit">Preview translation flow</button></form>' + resultBox("translate-result") + aiNotice() + '</div>';
  }
  if (tool === "timer") {
    return '<div class="tool-card"><h3>A little time for one thing</h3><p>Set a focus session. The timer works on your device.</p><label class="field-label" for="timer-minutes">Minutes</label><input class="text-field" id="timer-minutes" type="number" min="1" max="180" value="25"><div class="timer-face" id="timer-display">25:00</div><div class="timer-actions"><button class="primary-button" id="timer-start" type="button">Start focus</button><button class="secondary-button" id="timer-reset" type="button">Reset</button></div>' + resultBox("timer-result") + '</div>';
  }
  if (tool === "profile") {
    const savedName = localStorage.getItem("brighton-display-name") || "";
    return '<div class="tool-card"><div class="profile-avatar" id="profile-avatar">' + escapeHtml(savedName ? savedName.charAt(0).toUpperCase() : "B") + '</div><h3>Your personal space</h3><p>Your display name is stored only on this device in this starter.</p><form id="profile-form"><label class="field-label" for="profile-name">Display name</label><input class="text-field" id="profile-name" type="text" maxlength="40" placeholder="Your name" value="' + escapeHtml(savedName) + '"><label class="field-label" for="profile-focus">Main focus</label><select class="select-field" id="profile-focus"><option>Creative work</option><option>Learning</option><option>Planning</option><option>Everyday help</option></select><button class="primary-button" type="submit">Save profile</button></form>' + resultBox("profile-result") + '</div>';
  }
  return "";
}

function bindTool(tool) {
  const chatForm = document.getElementById("chat-form");
  if (chatForm) chatForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const prompt = document.getElementById("chat-prompt").value.trim();
    showResult("chat-result", "Demo reply: I received your message, “" + prompt + "”. Connect an AI provider to get a real response.");
  });

  const writerForm = document.getElementById("writer-form");
  if (writerForm) writerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const prompt = document.getElementById("writer-prompt").value.trim();
    showResult("writer-result", "Writing idea saved for preview: " + prompt + "\n\nA connected AI provider can turn this idea into a draft.");
  });

  const mediaForm = document.getElementById("media-form");
  if (mediaForm) mediaForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const prompt = document.getElementById("media-prompt").value.trim();
    showResult("media-result", "Your idea is ready to connect: " + prompt + "\n\nA media provider is needed to create the actual " + (tool === "image" ? "image" : "video") + ".");
  });

  const studyForm = document.getElementById("study-form");
  if (studyForm) studyForm.addEventListener("submit", function (event) {
    event.preventDefault();
    showResult("study-result", "Study topic saved for preview: " + document.getElementById("study-prompt").value.trim() + "\n\nA connected AI provider can create an explanation, quiz, or revision plan.");
  });

  const translateForm = document.getElementById("translate-form");
  if (translateForm) translateForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const pair = document.getElementById("language-pair").value;
    showResult("translate-result", "Translation preview for " + pair + ":\n" + document.getElementById("translate-prompt").value.trim() + "\n\nConnect a translation provider to get the translated text.");
  });

  const profileForm = document.getElementById("profile-form");
  if (profileForm) profileForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("profile-name").value.trim();
    localStorage.setItem("brighton-display-name", name);
    document.getElementById("profile-avatar").textContent = name ? name.charAt(0).toUpperCase() : "B";
    showResult("profile-result", name ? "Profile saved on this device for " + name + "." : "Your profile settings were saved on this device.");
  });

  if (tool === "timer") bindTimer();
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}

function bindTimer() {
  const minutesField = document.getElementById("timer-minutes");
  const display = document.getElementById("timer-display");
  const startButton = document.getElementById("timer-start");
  const resetButton = document.getElementById("timer-reset");
  timerSeconds = Math.max(1, Number(minutesField.value) || 25) * 60;
  display.textContent = formatTime(timerSeconds);

  minutesField.addEventListener("change", function () {
    if (timerRunning) return;
    timerSeconds = Math.min(180, Math.max(1, Number(minutesField.value) || 25)) * 60;
    minutesField.value = String(timerSeconds / 60);
    display.textContent = formatTime(timerSeconds);
  });

  startButton.addEventListener("click", function () {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerRunning = false;
      startButton.textContent = "Resume focus";
      return;
    }
    timerRunning = true;
    startButton.textContent = "Pause";
    timerInterval = window.setInterval(function () {
      timerSeconds -= 1;
      display.textContent = formatTime(timerSeconds);
      if (timerSeconds <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        timerRunning = false;
        startButton.textContent = "Start again";
        showResult("timer-result", "Focus session complete. Take a short break.");
      }
    }, 1000);
  });

  resetButton.addEventListener("click", function () {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRunning = false;
    timerSeconds = Math.min(180, Math.max(1, Number(minutesField.value) || 25)) * 60;
    display.textContent = formatTime(timerSeconds);
    startButton.textContent = "Start focus";
    const result = document.getElementById("timer-result");
    if (result) result.classList.remove("visible");
  });
}

document.querySelectorAll("[data-tool]").forEach(function (button) {
  button.addEventListener("click", function () { setTool(button.dataset.tool); });
});
document.querySelectorAll("[data-home]").forEach(function (button) {
  button.addEventListener("click", showHome);
});
document.getElementById("back-home").addEventListener("click", showHome);
