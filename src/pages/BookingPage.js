import React from 'react';
import BookingForm from '../components/BookingForm';

const BookingPage = ({ availableTimes, dispatch, submitForm }) => (
  <section className="booking-page" aria-labelledby="booking-heading">
    <div className="booking-container">
      <div className="booking-intro">
        <h1 id="booking-heading">Reserve a Table</h1>
        <p>
          Book your table at Little Lemon and experience the warmth of the
          Mediterranean in the heart of Chicago. We look forward to welcoming you.
        </p>
        <div className="booking-info" role="note" aria-label="Booking information">
          <div className="info-item">
            <span aria-hidden="true">🕔</span>
            <div>
              <strong>Opening hours</strong>
              <span>Mon – Fri: 5 PM – 10 PM</span>
              <span>Sat – Sun: 4 PM – 11 PM</span>
            </div>
          </div>
          <div className="info-item">
            <span aria-hidden="true">📍</span>
            <div>
              <strong>Location</strong>
              <span>742 N. Michigan Ave</span>
              <span>Chicago, IL 60611</span>
            </div>
          </div>
          <div className="info-item">
            <span aria-hidden="true">📞</span>
            <div>
              <strong>Phone</strong>
              <a href="tel:+13125550123">+1 (312) 555-0123</a>
            </div>
          </div>
        </div>
      </div>

      <div className="booking-form-wrapper">
        <BookingForm
          availableTimes={availableTimes}
          dispatch={dispatch}
          submitForm={submitForm}
        />
      </div>
    </div>
  </section>
);

export default BookingPage;
