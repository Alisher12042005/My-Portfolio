/* 💍 Ring Cursor */
const ring = document.getElementById("ring-cursor");

document.addEventListener("mousemove", (e) => {
  ring.style.left = e.clientX + "px";
  ring.style.top = e.clientY + "px";

  const glow = document.createElement("div");
  glow.style.position = "fixed";
  glow.style.width = "6px";
  glow.style.height = "6px";
  glow.style.borderRadius = "50%";
  glow.style.background = "#d4af37";
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
  glow.style.pointerEvents = "none";
  glow.style.opacity = 0.6;
  glow.style.boxShadow = "0 0 10px #d4af37";

  document.body.appendChild(glow);
  setTimeout(() => glow.remove(), 600);
});

function activateRing() {
  document.body.style.background =
    "radial-gradient(circle at center, #3a2f0b, #000)";
  alert("💍 The One Ring has awakened");
}

/* 🔥 Cinders */
const cindersContainer = document.querySelector(".cinders");

function createCinder() {
  const cinder = document.createElement("span");
  cinder.classList.add("cinder");

  const size = Math.random() * 4 + 2;
  cinder.style.width = size + "px";
  cinder.style.height = size + "px";
  cinder.style.left = Math.random() * window.innerWidth + "px";

  const duration = Math.random() * 6 + 6;
  cinder.style.animationDuration = duration + "s";

  cindersContainer.appendChild(cinder);
  setTimeout(() => cinder.remove(), duration * 1000);
}
setInterval(createCinder, 120);

/* 🔊 Audio */
const roar = document.getElementById("roarSound");
const heart = document.getElementById("heartSound");

/* 🔓 Audio unlock (VERY IMPORTANT) */
let audioUnlocked = false;
document.addEventListener("click", () => {
  if (!audioUnlocked) {
    roar.play().then(() => { roar.pause(); roar.currentTime = 0; });
    heart.play().then(() => { heart.pause(); heart.currentTime = 0; });
    audioUnlocked = true;
  }
});

/* 🐉 Canvas Dragon */
const canvas = document.getElementById("dragonCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 420;
canvas.height = 420;

let mouse = { x: innerWidth / 2, y: innerHeight / 2 };
let fireActive = false;
let firePower = 0;
let clickStart = 0;

document.addEventListener("mousemove", e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

/* 🔥 Fire + Roar */
document.addEventListener("mousedown", () => {
  clickStart = performance.now();
  fireActive = true;

  roar.currentTime = 0;
  roar.volume = 1;
  roar.play();
});

document.addEventListener("mouseup", () => {
  firePower = Math.min((performance.now() - clickStart) / 15, 60);
  fireActive = false;
});

/* 🐲 Draw Dragon */
function drawDragon(angle, time) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const breathe = Math.sin(time * 0.002) * 3;

  ctx.save();
  ctx.translate(210, 210 + breathe);
  ctx.rotate(angle);

  /* Head */
  ctx.beginPath();
  ctx.moveTo(-50, -35);
  ctx.quadraticCurveTo(90, -45, 140, 0);
  ctx.quadraticCurveTo(90, 45, -50, 35);
  ctx.closePath();
  ctx.fillStyle = "#140b07";
  ctx.fill();

  /* Eye */
  ctx.beginPath();
  ctx.arc(85, -6, 5, 0, Math.PI * 2);
  ctx.fillStyle = "orange";
  ctx.shadowBlur = 20;
  ctx.shadowColor = "orange";
  ctx.fill();
  ctx.shadowBlur = 0;

  /* Fire */
  if (fireActive) {
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < firePower; i++) {
      ctx.beginPath();
      ctx.arc(
        160 + Math.random() * firePower * 2,
        (Math.random() - 0.5) * firePower,
        Math.random() * 12 + 5,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = "rgba(255,140,0,0.7)";
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
  }

  ctx.restore();
}

/* 🎞️ Animate + ❤️ Heartbeat */
function animate(time) {
  const dragonX = canvas.offsetLeft + 210;
  const dragonY = canvas.offsetTop + 210;

  const angle = Math.atan2(mouse.y - dragonY, mouse.x - dragonX);
  drawDragon(angle, time);

  /* Heartbeat proximity */
  const dx = mouse.x - dragonX;
  const dy = mouse.y - dragonY;
  const distance = Math.hypot(dx, dy);

  if (distance < 220) {
    heart.volume = Math.max(0.2, 1 - distance / 220);
    if (heart.paused) heart.play();
  } else {
    heart.pause();
  }

  requestAnimationFrame(animate);
}
animate();
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  canvas.style.transform =
    `translateY(calc(-50% + ${scrollY * 0.15}px))`;
});
const heroSection = document.querySelector("#home");

