import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

const themes = {
  gold:   { accent: '#C9A84C', glow: 'rgba(201,168,76,0.25)',  dim: 'rgba(201,168,76,0.1)'  },
  purple: { accent: '#7C6FF7', glow: 'rgba(124,111,247,0.25)', dim: 'rgba(124,111,247,0.1)' },
  pink:   { accent: '#EC4899', glow: 'rgba(236,72,153,0.25)',  dim: 'rgba(236,72,153,0.1)'  },
  green:  { accent: '#10B981', glow: 'rgba(16,185,129,0.25)',  dim: 'rgba(16,185,129,0.1)'  },
  blue:   { accent: '#38BDF8', glow: 'rgba(56,189,248,0.25)',  dim: 'rgba(56,189,248,0.1)'  },
};

function applyTheme(color) {
  const t = themes[color];
  if (!t) return;
  const r = document.documentElement;
  r.style.setProperty('--accent', t.accent);
  r.style.setProperty('--accent-glow', t.glow);
  r.style.setProperty('--accent-dim', t.dim);
  try { localStorage.setItem('accent', color); } catch(e) {}
}

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeColor, setActiveColor] = useState(() => {
    try { return localStorage.getItem('accent') || 'gold'; } catch(e) { return 'gold'; }
  });
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    applyTheme(activeColor);
  }, [activeColor]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [location]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/projects', label: 'Projects' },
    { to: '/certificates', label: 'Certificates' },
    { to: '/education', label: 'Education' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  const isActive = (to) => location.pathname === to;

  return (
    <>
      {menuOpen && <div className="nav-backdrop open" id="navBackdrop" onClick={() => setMenuOpen(false)} />}
      <nav className={`mobile-nav ${menuOpen ? 'open' : ''}`} id="mobileNav">
        <button className="mobile-close" onClick={() => setMenuOpen(false)}><i className="fas fa-xmark"></i></button>
        {navLinks.map(l => (
          <Link key={l.to} to={l.to} className={isActive(l.to) ? 'active' : ''}>{l.label}</Link>
        ))}
        <a href="/files/Vangapandu_Kundan_Resume.pdf" download
          style={{ marginTop: '20px', background: 'var(--accent)', color: '#080C14', padding: '13px 20px', borderRadius: '100px', textAlign: 'center', fontWeight: 700 }}>
          <i className="fas fa-download"></i> Download CV
        </a>
      </nav>

      <header className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <Link to="/" className="nav-logo" id="nav-logo">
          <div className="logo-avatar">VK</div>
          Vangapandu Kundan
        </Link>

        <div className="nav-links">
          {navLinks.map(l => (
            <Link key={l.to} to={l.to} className={isActive(l.to) ? 'active' : ''}>{l.label}</Link>
          ))}
        </div>

        <div className="nav-right">
          <div className="theme-menu-container" ref={dropdownRef}>
            <button className="theme-toggle-btn" id="theme-toggle-btn" aria-label="Change Accent Color"
              onClick={() => setDropdownOpen(p => !p)}>
              <i className="fas fa-palette"></i>
            </button>
            {dropdownOpen && (
              <div className="theme-dropdown" id="theme-dropdown" style={{ display: 'flex' }}>
                {Object.keys(themes).map(color => (
                  <button key={color}
                    className={`theme-opt-color ${color} ${activeColor === color ? 'active' : ''}`}
                    data-color={color} title={color}
                    onClick={() => { setActiveColor(color); setDropdownOpen(false); }} />
                ))}
              </div>
            )}
          </div>

          <a href="/files/Vangapandu_Kundan_Resume.pdf" download className="hire-btn" id="hire-btn">
            <i className="fas fa-download"></i> Download CV
          </a>
          <div className="hamburger" id="hamburger" role="button" tabIndex={0}
            onClick={() => setMenuOpen(p => !p)}
            onKeyDown={e => e.key === 'Enter' && setMenuOpen(p => !p)}>
            <span></span><span></span><span></span>
          </div>
        </div>
      </header>
    </>
  );
}
