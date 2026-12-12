import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const EMPTY = { firstName: "", lastName: "", email: "", username: "", password: "", confirm: "" };

function validate(v) {
  const e = {};
  if (!v.firstName.trim()) e.firstName = "Enter your first name.";
  if (!v.lastName.trim()) e.lastName = "Enter your last name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email address.";
  if (!/^[a-zA-Z0-9_]{3,20}$/.test(v.username))
    e.username = "3–20 letters, numbers or underscores.";
  if (v.password.length < 8) e.password = "At least 8 characters.";
  else if (!/\d/.test(v.password) || !/[a-zA-Z]/.test(v.password))
    e.password = "Use both letters and numbers.";
  if (v.confirm !== v.password) e.confirm = "Passwords don't match.";
  return e;
}

const FIELDS = [
  { name: "firstName", label: "First name", autoComplete: "given-name" },
  { name: "lastName", label: "Last name", autoComplete: "family-name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "username", label: "Username", autoComplete: "username" },
  { name: "password", label: "Password", type: "password", autoComplete: "new-password" },
  { name: "confirm", label: "Confirm password", type: "password", autoComplete: "new-password" },
];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setLoading(true);
    setServerError("");
    try {
      const { confirm, ...user } = values; // eslint-disable-line no-unused-vars
      await register(user);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth card">
      <h1>Create an account</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field-row">
          {FIELDS.map((f) => (
            <div className="field" key={f.name}>
              <label htmlFor={f.name}>{f.label}</label>
              <input
                id={f.name}
                name={f.name}
                type={f.type || "text"}
                value={values[f.name]}
                onChange={handleChange}
                autoComplete={f.autoComplete}
                aria-invalid={!!errors[f.name]}
                aria-describedby={`${f.name}-error`}
              />
              <span id={`${f.name}-error`} className="error">{errors[f.name]}</span>
            </div>
          ))}
        </div>

        {serverError && <p className="error-box" role="alert">{serverError}</p>}

        <button type="submit" className="btn btn-block" disabled={loading}>
          {loading ? "Creating account…" : "Sign up"}
        </button>
      </form>
      <p className="muted small">
        Registration is sent to the DummyJSON users service, which creates the account and returns it with a new ID.
      </p>
      <p className="muted">Already have an account? <Link to="/login">Log in</Link></p>
    </section>
  );
}
