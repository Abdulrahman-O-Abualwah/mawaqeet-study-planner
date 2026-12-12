import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    setMenuOpen(false);
    navigate("/");
  }

  const close = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <NavLink to="/" className="brand" onClick={close}>
        <span aria-hidden="true">🕌</span> Mawaqeet
      </NavLink>

      <button
        className="menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="main-nav"
        aria-label="Toggle navigation menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      <nav id="main-nav" className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main">
        <NavLink to="/" end onClick={close}>Home</NavLink>
        {user && <NavLink to="/dashboard" onClick={close}>Dashboard</NavLink>}
        {user && <NavLink to="/planner" onClick={close}>Planner</NavLink>}
        <NavLink to="/about" onClick={close}>About</NavLink>
        {user ? (
          <>
            <span className="nav-user" title={user.email}>Hi, {user.name.split(" ")[0]}</span>
            <button className="btn btn-small btn-outline" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" onClick={close}>Log in</NavLink>
            <NavLink to="/register" className="btn btn-small" onClick={close}>
              Sign up
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
