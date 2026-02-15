/**
 * Email validation
 * @param {String} email
 * @returns {Boolean}
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Phone validation
 * @param {String} phone
 * @returns {Boolean}
 */
export const isValidPhone = (phone) => {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone.replace(/\D/g, ""));
};

/**
 * Roll number validation (alphanumeric)
 * @param {String} rollNumber
 * @returns {Boolean}
 */
export const isValidRollNumber = (rollNumber) => {
  return /^[A-Z0-9]+$/i.test(rollNumber) && rollNumber.length > 0;
};

/**
 * Password validation (minimum 6 characters)
 * @param {String} password
 * @returns {Boolean}
 */
export const isValidPassword = (password) => {
  return password && password.length >= 6;
};

/**
 * Name validation
 * @param {String} name
 * @returns {Boolean}
 */
export const isValidName = (name) => {
  return name && name.trim().length >= 2 && name.length <= 100;
};

/**
 * Validate MongoDB ObjectId
 * @param {String} id
 * @returns {Boolean}
 */
export const isValidObjectId = (id) => {
  return /^[0-9a-fA-F]{24}$/.test(id);
};

/**
 * Validate date format (YYYY-MM-DD)
 * @param {String} date
 * @returns {Boolean}
 */
export const isValidDate = (date) => {
  return !isNaN(new Date(date).getTime());
};
