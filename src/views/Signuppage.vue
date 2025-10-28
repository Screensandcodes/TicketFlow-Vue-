<template>
  <div class="auth-container">
    <!-- Decorative circles -->
    <div class="auth-circle-1"></div>
    <div class="auth-circle-2"></div>
    
    <div style="width: 100%; max-width: 450px; position: relative; z-index: 10;">
      <router-link to="/landing" class="back-link">Back to Home</router-link>
      
      <div class="auth-box">
        <div class="auth-header">
          <router-link to="/landing" class="auth-logo">TicketFlow</router-link>
          <h1 class="auth-title">Create Your Account</h1>
          <p class="auth-subtitle">Get started with your free account today</p>
        </div>
        
        <form @submit.prevent="handleSignup" class="auth-form" novalidate>
          <!-- Name Field -->
          <div class="form-group">
            <label for="name" class="form-label required">Full Name</label>
            <input 
              type="text" 
              id="name" 
              v-model="formData.name"
              class="form-input" 
              :class="{ error: errors.name }"
              placeholder="John Doe"
              required
              minlength="2"
              maxlength="50"
              autocomplete="name"
              @blur="validateName"
              @input="clearError('name')"
            >
            <div v-if="errors.name" class="form-error">{{ errors.name }}</div>
          </div>
          
          <!-- Email Field -->
          <div class="form-group">
            <label for="email" class="form-label required">Email Address</label>
            <input 
              type="email" 
              id="email" 
              v-model="formData.email"
              class="form-input" 
              :class="{ error: errors.email }"
              placeholder="you@example.com"
              required
              autocomplete="email"
              @blur="validateEmail"
              @input="clearError('email')"
            >
            <div v-if="errors.email" class="form-error">{{ errors.email }}</div>
          </div>
          
          <!-- Password Field -->
          <div class="form-group">
            <label for="password" class="form-label required">Password</label>
            <div class="password-toggle">
              <input 
                :type="showPassword ? 'text' : 'password'"
                id="password" 
                v-model="formData.password"
                class="form-input" 
                :class="{ error: errors.password }"
                placeholder="Create a strong password"
                required
                minlength="6"
                autocomplete="new-password"
                @blur="validatePassword"
                @input="updatePasswordStrength"
              >
              <button 
                type="button" 
                class="password-toggle-btn" 
                @click="showPassword = !showPassword"
                aria-label="Toggle password visibility"
              >
                {{ showPassword ? '🙈' : '👁️' }}
              </button>
            </div>
            <div class="password-strength">
              <div 
                class="password-strength-bar" 
                :class="passwordStrengthClass"
              ></div>
            </div>
            <div class="password-strength-text">
              Password strength: {{ passwordStrengthText }}
            </div>
            <div v-if="errors.password" class="form-error">{{ errors.password }}</div>
          </div>
          
          <!-- Confirm Password Field -->
          <div class="form-group">
            <label for="confirmPassword" class="form-label required">Confirm Password</label>
            <div class="password-toggle">
              <input 
                :type="showConfirmPassword ? 'text' : 'password'"
                id="confirmPassword" 
                v-model="formData.confirmPassword"
                class="form-input" 
                :class="{ error: errors.confirmPassword }"
                placeholder="Re-enter your password"
                required
                minlength="6"
                autocomplete="new-password"
                @blur="validateConfirmPassword"
                @input="clearError('confirmPassword')"
              >
              <button 
                type="button" 
                class="password-toggle-btn" 
                @click="showConfirmPassword = !showConfirmPassword"
                aria-label="Toggle confirm password visibility"
              >
                {{ showConfirmPassword ? '🙈' : '👁️' }}
              </button>
            </div>
            <div v-if="errors.confirmPassword" class="form-error">{{ errors.confirmPassword }}</div>
          </div>
          
          <!-- Terms Checkbox -->
          <div class="terms-checkbox">
            <label class="checkbox-label">
              <input type="checkbox" v-model="formData.terms" required>
              <span>
                I agree to the <a href="#" target="_blank">Terms of Service</a> 
                and <a href="#" target="_blank">Privacy Policy</a>
              </span>
            </label>
            <div v-if="errors.terms" class="form-error">{{ errors.terms }}</div>
          </div>
          
          <!-- Submit Button -->
          <button type="submit" class="btn btn-primary" style="width: 100%;" :disabled="isLoading">
            {{ isLoading ? 'Creating account...' : 'Create Account' }}
          </button>
        </form>
        
        <div class="auth-footer">
          <p class="auth-footer-text">
            Already have an account? 
            <router-link to="/auth/login" class="auth-footer-link">Sign in</router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'
import { isValidEmail, calculatePasswordStrength } from '@/utils/validation'

const router = useRouter()
const { signup } = useAuth()
const { success, error } = useToast()

const formData = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  terms: false
})

const errors = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  terms: ''
})

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const isLoading = ref(false)
const passwordStrength = ref('none')

const passwordStrengthClass = computed(() => {
  return passwordStrength.value
})

const passwordStrengthText = computed(() => {
  const texts = {
    none: 'None',
    weak: 'Weak',
    medium: 'Medium',
    strong: 'Strong'
  }
  return texts[passwordStrength.value] || 'None'
})

const updatePasswordStrength = () => {
  clearError('password')
  passwordStrength.value = calculatePasswordStrength(formData.password)
}

