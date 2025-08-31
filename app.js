// DOM elements
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const passwordToggle = document.getElementById('passwordToggle');
const toast = document.getElementById('toast');

// Email validation regex (basic)
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;

// Initialize app
function init() {
  setupEventListeners();
}

// Event listeners
function setupEventListeners() {
  // Form submission
  loginForm.addEventListener('submit', handleFormSubmit);
  
  // Password toggle
  passwordToggle.addEventListener('click', togglePasswordVisibility);
  
  // Input validation on blur
  emailInput.addEventListener('blur', validateEmail);
  passwordInput.addEventListener('blur', validatePassword);
  
  // Clear errors on input
  emailInput.addEventListener('input', () => clearError('email'));
  passwordInput.addEventListener('input', () => clearError('password'));
}

// Form submission handler
function handleFormSubmit(e) {
  e.preventDefault();
  
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  
  if (isEmailValid && isPasswordValid) {
    showToast('Demo form — No real login attempted. This is for demonstration purposes only.', 'info');
    
    // Reset form after showing message
    setTimeout(() => {
      loginForm.reset();
    }, 1000);
  }
}

// Email/phone validation
function validateEmail() {
  const value = emailInput.value.trim();
  const errorElement = document.getElementById('email-error');
  
  if (!value) {
    showError('email', 'Email or phone number is required');
    return false;
  }
  
  // Check if it's a valid email or phone number
  const isValidEmail = emailRegex.test(value);
  const isValidPhone = phoneRegex.test(value.replace(/\s/g, ''));
  
  if (!isValidEmail && !isValidPhone) {
    showError('email', 'Please enter a valid email or phone number');
    return false;
  }
  
  clearError('email');
  return true;
}

// Password validation
function validatePassword() {
  const value = passwordInput.value;
  
  if (!value) {
    showError('password', 'Password is required');
    return false;
  }
  
  if (value.length < 6) {
    showError('password', 'Password must be at least 6 characters');
    return false;
  }
  
  clearError('password');
  return true;
}

// Show error message
function showError(field, message) {
  const input = document.getElementById(field);
  const errorElement = document.getElementById(${field}-error);
  
  input.setAttribute('aria-invalid', 'true');
  errorElement.textContent = message;
  errorElement.setAttribute('aria-live', 'polite');
}

// Clear error message
function clearError(field) {
  const input = document.getElementById(field);
  const errorElement = document.getElementById(${field}-error);
  
  input.removeAttribute('aria-invalid');
  errorElement.textContent = '';
  errorElement.removeAttribute('aria-live');
}

// Toggle password visibility
function togglePasswordVisibility() {
  const isPassword = passwordInput.type === 'password';
  const toggleText = passwordToggle.querySelector('.password-toggle-text');
  
  if (isPassword) {
    passwordInput.type = 'text';
    toggleText.textContent = 'Hide';
    passwordToggle.setAttribute('aria-label', 'Hide password');
  } else {
    passwordInput.type = 'password';
    toggleText.textContent = 'Show';
    passwordToggle.setAttribute('aria-label', 'Show password');
  }
  
  // Keep focus on input
  passwordInput.focus();
}

// Toast notification system
function showToast(message, type = 'info') {
  toast.textContent = message;
  toast.className = toast ${type};
  
  // Show toast
  toast.classList.add('show');
  
  // Hide after 5 seconds
  setTimeout(() => {
    hideToast();
  }, 5000);
}

function hideToast() {
  toast.classList.remove('show');
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Handle keyboard navigation improvements
document.addEventListener('keydown', (e) => {
  // ESC key closes toast
  if (e.key === 'Escape') {
    hideToast();
  }
  
  // Enter key on password toggle
  if (e.key === 'Enter' && e.target === passwordToggle) {
    e.preventDefault();
    togglePasswordVisibility();
  }
});

// Prevent form submission on Create Account button
document.querySelector('.btn--create-account').addEventListener('click', (e) => {
  e.preventDefault();
  showToast('Create Account feature would open registration form in a real application.', 'info');
});

// Handle forgotten password link
document.querySelector('.forgotten-password').addEventListener('click', (e) => {
  e.preventDefault();
  showToast('Password recovery would be handled here in a real application.', 'info');
});