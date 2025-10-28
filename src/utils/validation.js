/**
 * Validation and Utility Functions
 */

// Validate email format
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Sanitize HTML to prevent XSS
export function sanitizeHtml(str) {
  const div = document.createElement('div')
  div.textContent = str
  return div.innerHTML
}

// Format date for display
export function formatDate(date) {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// Format date and time for display
export function formatDateTime(date) {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// Format status for display
export function formatStatus(status) {
  const statusMap = {
    'open': 'Open',
    'in_progress': 'In Progress',
    'closed': 'Closed'
  }
  return statusMap[status] || status
}

// Get status class for styling
export function getStatusClass(status) {
  return `status-${status}`
}

// Calculate password strength
export function calculatePasswordStrength(password) {
  let strength = 0
  
  if (password.length >= 6) strength++
  if (password.length >= 10) strength++
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++
  if (/\d/.test(password)) strength++
  if (/[^a-zA-Z\d]/.test(password)) strength++
  
  if (strength === 0) return 'none'
  if (strength <= 2) return 'weak'
  if (strength <= 4) return 'medium'
  return 'strong'
}

// Debounce function
export function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Format field name for display
export function formatFieldName(fieldName) {
  return fieldName
    .replace(/([A-Z])/g, ' $1')
    .replace(/[_-]/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase())
    .trim()
}

// Validate form field
export function validateField(field, value) {
  const fieldName = field.name || field
  const isRequired = field.required

  // Check if required field is empty
  if (isRequired && !value) {
    return {
      valid: false,
      message: `${formatFieldName(fieldName)} is required`
    }
  }

  // Email validation
  if (field.type === 'email' && value) {
    if (!isValidEmail(value)) {
      return {
        valid: false,
        message: 'Please enter a valid email address'
      }
    }
  }

  // Min length validation
  if (field.minLength && value && value.length < field.minLength) {
    return {
      valid: false,
      message: `${formatFieldName(fieldName)} must be at least ${field.minLength} characters`
    }
  }

  // Max length validation
  if (field.maxLength && value && value.length > field.maxLength) {
    return {
      valid: false,
      message: `${formatFieldName(fieldName)} must not exceed ${field.maxLength} characters`
    }
  }

  return { valid: true, message: '' }
}