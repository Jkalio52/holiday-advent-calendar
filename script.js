// =========================================
// 1. NEW YEAR'S COUNTDOWN TIMER
// =========================================
let newYearCelebrated = false;

function updateCountdown() {
  const now = new Date();
  const currentYear = now.getFullYear();

  // Check if it is currently January 1st
  const isNewYearsDay = now.getMonth() === 0 && now.getDate() === 1;

  if (isNewYearsDay) {
    document.getElementById("countdown").innerHTML =
      `<h3 class="new-year-banner">🎉 Happy New Year ${currentYear}! 🎉</h3>`;

    if (!newYearCelebrated) {
      newYearCelebrated = true;
      launchConfetti(8000); // Celebrate for 8 seconds at midnight
    }
    return;
  }

  const nextYear = currentYear + 1;
  const newYearDate = new Date(`January 1, ${nextYear} 00:00:00`);
  const diff = newYearDate - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

// =========================================
// 2. DIGITAL ADVENT CALENDAR DATA & LOGIC
// =========================================
const surprises = [
  { emoji: "☕", text: "Treat yourself to a mug of hot cocoa today!" },
  { emoji: "🎶", text: "Put on your favorite holiday playlist." },
  { emoji: "❄️", text: "Fact: Every snowflake has six sides." },
  { emoji: "🍪", text: "Time to bake (or eat) a batch of cookies!" },
  { emoji: "🧦", text: "Wear your coziest fuzzy socks all day." },
  { emoji: "🎬", text: "Watch a classic holiday movie tonight." },
  { emoji: "💌", text: "Send a kind message to an old friend." },
  { emoji: "🕯️", text: "Light a cinnamon or pine-scented candle." },
  { emoji: "⛄", text: "Joke: What do snowmen eat for breakfast? Frosted Flakes!" },
  { emoji: "📚", text: "Read a chapter of a good book by the lights." },
  { emoji: "🧣", text: "Bundle up and take a brisk winter walk." },
  { emoji: "🎁", text: "Wrap a gift or make a handmade card." },
  { emoji: "🌟", text: "Look up at the winter night sky tonight." },
  { emoji: "🦌", text: "Joke: What do you call a blind reindeer? No-eye deer!" },
  { emoji: "🥧", text: "Enjoy a slice of warm pie or festive pastry." },
  { emoji: "📸", text: "Take a photo of your favorite holiday decoration." },
  { emoji: "🧸", text: "Donate a toy, coat, or canned good if you can." },
  { emoji: "🍊", text: "Snack on a sweet winter clementine." },
  { emoji: "🎲", text: "Play a board game or card game tonight." },
  { emoji: "✨", text: "Write down three good memories from this year." },
  { emoji: "🔔", text: "Joke: What falls at the North Pole but never gets hurt? Snow!" },
  { emoji: "🥛", text: "Don't forget to stock up on milk and snacks!" },
  { emoji: "🎄", text: "Admire the twinkling lights before bedtime." },
  { emoji: "🎉", text: "Happy Holidays! Wishing you joy into the New Year!" }
];

const grid = document.getElementById("calendar-grid");
const demoToggle = document.getElementById("demo-mode-toggle");
const resetBtn = document.getElementById("reset-btn");
const toast = document.getElementById("toast");

// Ensure Demo Mode is unchecked on initial load
demoToggle.checked = false;

// Load saved open doors from localStorage
let openedDoors = JSON.parse(localStorage.getItem("openedAdventDoors")) || [];

function showToast(message, persistent = false) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast.timeout);

  if (!persistent) {
    toast.timeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }
}

function hideToast() {
  clearTimeout(toast.timeout);
  toast.classList.remove("show");
}

function canOpenDoor(dayNumber) {
  if (demoToggle.checked) return true;

  const today = new Date();
  const isDecember = today.getMonth() === 11; // 11 = December
  return isDecember && today.getDate() >= dayNumber;
}

