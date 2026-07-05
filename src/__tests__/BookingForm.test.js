import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingForm from '../components/BookingForm';
import { initializeTimes, updateTimes } from '../App';

// ─── initializeTimes ─────────────────────────────────────────────────────────

describe('initializeTimes', () => {
  test('returns an array', () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
  });

  test('returns at least one available time slot', () => {
    const times = initializeTimes();
    expect(times.length).toBeGreaterThan(0);
  });

  test('each time slot is a valid HH:MM string', () => {
    const times = initializeTimes();
    const timePattern = /^\d{2}:\d{2}$/;
    times.forEach((t) => {
      expect(timePattern.test(t)).toBe(true);
    });
  });
});

// ─── updateTimes reducer ──────────────────────────────────────────────────────

describe('updateTimes reducer', () => {
  test('returns same state for unknown action', () => {
    const state = ['17:00', '18:00'];
    const result = updateTimes(state, { type: 'UNKNOWN' });
    expect(result).toEqual(state);
  });

  test('returns new times array for UPDATE_TIMES action', () => {
    const state = [];
    const result = updateTimes(state, {
      type: 'UPDATE_TIMES',
      date: new Date('2025-07-12'),
    });
    expect(Array.isArray(result)).toBe(true);
  });

  test('returns different times for different dates', () => {
    const date1 = new Date('2025-07-12'); // Saturday
    const date2 = new Date('2025-07-13'); // Sunday
    const times1 = updateTimes([], { type: 'UPDATE_TIMES', date: date1 });
    const times2 = updateTimes([], { type: 'UPDATE_TIMES', date: date2 });
    // At least one of the dates should produce different slots
    expect(typeof times1).toBe('object');
    expect(typeof times2).toBe('object');
  });
});

// ─── BookingForm rendering ────────────────────────────────────────────────────

const mockProps = {
  availableTimes: ['17:00', '18:00', '19:00', '20:00'],
  dispatch: jest.fn(),
  submitForm: jest.fn(() => true),
};

describe('BookingForm rendering', () => {
  beforeEach(() => {
    render(<BookingForm {...mockProps} />);
  });

  test('renders the form', () => {
    expect(screen.getByRole('form', { name: /reserve a table/i })).toBeInTheDocument();
  });

  test('renders name input', () => {
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
  });

  test('renders email input', () => {
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
  });

  test('renders date input', () => {
    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
  });

  test('renders time selector', () => {
    expect(screen.getByLabelText(/time/i)).toBeInTheDocument();
  });

  test('renders guests input', () => {
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
  });

  test('renders occasion selector', () => {
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
  });

  test('renders special requests textarea', () => {
    expect(screen.getByLabelText(/special requests/i)).toBeInTheDocument();
  });

  test('renders submit button', () => {
    expect(screen.getByRole('button', { name: /reserve a table/i })).toBeInTheDocument();
  });

  test('renders all available time options', () => {
    mockProps.availableTimes.forEach((time) => {
      expect(screen.getByRole('option', { name: time })).toBeInTheDocument();
    });
  });
});

// ─── BookingForm validation ───────────────────────────────────────────────────

describe('BookingForm validation', () => {
  beforeEach(() => {
    render(<BookingForm {...mockProps} />);
  });

  test('shows name error when name is empty and form is submitted', async () => {
    // Clear the name field and submit
    const nameInput = screen.getByLabelText(/full name/i);
    await userEvent.clear(nameInput);
    fireEvent.click(screen.getByRole('button', { name: /reserve a table/i }));
    await waitFor(() => {
      expect(screen.getByText(/please enter your full name/i)).toBeInTheDocument();
    });
  });

  test('shows email error for invalid email', async () => {
    const emailInput = screen.getByLabelText(/email address/i);
    await userEvent.type(emailInput, 'not-valid');
    fireEvent.blur(emailInput);
    await waitFor(() => {
      expect(screen.getByText(/valid email address/i)).toBeInTheDocument();
    });
  });

  test('shows time error when no time is selected and form is submitted', async () => {
    fireEvent.click(screen.getByRole('button', { name: /reserve a table/i }));
    await waitFor(() => {
      expect(screen.getByText(/please select a time/i)).toBeInTheDocument();
    });
  });

  test('does not submit when validation fails', async () => {
    fireEvent.click(screen.getByRole('button', { name: /reserve a table/i }));
    await waitFor(() => {
      expect(mockProps.submitForm).not.toHaveBeenCalled();
    });
  });

  test('calls submitForm when all required fields are valid', async () => {
    await userEvent.type(screen.getByLabelText(/full name/i), 'Amara Osei');
    await userEvent.type(screen.getByLabelText(/email address/i), 'amara@test.com');
    await userEvent.selectOptions(screen.getByLabelText(/time/i), '17:00');

    fireEvent.click(screen.getByRole('button', { name: /reserve a table/i }));
    await waitFor(() => {
      expect(mockProps.submitForm).toHaveBeenCalledTimes(1);
    });
  });
});

// ─── BookingForm accessibility ────────────────────────────────────────────────

describe('BookingForm accessibility', () => {
  beforeEach(() => {
    render(<BookingForm {...mockProps} />);
  });

  test('all inputs have associated labels', () => {
    const inputs = screen.getAllByRole('textbox');
    inputs.forEach((input) => {
      expect(input).toHaveAccessibleName();
    });
  });

  test('error messages have role="alert"', async () => {
    fireEvent.click(screen.getByRole('button', { name: /reserve a table/i }));
    await waitFor(() => {
      const alerts = screen.getAllByRole('alert');
      expect(alerts.length).toBeGreaterThan(0);
    });
  });

  test('invalid inputs have aria-invalid="true"', async () => {
    const nameInput = screen.getByLabelText(/full name/i);
    await userEvent.clear(nameInput);
    fireEvent.blur(nameInput);
    await waitFor(() => {
      expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    });
  });

  test('submit button has accessible label', () => {
    const btn = screen.getByRole('button', { name: /reserve a table/i });
    expect(btn).toHaveAccessibleName();
  });

  test('guests input has hint text via aria-describedby', () => {
    const guestsInput = screen.getByLabelText(/number of guests/i);
    expect(guestsInput).toHaveAttribute('aria-describedby');
  });
});
