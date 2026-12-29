// ===== Sleep Cycle Calculator =====
const CYCLE_MINUTES = 90;
const FALL_ASLEEP_MINUTES = 15;

// Common cycle counts (from light to long sleep)
const CYCLE_OPTIONS = [
  { cycles: 4, label: "خفيف" },   // ~6h
  { cycles: 5, label: "متوسط" },  // ~7.5h
  { cycles: 6, label: "مثالي" },  // ~9h  ← best
  { cycles: 7, label: "طويل" }    // ~10.5h
];

function parseTime(timeStr) {
  const [h, m] = timeStr.split(":").map(Number);
  return h * 60 + m; // total minutes from midnight
}

function formatTime(totalMinutes) {
  // Normalize to 0-1439
  totalMinutes = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function formatDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (m === 0) return `${h} ساعات`;
  return `${h} ساعة و ${m} دقيقة`;
}

function calculateBedtimes(wakeTimeStr) {
  const wakeMinutes = parseTime(wakeTimeStr);
  // Subtract fall-asleep buffer first
  const targetSleepEnd = wakeMinutes - FALL_ASLEEP_MINUTES;

  return CYCLE_OPTIONS.map(({ cycles, label }) => {
    const sleepMinutes = cycles * CYCLE_MINUTES;
    const bedMinutes = targetSleepEnd - sleepMinutes;
    return {
      bedTime: formatTime(bedMinutes),
      cycles,
      label,
      duration: formatDuration(sleepMinutes),
      totalSleep: sleepMinutes
    };
  });
}

function renderSuggestions(suggestions) {
  const container = document.getElementById("suggestions");
  container.innerHTML = "";

  suggestions.forEach((s, index) => {
    const isBest = s.cycles === 6; // mark 6 cycles as recommended
    const el = document.createElement("div");
    el.className = `suggestion${isBest ? " best" : ""}`;
    el.innerHTML = `
      <div class="suggestion-time">${s.bedTime}</div>
      <div class="suggestion-meta">
        <div class="suggestion-cycles">${s.cycles} دورات · ${s.label}</div>
        <div class="suggestion-duration">${s.duration}</div>
      </div>
    `;
    container.appendChild(el);
  });
}

function handleCalculate() {
  const wakeInput = document.getElementById("wake-time");
  const results = document.getElementById("results");

  if (!wakeInput.value) {
    wakeInput.focus();
    return;
  }

  const suggestions = calculateBedtimes(wakeInput.value);
  renderSuggestions(suggestions);
  results.classList.remove("hidden");

  // Smooth scroll to results on mobile
  setTimeout(() => {
    results.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, 100);
}

// ===== Init =====
document.addEventListener("DOMContentLoaded", () => {
  const calcBtn = document.getElementById("calc-btn");
  const wakeInput = document.getElementById("wake-time");

  calcBtn.addEventListener("click", handleCalculate);

  // Also calculate on Enter key
  wakeInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleCalculate();
  });

  // Auto-calculate on first load with default time
  handleCalculate();
});
