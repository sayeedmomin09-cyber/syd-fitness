import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import sydLogo from '../assets/syd-logo.jpg';
import { BRAND } from '../data/gymData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo" style={{ marginBottom: 16 }}>
              <img src={sydLogo} alt="SYD FITNESS Logo" />
              <div className="brand-text">
                <span className="brand-name">
                  SYD <span>FITNESS</span>
                </span>
                <span className="brand-sub">{BRAND.owner}</span>
              </div>
            </Link>
            <p
              style={{
                color: 'var(--gold)',
                fontFamily: 'var(--font-heading)',
                letterSpacing: '0.14em',
                fontSize: '0.88rem',
                marginBottom: 12,
              }}
            >
              {BRAND.tagline}
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', maxWidth: 320 }}>
              A commercial luxury strength and transformation club showcase engineered for modern
              fitness brands.
            </p>
          </div>

          <div>
            <h4 className="footer-title">Club Pages</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/programs">Programs</Link></li>
              <li><Link to="/trainers">Trainers</Link></li>
              <li><Link to="/membership">Membership</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Member Experience</h4>
            <ul className="footer-links">
              <li><Link to="/gallery">Gym Gallery</Link></li>
              <li><Link to="/transformation">Transformations</Link></li>
              <li><Link to="/schedule">Workout Schedule</Link></li>
              <li><Link to="/fitness-tools">BMI &amp; Calorie Tools</Link></li>
              <li><Link to="/free-trial">Book Free Trial</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Club Concierge (Demo)</h4>
            <ul className="footer-links" style={{ gap: 14 }}>
              <li style={{ display: 'flex', gap: 10, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <MapPin size={16} color="var(--gold)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{BRAND.address}</span>
              </li>
              <li style={{ display: 'flex', gap: 10, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <Phone size={16} color="var(--gold)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{BRAND.phone}</span>
              </li>
              <li style={{ display: 'flex', gap: 10, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <Mail size={16} color="var(--gold)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{BRAND.email}</span>
              </li>
              <li style={{ display: 'flex', gap: 10, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <Clock size={16} color="var(--gold)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{BRAND.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {BRAND.name} &mdash; Created by {BRAND.owner}.
          </span>
          <span>Commercial Portfolio Demo &bull; Forms &amp; reviews shown are demo data.</span>
        </div>
      </div>
    </footer>
  );
}
