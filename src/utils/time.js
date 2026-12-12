// Helpers for working with "HH:MM" prayer times

export function toMinutes(hhmm) {
  const [h, m] = hhmm.slice(0, 5).split(":").map(Number);
  return h * 60 + m;
}

export function formatMinutes(total) {
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}

export function to12h(hhmm) {
  let [h, m] = hhmm.slice(0, 5).split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function nowMinutes() {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
}

// Study windows = gaps between consecutive prayers, minus a 20-minute buffer
export function studyWindows(timings, names) {
  const BUFFER = 20;
  const windows = [];
  for (let i = 0; i < names.length - 1; i++) {
    const start = toMinutes(timings[names[i]]) + BUFFER;
    const end = toMinutes(timings[names[i + 1]]) - 5;
    if (end - start >= 30) {
      windows.push({ after: names[i], before: names[i + 1], start, end, length: end - start });
    }
  }
  return windows;
}

export function minutesToHHMM(total) {
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}
