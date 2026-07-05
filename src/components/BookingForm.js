import React, { useState } from 'react';

const occasions = ['Birthday', 'Anniversary', 'Business Meal', 'Date Night', 'Other'];

const validate = (fields) => {
  const errors = {};

  if (!fields.date) {
    errors.date = 'Please select a date.';
  } else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(fields.date) < today) {
      errors.date = 'Date must be today or in the future.';
    }
  }

  if (!fields.time) {
    errors.time = 'Please select a time.';
  }

  if (!fields.guests || fields.guests < 1 || fields.guests > 10) {
    errors.guests = 'Number of guests must be between 1 and 10.';
  }

  if (!fields.name || fields.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!fields.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  return errors;
};

const BookingForm = ({ availableTimes, dispatch, submitForm }) => {
  const today = new Date().toISOString().split('T')[0];

  const [fields, setFields] = useState({
    date: today,
    time: '',
    guests: 2,
    occasion: '',
    name: '',
    email: '',
    requests: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...fields, [name]: value };
    setFields(updated);

    // Re-dispatch to update available times when date changes
    if (name === 'date') {
      dispatch({ type: 'UPDATE_TIMES', date: new Date(value) });
    }

    // Live-validate touched fields
    if (touched[name]) {
      setErrors(validate(updated));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate(fields));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mark all fields as touched
    const allTouched = Object.keys(fields).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTouched(allTouched);

    const validationErrors = validate(fields);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      // Move focus to the first error field
      const firstErrorKey = Object.keys(validationErrors)[0];
      document.getElementById(firstErrorKey)?.focus();
      return;
    }

    const success = submitForm(fields);
    if (success) {
      window.location.href = '/confirmed';
    }
  };

  const fieldError = (name) =>
    touched[name] && errors[name] ? (
      <span
        id={`${name}-error`}
        className="form-error"
        role="alert"
        aria-live="polite"
      >
        {errors[name]}
      </span>
    ) : null;

  const ariaProps = (name) => ({
    'aria-describedby': touched[name] && errors[name] ? `${name}-error` : undefined,
    'aria-invalid': touched[name] && !!errors[name],
  });

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Reserve a table at Little Lemon"
    >
      {/* Name */}
      <div className="form-group">
        <label htmlFor="name">
          Full name <span aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          type="text"
          name="name"
          value={fields.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="e.g. Amara Osei"
          autoComplete="name"
          required
          className={touched.name && errors.name ? 'input-error' : ''}
          {...ariaProps('name')}
        />
        {fieldError('name')}
      </div>

      {/* Email */}
      <div className="form-group">
        <label htmlFor="email">
          Email address <span aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          type="email"
          name="email"
          value={fields.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="e.g. amara@email.com"
          autoComplete="email"
          required
          className={touched.email && errors.email ? 'input-error' : ''}
          {...ariaProps('email')}
        />
        {fieldError('email')}
      </div>

      {/* Date & Time row */}
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="date">
            Date <span aria-hidden="true">*</span>
          </label>
          <input
            id="date"
            type="date"
            name="date"
            value={fields.date}
            min={today}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            className={touched.date && errors.date ? 'input-error' : ''}
            {...ariaProps('date')}
          />
          {fieldError('date')}
        </div>

        <div className="form-group">
          <label htmlFor="time">
            Time <span aria-hidden="true">*</span>
          </label>
          <select
            id="time"
            name="time"
            value={fields.time}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            className={touched.time && errors.time ? 'input-error' : ''}
            {...ariaProps('time')}
          >
            <option value="" disabled>Select a time</option>
            {availableTimes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {fieldError('time')}
        </div>
      </div>

      {/* Guests & Occasion row */}
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="guests">
            Number of guests <span aria-hidden="true">*</span>
          </label>
          <input
            id="guests"
            type="number"
            name="guests"
            value={fields.guests}
            min="1"
            max="10"
            onChange={handleChange}
            onBlur={handleBlur}
            required
            aria-describedby="guests-hint guests-error"
            className={touched.guests && errors.guests ? 'input-error' : ''}
          />
          <span id="guests-hint" className="form-hint">Between 1 and 10 guests</span>
          {fieldError('guests')}
        </div>

        <div className="form-group">
          <label htmlFor="occasion">Occasion (optional)</label>
          <select
            id="occasion"
            name="occasion"
            value={fields.occasion}
            onChange={handleChange}
          >
            <option value="">Select occasion</option>
            {occasions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Special requests */}
      <div className="form-group">
        <label htmlFor="requests">Special requests (optional)</label>
        <textarea
          id="requests"
          name="requests"
          value={fields.requests}
          onChange={handleChange}
          rows="3"
          placeholder="Dietary needs, accessibility requirements, high chair, etc."
          aria-describedby="requests-hint"
        />
        <span id="requests-hint" className="form-hint">
          Let us know anything that would make your visit more comfortable.
        </span>
      </div>

      <p className="form-required-note" aria-label="Required fields are marked with an asterisk">
        <span aria-hidden="true">*</span> Required fields
      </p>

      <button
        type="submit"
        className="btn-primary btn-block"
        aria-label="Submit your table reservation"
      >
        Reserve a table
      </button>
    </form>
  );
};

export default BookingForm;
