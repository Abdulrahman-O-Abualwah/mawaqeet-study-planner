import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import PrayerTimes from "../components/PrayerTimes.jsx";
import useTasks from "../utils/useTasks.js";
import { formatMinutes } from "../utils/time.js";

export default function Dashboard() {
  const { user } = useAuth();
  const { tasks, toggleTask } = useTasks(user.id);
  const [city, setCity] = useState(() => localStorage.getItem("mawaqeet-city") || "Jeddah");
  const [windows, setWindows] = useState([]);

  function changeCity(newCity) {
    setCity(newCity);
    localStorage.setItem("mawaqeet-city", newCity);
  }

  const todo = tasks.filter((t) => !t.done);
  const today = new Date().toISOString().slice(0, 10);
  const dueSoon = [...todo].sort((a, b) => a.due.localeCompare(b.due)).slice(0, 4);
  const minutesNeeded = todo.reduce((sum, t) => sum + t.minutes, 0);
  const minutesFree = windows.reduce((sum, w) => sum + w.length, 0);

  return (
    <>
      <h1>Welcome back, {user.name.split(" ")[0]}</h1>

      <div className="stats">
        <div className="stat card">
          <span className="stat-value">{todo.length}</span>
          <span className="stat-label">tasks to do</span>
        </div>
        <div className="stat card">
          <span className="stat-value">{tasks.filter((t) => t.due === today && !t.done).length}</span>
          <span className="stat-label">due today</span>
        </div>
        <div className="stat card">
          <span className="stat-value">{formatMinutes(minutesNeeded) || "0 min"}</span>
          <span className="stat-label">study planned</span>
        </div>
        <div className="stat card">
          <span className="stat-value">{formatMinutes(minutesFree)}</span>
          <span className="stat-label">free between prayers today</span>
        </div>
      </div>

      <div className="grid-2">
        <PrayerTimes city={city} onCityChange={changeCity} onWindows={setWindows} />

        <section className="card" aria-labelledby="soon-heading">
          <div className="card-header">
            <h2 id="soon-heading">Coming up</h2>
            <Link to="/planner">Open planner →</Link>
          </div>
          {dueSoon.length === 0 ? (
            <p className="muted">
              Nothing due. <Link to="/planner">Add a task</Link> to start planning.
            </p>
          ) : (
            <ul className="task-list compact">
              {dueSoon.map((t) => (
                <li key={t.id} className={`task priority-${t.priority.toLowerCase()}`}>
                  <input type="checkbox" id={`d-${t.id}`} checked={t.done} onChange={() => toggleTask(t.id)} />
                  <label htmlFor={`d-${t.id}`} className="task-main">
                    <span className="task-title">{t.title}</span>
                    <span className="task-meta">
                      <span className="badge">{t.course}</span> due {t.due}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          )}
          {minutesNeeded > minutesFree && minutesFree > 0 && (
            <p className="notice">
              You have more study planned ({formatMinutes(minutesNeeded)}) than free time today. Spread it over a few days.
            </p>
          )}
        </section>
      </div>
    </>
  );
}
