import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const FEATURES = [
  { icon: "🕌", title: "Live prayer times", text: "Today's times for your city, from the Umm Al-Qura calculation used in Saudi Arabia." },
  { icon: "⏱️", title: "Study windows", text: "See the free blocks between prayers so you can plan focused study sessions." },
  { icon: "✅", title: "Task planner", text: "Track assignments by course, due date and priority, and tick them off as you go." },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <>
      <section className="hero">
        <h1>Plan your study around your day, not against it.</h1>
        <p className="lead">
          Mawaqeet helps KAU students organise coursework around the five daily prayers. It shows
          today's prayer times, finds the free study windows between them, and keeps all your tasks
          in one place.
        </p>
        <div className="hero-actions">
          {user ? (
            <Link to="/dashboard" className="btn">Go to my dashboard</Link>
          ) : (
            <>
              <Link to="/register" className="btn">Create an account</Link>
              <Link to="/login" className="btn btn-outline">Log in</Link>
            </>
          )}
        </div>
      </section>

      <section className="features" aria-label="Features">
        {FEATURES.map((f) => (
          <article key={f.title} className="card feature">
            <span className="feature-icon" aria-hidden="true">{f.icon}</span>
            <h2>{f.title}</h2>
            <p>{f.text}</p>
          </article>
        ))}
      </section>
    </>
  );
}
