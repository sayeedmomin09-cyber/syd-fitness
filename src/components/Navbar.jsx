import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import sydLogo from '../assets/syd-logo.jpg';

const PRIMARY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Trainers', to: '/trainers' },
  { label: 'Membership', to: '/membership' },
  { label: 'Contact', to: '/contact' },
];

const MORE_LINKS = [
  { label: 'Gallery', to: '/gallery' },
  { label: 'Transformation', to: '/transformation' },
  { label: 'Workout Schedule', to: '/schedule' },
  { label: 'Fitness Tools', to: '/fitness-tools' },
  { label: 'Free Trial', to: '/free-trial' },
];

const ALL_LINKS = [...PRIMARY_LINKS, ...MORE_LINKS];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  const isMoreActive = MORE_LINKS.some((item) => item.to === location.pathname);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" aria-label="SYD FITNESS Home">
          <img src={sydLogo} alt="SYD FITNESS Logo" />
          <div className="brand-text">
            <span className="brand-name">
              SYD <span>FITNESS</span>
            </span>
            <span className="brand-sub">Sayeed Momin</span>
          </div>
        </Link>

        <ul className="nav-links">
          {PRIMARY_LINKS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            </li>
          ))}

          <li
            className="nav-dropdown"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              className={`nav-link nav-dropdown-btn ${isMoreActive ? 'active' : ''}`}
              onClick={() => setMoreOpen((prev) => !prev)}
            >
              Explore <ChevronDown size={14} />
            </button>
            {moreOpen && (
              <div className="nav-dropdown-menu">
                {MORE_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `nav-dropdown-item ${isActive ? 'active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </li>
        </ul>

        <div className="nav-actions">
          <Link to="/free-trial" className="btn btn-gold btn-sm">
            Free Trial
          </Link>
          <button
            type="button"
            className="mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mobile-drawer" aria-label="Mobile Navigation">
          {ALL_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/free-trial" className="btn btn-gold" style={{ marginTop: 18 }}>
            Book Free Trial
          </Link>
        </nav>
      )}
    </header>
  );
}