function renderCalendar() {
  grid.innerHTML = "";

  surprises.forEach((item, index) => {
    const dayNumber = index + 1;
    const isOpened = openedDoors.includes(dayNumber);

    const door = document.createElement("div");
    door.className = `door ${isOpened ? "open" : ""}`;
    door.innerHTML = `
      <div class="door-inner">
        <div class="door-front">${dayNumber}</div>
        <div class="door-back">
          <span class="emoji">${item.emoji}</span>
          <p>${item.text}</p>
        </div>
      </div>
    `;

    door.addEventListener("click", () => {
      if (door.classList.contains("open")) return;

      if (canOpenDoor(dayNumber)) {
        door.classList.add("open");
        openedDoors.push(dayNumber);
        localStorage.setItem("openedAdventDoors", JSON.stringify(openedDoors));
      } else {
        door.classList.remove("shake");
        void door.offsetWidth; // Force reflow to restart animation
        door.classList.add("shake");
        showToast(`🔒 No peeking! Come back on December ${dayNumber}.`);
      }
    });

    grid.appendChild(door);
  });
}

resetBtn.addEventListener("click", () => {
  openedDoors = [];
  localStorage.removeItem("openedAdventDoors");
  renderCalendar();
  showToast("🔄 All calendar doors have been reset!");
});

renderCalendar();

// =========================================
// 3. FALLING SNOW PARTICLES (HTML5 CANVAS)
// =========================================
const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const snowflakeCount = 90;
const snowflakes = Array.from({ length: snowflakeCount }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  radius: Math.random() * 2.8 + 1,
  speedY: Math.random() * 1.1 + 0.4,
  speedX: Math.random() * 0.6 - 0.3,
  opacity: Math.random() * 0.6 + 0.25
}));

function animateSnow() {
  ctx.clearRect(0, 0, width, height);

  snowflakes.forEach((flake) => {
    ctx.beginPath();
    ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
    ctx.fill();

    // Update position
    flake.y += flake.speedY;
    flake.x += flake.speedX;

    // Wrap around screen edges
    if (flake.y > height) {
      flake.y = -5;
      flake.x = Math.random() * width;
    }
    if (flake.x > width) flake.x = 0;
    if (flake.x < 0) flake.x = width;
  });

  requestAnimationFrame(animateSnow);
}

animateSnow();

// =========================================
// 4. CELEBRATORY CONFETTI ENGINE
// =========================================
const confettiCanvas = document.getElementById("confetti-canvas");
const confettiCtx = confettiCanvas.getContext("2d");
const testConfettiBtn = document.getElementById("test-confetti-btn");

let cWidth = (confettiCanvas.width = window.innerWidth);
let cHeight = (confettiCanvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  cWidth = confettiCanvas.width = window.innerWidth;
  cHeight = confettiCanvas.height = window.innerHeight;
});

let confettiPieces = [];
let confettiActive = false;

const confettiColors = ["#fbbf24", "#ef4444", "#22c55e", "#38bdf8", "#f472b6", "#ffffff"];

function createConfettiPiece() {
  return {
    x: Math.random() * cWidth,
    y: Math.random() * -cHeight,
    w: Math.random() * 10 + 6,
    h: Math.random() * 6 + 4,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
    speedY: Math.random() * 3 + 2.5,
    speedX: Math.random() * 2 - 1,
    rotation: Math.random() * 360,
    rotationSpeed: Math.random() * 8 - 4
  };
}

function launchConfetti(duration = 5000, message = "🎉 Happy New Year! 🎉") {
  confettiPieces = Array.from({ length: 160 }, createConfettiPiece);
  confettiActive = true;

  if (message) {
    showToast(message, true); // Stay visible while confetti falls
  }

  const endTime = Date.now() + duration;

  function animateConfetti() {
    confettiCtx.clearRect(0, 0, cWidth, cHeight);

    confettiPieces.forEach((p) => {
      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rotation * Math.PI) / 180);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      confettiCtx.restore();

      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.y * 0.02) * 0.8;
      p.rotation += p.rotationSpeed;

      // Recycle pieces while celebration duration is still active
      if (p.y > cHeight && Date.now() < endTime) {
        p.y = -15;
        p.x = Math.random() * cWidth;
      }
    });

    // Keep animating until duration expires and the last piece falls off-screen
    if (Date.now() < endTime || confettiPieces.some((p) => p.y <= cHeight)) {
      requestAnimationFrame(animateConfetti);
    } else {
      confettiCtx.clearRect(0, 0, cWidth, cHeight);
      confettiActive = false;
      hideToast(); // Dismiss pop-up right after the last confetti falls
    }
  }

  animateConfetti();
}

testConfettiBtn.addEventListener("click", () => {
  launchConfetti(4500, "🎉 Happy New Year 2027! 🎉");
});

testConfettiBtn.addEventListener("click", () => {
  launchConfetti(4500);
  showToast("🎉 Happy New Year Preview!");
});
