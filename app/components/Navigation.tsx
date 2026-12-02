import { NavLink, useLocation } from '@remix-run/react';
import { useEffect, useRef, useState } from 'react';

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/education', 'Education'],
  ['/experience', 'Experience'],
  ['/projects', 'Projects'],
  ['/personal', 'Personal'],
  ['/resume', 'Resume'],
];
export default function Navigation() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const previousPath = useRef(location.pathname);
  useEffect(() => {
    if (previousPath.current !== location.pathname) {
      setOpen(false);
      document.getElementById('main-content')?.focus();
      previousPath.current = location.pathname;
    }
  }, [location.pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', outside);
    };
  }, [open]);
  return (
    <header ref={header} className="site-header">
      <nav className="page-container nav-layout" aria-label="Main navigation">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          Vraj Kothari
          <span className="brand-mark" aria-hidden="true">
            {' '}
            /{' '}
          </span>
        </NavLink>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close menu' : 'Menu'}
        </button>
        <ul id="primary-navigation" className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map(([to, label]) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                onClick={() => {
                  setOpen(false);
                  if (to === location.pathname) toggle.current?.focus();
                }}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
