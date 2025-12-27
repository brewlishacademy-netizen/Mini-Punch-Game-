const stage = document.getElementById("stage");
const me = document.getElementById("me");
const fxLayer = document.getElementById("fxLayer");

const msgEl = document.getElementById("msg");
const hitsEl = document.getElementById("hits");
const resetBtn = document.getElementById("reset");

let hits = 0;

const GLOVE_SRC = "assets/img/glove.jpg";
const WOUND_SRC = "assets/img/wound.png";

// AUDIO (PROQRESƏ GÖRƏ)
const audio15 = new Audio("assets/audio/hit1.mp3"); // 15+
const audio30 = new Audio("assets/audio/hit2.mp3"); // 30+
const audio100 = new Audio("assets/audio/hit3.mp3"); // 100

[audio15, audio30, audio100].forEach(a => {
  a.preload = "auto";
  a.volume = 0.9;
});

const WORDS = ["POW!", "BAM!", "WHACK!", "SMACK!", "BOOM!"];

function playProgressSound() {
  let a = null;

  if (hits >= 100) a = audio100;
  else if (hits >= 30) a = audio30;
  else if (hits >= 15) a = audio15;

  if (!a) return;

  a.currentTime = 0;
  const p = a.play();
  if (p && typeof p.catch === "function") p.catch(() => {});
}

function setMsg(text) {
  msgEl.textContent = text;
}

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function addImgFx(type, x, y) {
  const img = document.createElement("img");
  img.className = `fx ${type}`;
  img.src = type === "glove" ? GLOVE_SRC : WOUND_SRC;
  img.style.left = `${x}px`;
  img.style.top = `${y}px`;
  img.style.setProperty("--rot", `${Math.round(rand(-18, 18))}deg`);
  fxLayer.appendChild(img);

  const ttl = type === "glove" ? 320 : 5400;
  setTimeout(() => img.remove(), ttl);
}

function addTextFx(x, y) {
  const el = document.createElement("div");
  el.className = "fx text";
  el.textContent = WORDS[Math.floor(Math.random() * WORDS.length)];
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.setProperty("--rot", `${Math.round(rand(-14, 14))}deg`);
  fxLayer.appendChild(el);
  setTimeout(() => el.remove(), 700);
}

function shakeMe() {
  me.classList.remove("shake");
  void me.offsetWidth;
  me.classList.add("shake");
}

function zoneFromClick(yRatio) {
  if (yRatio < 0.33) return "head";
  if (yRatio > 0.75) return "legs";
  return "body";
}

function handleMessages(zone) {
  if (hits === 5) {
    setMsg("Seni sevirem ❤️");
    return;
  }
  if (hits === 15) {
    setMsg("Bombeeee");
    return;
  }
  if (hits === 30) {
    setMsg("Lolebas");
    return;
  }
  if (hits === 100) {
    setMsg("Tebrikler ugurla gotbas elediniz");
    return;
  }

  if (zone === "head") setMsg("ora vurma esseybas deli olejam");
  else if (zone === "legs") setMsg("birazda vur dosanbas");
  else setMsg("haaaa");
}

stage.addEventListener("click", (e) => {
  const rect = stage.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  hits += 1;
  hitsEl.textContent = String(hits);

  // PROQRESƏ GÖRƏ SƏS
  playProgressSound();

  // FX
  addImgFx("glove", x, y);
  addTextFx(x, y);
  setTimeout(() => addImgFx("wound", x, y), 90);

  shakeMe();

  const zone = zoneFromClick(y / rect.height);
  handleMessages(zone);
});

resetBtn.addEventListener("click", () => {
  hits = 0;
  hitsEl.textContent = "0";
  setMsg("Basla gotbas eleginen");
  fxLayer.innerHTML = "";
});
