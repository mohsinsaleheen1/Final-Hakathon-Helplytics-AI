export const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const required = (value) => value && value.toString().trim().length > 0;

export const validateRequestForm = (data) => {
  const errors = {};
  if (!required(data.title)) errors.title = 'Title is required.';
  if (!required(data.description)) errors.description = 'Description is required.';
  if (!required(data.category)) errors.category = 'Category is required.';
  if (!required(data.urgency)) errors.urgency = 'Urgency is required.';
  return errors;
};
