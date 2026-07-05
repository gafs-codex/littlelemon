import React from 'react';
import { Link } from 'react-router-dom';

const ConfirmedBooking = () => (
  <section
    className="confirmed-page"
    aria-labelledby="confirmed-heading"
    role="region"
  >
    <div className="confirmed-card">
      <div className="confirmed-icon" aria-hidden="true">✓</div>

      <h1 id="confirmed-heading">Booking confirmed!</h1>
      <p>
        Thank you for your reservation at Little Lemon. We've sent a confirmation
        to your email address. We look forward to seeing you!
      </p>

      <div className="confirmed-details" role="note" aria-label="What to expect next">
        <h2>What happens next?</h2>
        <ul>
          <li>Check your inbox for a confirmation email with your booking reference.</li>
          <li>We'll send a reminder 24 hours before your reservation.</li>
          <li>Need to change or cancel? Call us on <a href="tel:+13125550123">+1 (312) 555-0123</a>.</li>
        </ul>
      </div>

      <div className="confirmed-actions">
        <Link to="/" className="btn-primary">
          Back to home
        </Link>
        <Link to="/booking" className="btn-secondary">
          Make another booking
        </Link>
      </div>
    </div>
  </section>
);

export default ConfirmedBooking;