document.addEventListener("mousemove", () => {
  const rect = heroSection.getBoundingClientRect();
  if (mouse.y > rect.top && mouse.y < rect.bottom) {
    canvas.style.opacity = "0.35";
  } else {
    canvas.style.opacity = "0.6";
  }
});
const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.body.className = "";
      document.body.classList.add(entry.target.dataset.mood);
    }
  });
}, { threshold: 0.6 });

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    if (scrollY >= section.offsetTop - 200) {
      current = section.id;
    }
  });

  if (current === "projects") {
    canvas.style.filter = "drop-shadow(0 0 45px rgba(255,60,0,0.5))";
  }
});
// 🐲 Dragon Cursor Guard (Smooth Follow)
let dragonPos = { x: window.innerWidth * 0.6, y: window.innerHeight * 0.5 };
let targetPos = { x: dragonPos.x, y: dragonPos.y };

document.addEventListener("mousemove", e => {
  targetPos.x = e.clientX - 120; // cursor ke peeche
  targetPos.y = e.clientY - 120;
});

function guardFollow() {
  dragonPos.x += (targetPos.x - dragonPos.x) * 0.05;
  dragonPos.y += (targetPos.y - dragonPos.y) * 0.05;

  canvas.style.left = dragonPos.x + "px";
  canvas.style.top = dragonPos.y + "px";

  requestAnimationFrame(guardFollow);
}
guardFollow();
// 🌗 Day → Night Scroll Background
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const maxScroll = document.body.scrollHeight - window.innerHeight;
  const ratio = scrollY / maxScroll;

  const r = Math.floor(30 + ratio * 10);
  const g = Math.floor(20 + ratio * 5);
  const b = Math.floor(10 + ratio * 30);

  document.body.style.background = `rgb(${r}, ${g}, ${b})`;
});
// 🌗 Day → Night Scroll Background
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const maxScroll = document.body.scrollHeight - window.innerHeight;
  const ratio = scrollY / maxScroll;

  const r = Math.floor(30 + ratio * 10);
  const g = Math.floor(20 + ratio * 5);
  const b = Math.floor(10 + ratio * 30);

  document.body.style.background = `rgb(${r}, ${g}, ${b})`;
});
// 🕯️ Idle World Calm Mode
let idleTimer;

function resetIdle() {
  clearTimeout(idleTimer);

  document.body.classList.remove("idle-world");
  idleTimer = setTimeout(() => {
    document.body.classList.add("idle-world");
  }, 5000);
}

["mousemove", "scroll", "click"].forEach(evt =>
  document.addEventListener(evt, resetIdle)
);

resetIdle();
// 📜 Fade dragon near text
document.addEventListener("mousemove", e => {
  const text = document.querySelector(".content");
  if (!text) return;

  const rect = text.getBoundingClientRect();
  const near =
    e.clientX > rect.left - 100 &&
    e.clientX < rect.right + 100 &&
    e.clientY > rect.top - 100 &&
    e.clientY < rect.bottom + 100;

  canvas.style.opacity = near ? "0.15" : "0.55";
});
const bgBack = document.querySelector(".bg-back");
const bgMid = document.querySelector(".bg-mid");
const bgFront = document.querySelector(".bg-front");

document.addEventListener("mousemove", e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;

  bgBack.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  bgMid.style.transform = `translate(${x * 0.6}px, ${y * 0.6}px)`;
  bgFront.style.transform = `translate(${x}px, ${y}px)`;
});

window.addEventListener("scroll", () => {
  const s = window.scrollY;
  bgBack.style.transform += ` translateY(${s * 0.05}px)`;
  bgMid.style.transform += ` translateY(${s * 0.1}px)`;
  bgFront.style.transform += ` translateY(${s * 0.2}px)`;
});

sections.forEach(sec => observer.observe(sec));
/* 🎥 Cinematic Intro Control */
window.addEventListener("load", () => {
  const intro = document.getElementById("cinematic-intro");
  const main = document.getElementById("main-content");

  /* 3 sec intro visible */
  setTimeout(() => {
    intro.style.transition = "opacity 1s ease";
    intro.style.opacity = "0";
  }, 3000);

  /* After fade (3 + 1 sec) */
  setTimeout(() => {
    intro.remove();
    main.style.visibility = "visible";
    main.style.opacity = "1";
  }, 4000);
});
