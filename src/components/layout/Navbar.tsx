import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useUiPreferences } from '../../context/UiPreferencesContext';

const navLinks = [
  ['Home', '/'],
  ['Library', '/library'],
  ['Anatomy Preview', '/briefing/cardio-anatomy-lab'],
  ['UI Mockup', '/preview/cardio-cabg-anastomosis'],
  ['Round 1 Status', '/roadmap'],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { reducedMotion, toggleReducedMotion } = useUiPreferences();

  return (
    <header className="platform-header">
      <div className="platform-bar">
        <Link to="/" className="platform-brand" onClick={() => setOpen(false)}>
          ✚ ASTRA SURGICAL
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="platform-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main navigation" id="platform-navigation" className={open ? 'is-open' : ''}>
          {navLinks.map(([label, to]) => (
            <NavLink key={to} to={to} end onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
          <Link to="/#about" onClick={() => setOpen(false)}>
            About
          </Link>
          <button type="button" onClick={toggleReducedMotion} aria-pressed={reducedMotion}>
            Reduced motion
          </button>
          <Link to="/preview/cardio-cabg-anastomosis" className="nav-launch" onClick={() => setOpen(false)}>
            Open UI Preview
          </Link>
        </nav>
      </div>
    </header>
  );
}
