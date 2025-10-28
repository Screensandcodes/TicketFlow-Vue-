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
          <h1 class="auth-title">Welcome Back</h1>
          <p class="auth-subtitle">Sign in to your account to continue</p>
        </div>
        
        <form @submit.prevent="handleLogin" class="auth-form" novalidate>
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
                placeholder="Enter your password"
                required
                minlength="6"
                autocomplete="current-password"
                @blur="validatePassword"
                @input="clearError('password')"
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
            <div v-if="errors.password" class="form-error">{{ errors.password }}</div>
          </div>
          
          <!-- Remember Me & Forgot Password -->
          <div class="remember-forgot">
            <label class="checkbox-label">
              <input type="checkbox" v-model="formData.remember">
              <span>Remember me</span>
            </label>
            <a href="#" class="forgot-link">Forgot password?</a>
          </div>
          
          <!-- Submit Button -->
          <button type="submit" class="btn btn-primary" style="width: 100%;" :disabled="isLoading">
            {{ isLoading ? 'Signing in...' : 'Sign In' }}
          </button>
        </form>
        
        <div class="auth-footer">
          <p class="auth-footer-text">
            Don't have an account? 
            <router-link to="/auth/signup" class="auth-footer-link">Sign up for free</router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'
import { isValidEmail } from '@/utils/validation'

const router = useRouter()
const { login } = useAuth()
const { success, error } = useToast()

const formData = reactive({
  email: '',
  password: '',
  remember: false
})

const errors = reactive({
  email: '',
  password: ''
})

const showPassword = ref(false)
const isLoading = ref(false)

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

const clearError = (field) => {
  errors[field] = ''
}

const handleLogin = async () => {
  // Validate all fields
  const isEmailValid = validateEmail()
  const isPasswordValid = validatePassword()
  
  if (!isEmailValid || !isPasswordValid) {
    return
  }
  
  isLoading.value = true
  
  // Simulate network delay
  setTimeout(() => {
    const result = login(formData.email, formData.password)
    
    isLoading.value = false
    
    if (result.success) {
      success('Login successful! Redirecting to dashboard...')
      
      // Redirect after short delay
      setTimeout(() => {
        const redirectUrl = sessionStorage.getItem('redirectAfterLogin')
        if (redirectUrl) {
          sessionStorage.removeItem('redirectAfterLogin')
          router.push(redirectUrl)
        } else {
          router.push({ name: 'Dashboard' })
        }
      }, 1000)
    } else {
      error(result.message)
    }
  }, 500)
}

onMounted(() => {
  // Show demo credentials hint
  setTimeout(() => {
    useToast().info('Demo credentials: demo@ticketflow.com / demo123', 8000)
  }, 2000)
})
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

.remember-forgot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-lg);
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: var(--font-size-sm);
  color: var(--gray-700);
  cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
  cursor: pointer;
}

.forgot-link {
  color: var(--primary-color);
  text-decoration: none;
  font-size: var(--font-size-sm);
  font-weight: 500;
}

.forgot-link:hover {
  text-decoration: underline;
}

@media (max-width: 480px) {
  .auth-box {
    padding: var(--spacing-xl);
  }
  
  .auth-title {
    font-size: var(--font-size-xl);
  }
  
  .remember-forgot {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-sm);
  }
}
</style>