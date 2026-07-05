import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="footer" role="contentinfo">
    <div className="footer-container">
      <div className="footer-logo">
        <span className="logo-lemon" aria-hidden="true">🍋</span>
        <span className="logo-text">Little Lemon</span>
        <p>Chicago's favourite Mediterranean restaurant since 1995.</p>
      </div>

      <nav aria-label="Footer navigation — Doormat">
        <h3>Doormat Navigation</h3>
        <ul role="list">
          <li><Link to="/">Home</Link></li>
          <li><a href="/#about">About</a></li>
          <li><a href="/#menu">Menu</a></li>
          <li><Link to="/booking">Reservations</Link></li>
          <li><a href="/#order">Order Online</a></li>
          <li><a href="/#login">Login</a></li>
        </ul>
      </nav>

      <address>
        <h3>Contact</h3>
        <ul role="list">
          <li><a href="tel:+13125550123">+1 (312) 555-0123</a></li>
          <li><a href="mailto:hello@littlelemon.com">hello@littlelemon.com</a></li>
          <li>742 N. Michigan Ave, Chicago, IL</li>
        </ul>
      </address>

      <nav aria-label="Footer social media links">
        <h3>Social Media Links</h3>
        <ul role="list">
          <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a></li>
          <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a></li>
        </ul>
      </nav>
    </div>
    <p className="footer-copy">© {new Date().getFullYear()} Little Lemon. All rights reserved.</p>
  </footer>
);

export default Footer;
