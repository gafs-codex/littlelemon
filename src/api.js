// Simulates fetching available times from an API based on selected date
export const fetchAPI = (date) => {
  const allTimes = ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
  if (!date) return allTimes;
  // Use the day-of-week as a seed so different dates return different availability
  const seed = new Date(date).getDay();
  return allTimes.filter((_, index) => (index + seed) % 3 !== 0);
};

// Simulates submitting a booking form to an API
export const submitAPI = (formData) => {
  console.log('Booking submitted:', formData);
  return true; // Returns true on success
};
