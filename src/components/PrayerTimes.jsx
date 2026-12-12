import { useEffect, useState } from "react";
import { fetchPrayerTimes, PRAYER_NAMES } from "../api.js";
import { toMinutes, to12h, nowMinutes, formatMinutes, studyWindows, minutesToHHMM } from "../utils/time.js";

const CITIES = ["Jeddah", "Makkah", "Madinah", "Riyadh", "Dammam", "Taif", "Abha", "Tabuk"];

// Shows today's prayer times for a city, the next prayer, and free study windows.
// Props: city (string), onCityChange (function), onWindows (function, optional)
export default function PrayerTimes({ city, onCityChange, onWindows }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [now, setNow] = useState(nowMinutes());

  // Fetch from the API whenever the city changes
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    fetchPrayerTimes(city)
      .then((result) => {
        if (cancelled) return;
        setData(result);
        if (onWindows) onWindows(studyWindows(result.timings, PRAYER_NAMES));
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [city]); // eslint-disable-line react-hooks/exhaustive-deps

  // Update the clock every 30 seconds for the "next prayer" countdown
  useEffect(() => {
    const timer = setInterval(() => setNow(nowMinutes()), 30000);
    return () => clearInterval(timer);
  }, []);

  let next = null;
  if (data) {
    const upcoming = PRAYER_NAMES.find((name) => toMinutes(data.timings[name]) > now);
    const name = upcoming || "Fajr";
    let diff = toMinutes(data.timings[name]) - now;
    if (diff <= 0) diff += 24 * 60;
    next = { name, diff };
  }

  return (
    <section className="card" aria-labelledby="prayer-heading">
      <div className="card-header">
        <h2 id="prayer-heading">Today's prayer times</h2>
        <label className="inline-label">
          <span className="visually-hidden">City</span>
          <select value={city} onChange={(e) => onCityChange(e.target.value)}>
            {CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>

      {loading && <p className="muted" role="status">Loading prayer times…</p>}
      {error && <p className="error" role="alert">{error}</p>}

      {data && !loading && (
        <>
          <p className="muted">
            {data.gregorian} · {data.hijri} AH
          </p>
          {next && (
            <p className="next-prayer" aria-live="polite">
              Next: <strong>{next.name}</strong> in <strong>{formatMinutes(next.diff)}</strong>
            </p>
          )}
          <ul className="prayer-list">
            {PRAYER_NAMES.map((name) => (
              <li key={name} className={next && next.name === name ? "current" : ""}>
                <span>{name}</span>
                <span>{to12h(data.timings[name])}</span>
              </li>
            ))}
          </ul>

          <h3>Free study windows</h3>
          <ul className="window-list">
            {studyWindows(data.timings, PRAYER_NAMES).map((w) => (
              <li key={w.after}>
                {to12h(minutesToHHMM(w.start))} – {to12h(minutesToHHMM(w.end))}
                <span className="muted"> ({formatMinutes(w.length)}, after {w.after})</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
