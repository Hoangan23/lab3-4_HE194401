import { FiBookOpen, FiStar } from 'react-icons/fi';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ favoriteCount }) {
  return (
    <header className="site-header">
      <div className="container header-content">
        <Link to="/" className="brand">
          <FiBookOpen aria-hidden="true" /> Student Management System
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/students">Students</NavLink>
        </nav>
        <span className="favorite-count" aria-live="polite">
          <FiStar aria-hidden="true" /> Favorites ({favoriteCount})
        </span>
      </div>
    </header>
  );
}
