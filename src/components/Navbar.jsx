import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ favoritesCount }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          Student Management System
        </Link>
        <nav className="navbar-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Home
          </NavLink>
          <NavLink
            to="/students"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Students
          </NavLink>
          <span className="favorites-badge">
            ★ Favorites ({favoritesCount})
          </span>
        </nav>
      </div>
    </header>
  );
}