const validateName = () => {
  if (!formData.name) {
    errors.name = 'Full name is required'
    return false
  } else if (formData.name.length < 2) {
    errors.name = 'Name must be at least 2 characters'
    return false
  }
  errors.name = ''
  return true
}

const validateEmail = () => {
  if (!formData.email) {
    errors.email = 'Email is required'
    return false
  } else if (!isValidEmail(formData.email)) {
    errors.email = 'Please enter a valid email address'
    return false
  }
  errors.email = ''
  return true
}

const validatePassword = () => {
  if (!formData.password) {
    errors.password = 'Password is required'
    return false
  } else if (formData.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
    return false
  }
  errors.password = ''
  return true
}

const validateConfirmPassword = () => {
  if (!formData.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password'
    return false
  } else if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match'
    return false
  }
  errors.confirmPassword = ''
  return true
}

const validateTerms = () => {
  if (!formData.terms) {
    errors.terms = 'You must agree to the Terms of Service'
    return false
  }
  errors.terms = ''
  return true
}

const clearError = (field) => {
  errors[field] = ''
}

const handleSignup = async () => {
  // Validate all fields
  const isNameValid = validateName()
  const isEmailValid = validateEmail()
  const isPasswordValid = validatePassword()
  const isConfirmPasswordValid = validateConfirmPassword()
  const areTermsValid = validateTerms()
  
  if (!isNameValid || !isEmailValid || !isPasswordValid || !isConfirmPasswordValid || !areTermsValid) {
    return
  }
  
  isLoading.value = true
  
  // Simulate network delay
  setTimeout(() => {
    const result = signup({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      confirmPassword: formData.confirmPassword
    })
    
    isLoading.value = false
    
    if (result.success) {
      success('Account created successfully! Redirecting...')
      
      // Redirect after short delay
      setTimeout(() => {
        router.push({ name: 'Dashboard' })
      }, 1500)
    } else {
      error(result.message)
    }
  }, 800)
}
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: var(--spacing-xl) var(--spacing-lg);
  position: relative;
  overflow: hidden;
}

.auth-circle-1 {
  position: absolute;
  width: 400px;
  height: 400px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  top: -200px;
  right: -100px;
}

.auth-circle-2 {
  position: absolute;
  width: 300px;
  height: 300px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 50%;
  bottom: -150px;
  left: -100px;
}

.auth-box {
  background-color: var(--white);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  padding: var(--spacing-3xl);
  width: 100%;
  max-width: 450px;
  position: relative;
  z-index: 10;
}

.auth-header {
  text-align: center;
  margin-bottom: var(--spacing-2xl);
}

.auth-logo {
  font-size: var(--font-size-2xl);
  font-weight: 800;
  color: var(--primary-color);
  text-decoration: none;
  display: inline-block;
  margin-bottom: var(--spacing-md);
}

.auth-title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--gray-900);
  margin-bottom: var(--spacing-sm);
}

.auth-subtitle {
  color: var(--gray-600);
  font-size: var(--font-size-base);
}

.auth-form {
  margin-bottom: var(--spacing-xl);
}

.auth-footer {
  text-align: center;
  padding-top: var(--spacing-lg);
  border-top: 1px solid var(--gray-200);
}

.auth-footer-text {
  color: var(--gray-600);
  font-size: var(--font-size-sm);
  margin-bottom: var(--spacing-sm);
}

.auth-footer-link {
  color: var(--primary-color);
  text-decoration: none;
  font-weight: 600;
}

.auth-footer-link:hover {
  text-decoration: underline;
}

.back-link {
  display: inline-flex;
  align-items: center;
  color: var(--white);
  text-decoration: none;
  font-weight: 500;
  margin-bottom: var(--spacing-lg);
  transition: all var(--transition-base);
  position: relative;
  z-index: 10;
}

.back-link:hover {
  transform: translateX(-5px);
}

.back-link::before {
  content: "←";
  margin-right: var(--spacing-sm);
}

.password-toggle {
  position: relative;
}

.password-toggle-btn {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: var(--gray-500);
  cursor: pointer;
  padding: var(--spacing-sm);
  font-size: var(--font-size-lg);
}

.password-toggle-btn:hover {
  color: var(--gray-700);
}

.password-strength {
  margin-top: var(--spacing-sm);
  height: 4px;
  background-color: var(--gray-200);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.password-strength-bar {
  height: 100%;
  width: 0;
  transition: all var(--transition-base);
}

.password-strength-bar.weak {
  width: 33%;
  background-color: var(--error);
}

.password-strength-bar.medium {
  width: 66%;
  background-color: var(--warning);
}

.password-strength-bar.strong {
  width: 100%;
  background-color: var(--success);
}

.password-strength-text {
  font-size: var(--font-size-xs);
  margin-top: var(--spacing-xs);
  color: var(--gray-600);
}

.terms-checkbox {
  margin-bottom: var(--spacing-lg);
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-sm);
  font-size: var(--font-size-sm);
  color: var(--gray-700);
  cursor: pointer;
  line-height: 1.5;
}

.checkbox-label input[type="checkbox"] {
  margin-top: 0.25rem;
  cursor: pointer;
}

.checkbox-label a {
  color: var(--primary-color);
  text-decoration: none;
}

.checkbox-label a:hover {
  text-decoration: underline;
}

@media (max-width: 480px) {
  .auth-box {
    padding: var(--spacing-xl);
  }
  
  .auth-title {
    font-size: var(--font-size-xl);
  }
}
</style>