import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const goTo = location.state?.from || "/dashboard";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const found = {};
    if (!username.trim()) found.username = "Enter your username.";
    if (password.length < 6) found.password = "Password must be at least 6 characters.";
    setErrors(found);
    if (Object.keys(found).length) return;

    setLoading(true);
    setServerError("");
    try {
      await login(username.trim(), password);
      navigate(goTo, { replace: true });
    } catch (err) {
      setServerError(err.message === "Invalid credentials" ? "Wrong username or password." : err.message);
    } finally {
      setLoading(false);
    }
  }

  function fillDemo() {
    setUsername("emilys");
    setPassword("emilyspass");
    setErrors({});
  }

  return (
    <section className="auth card">
      <h1>Log in</h1>
      {location.state?.from && (
        <p className="notice" role="status">Please log in to open that page.</p>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="username">Username</label>
          <input id="username" value={username} onChange={(e) => setUsername(e.target.value)}
            autoComplete="username" aria-invalid={!!errors.username} aria-describedby="username-error" />
          <span id="username-error" className="error">{errors.username}</span>
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password" aria-invalid={!!errors.password} aria-describedby="password-error" />
          <span id="password-error" className="error">{errors.password}</span>
        </div>

        {serverError && <p className="error-box" role="alert">{serverError}</p>}

        <button type="submit" className="btn btn-block" disabled={loading}>
          {loading ? "Logging in…" : "Log in"}
        </button>
      </form>

      <div className="demo-box">
        <p>
          Login is handled by the <a href="https://dummyjson.com/docs/auth" target="_blank" rel="noreferrer">DummyJSON auth service</a>.
          Try the demo account: <code>emilys</code> / <code>emilyspass</code>
        </p>
        <button type="button" className="btn btn-small btn-outline" onClick={fillDemo}>Fill demo account</button>
      </div>

      <p className="muted">No account? <Link to="/register">Sign up</Link></p>
    </section>
  );
}
