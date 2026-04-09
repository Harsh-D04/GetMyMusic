import { memo } from "react";
import { NavLink } from "react-router-dom";

function NavbarComponent() {
  return (
    <header className="navbar glass">
      <NavLink to="/" className="navbar-brand" end>
        <span className="gradient-text navbar-logo">MoodSwipe</span>
      </NavLink>
      <nav className="navbar-links">
        <NavLink
          to="/"
          className={({ isActive }) => `nav-pill ${isActive ? "active" : ""}`}
          end
        >
          Moods
        </NavLink>
        <NavLink
          to="/liked"
          className={({ isActive }) => `nav-pill ${isActive ? "active" : ""}`}
        >
          Liked
        </NavLink>
      </nav>
    </header>
  );
}

export default memo(NavbarComponent);
