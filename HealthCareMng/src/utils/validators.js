// Check if empty
export const isEmpty = (value) => {
  return !value || value.trim() === "";
};

// Validate email format
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Validate phone number (10-digit Indian)
export const isValidPhone = (phone) => {
  const regex = /^[0-9]{10}$/;
  return regex.test(phone);
};

// Validate age (0–120)
export const isValidAge = (age) => {
  return age >= 0 && age <= 120;
};

// Validate password strength
export const isStrongPassword = (password) => {
  // Minimum 6 chars
  return password && password.length >= 6;
};

// Validate appointment date (no past dates)
export const isValidFutureDate = (date) => {
  const today = new Date();
  const selected = new Date(date);
  today.setHours(0, 0, 0, 0);
  selected.setHours(0, 0, 0, 0);

  return selected >= today;
};
