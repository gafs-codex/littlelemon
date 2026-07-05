import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav-header">
      <div className="nav-container">
        {/* Logo */}
        <Link to="/" aria-label="Little Lemon - Go to homepage">
          <div className="nav-logo">
            <span className="logo-lemon" aria-hidden="true">🍋</span>
            <span className="logo-text">Little Lemon</span>
          </div>
        </Link>

        {/* Mobile hamburger */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation links */}
        <nav
          id="nav-menu"
          className={`nav-links ${menuOpen ? 'open' : ''}`}
          aria-label="Main navigation"
        >
          <ul role="list">
            <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
            <li><a href="/#about" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="/#menu" onClick={() => setMenuOpen(false)}>Menu</a></li>
            <li>
              <Link
                to="/booking"
                className="nav-reserve"
                onClick={() => setMenuOpen(false)}
              >
                Reservations
              </Link>
            </li>
            <li><a href="/#order" onClick={() => setMenuOpen(false)}>Order Online</a></li>
            <li><a href="/#login" onClick={() => setMenuOpen(false)}>Login</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Nav;
