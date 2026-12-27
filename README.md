# 🎄 Holiday Advent Calendar & New Year Countdown 🎆

An interactive, festive web application built with vanilla **HTML, CSS, and JavaScript**. This project combines a date-locked 24-day Digital Advent Calendar, a live New Year's countdown clock, twinkling string lights, falling snow particles, and a synchronized midnight confetti celebration.

---

## ✨ Features

* **Digital Advent Calendar (24 Doors):**
  * Responsive CSS Grid layout with 3D `rotateY` card-flip animations and interactive hover tilt/glow physics.
  * Date-gated unlocking logic that checks the current calendar date in December (with a shake animation and toast alert if clicked early).
  * **Local Storage Persistence:** Remembers which doors have been opened across page refreshes, plus a **Reset Doors** button.
  * **Demo Mode Toggle:** Unchecked by default; lets testers unlock and preview all 24 surprises anytime.
* **Live New Year's Countdown Timer:**
  * Real-time countdown tracking days, hours, minutes, and seconds until **January 1 at 12:00 AM**.
  * Automatically transitions into a glowing `"Happy New Year!"` banner at midnight.
* **Synchronized Confetti Celebration:**
  * HTML5 `<canvas>` confetti shower triggered automatically on January 1st at midnight (or previewable anytime via the **🎉 Test New Year Confetti** button).
  * Synced pop-up toast notification that stays visible while confetti falls and dismisses as the final particle clears the screen.
* **Festive Atmosphere:**
  * **Twinkling String Lights:** Pure CSS alternating colored bulbs with multi-layered glow animations along the top border.
  * **Falling Snow Particles:** Lightweight HTML5 `<canvas>` snowfall loop running smoothly behind the UI.

---

## 🛠️ Tech Stack

* **HTML5:** Semantic structure and dual `<canvas>` layers for snow and confetti.
* **CSS3:** CSS Custom Properties, Flexbox, CSS Grid, 3D transforms (`perspective`, `backface-visibility`), and `@keyframes` animations.
* **JavaScript (ES6+):** DOM manipulation, `Date` math, `requestAnimationFrame` particle physics, and `localStorage` state management.

---

## 📁 Project Structure

```text
holiday-advent-calendar/
├── index.html   # Page markup, string lights, countdown header, and canvases
├── style.css    # Theme styling, 3D door flips, glow effects, and responsive grid
├── script.js    # Countdown timer, calendar date logic, snow, and confetti engines
├── README.md    # Project documentation
└── LICENSE      # MIT license
```

---

## 🚀 Getting Started

No build tools, frameworks, or dependencies are required.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Jkalio52/holiday-advent-calendar
   ```
2. **Launch the app:** Open `index.html` directly in any modern web browser.
3. **Preview features:** Check **Demo Mode** to test opening all 24 doors, or click **🎉 Test New Year Confetti** to preview the midnight celebration.

---

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

Copyright (c) 2026 Jay Kalio


Made with ❤️ | by Jay K.
