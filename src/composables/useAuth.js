import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const SESSION_KEY = 'ticketapp_session'
const USER_KEY = 'ticketapp_user'

// Reactive state shared across components
const currentUser = ref(null)
const isAuthenticated = ref(false)

export function useAuth() {
  const router = useRouter()

  // Initialize authentication state
  const initAuth = () => {
    const session = localStorage.getItem(SESSION_KEY)
    if (session) {
      try {
        const sessionData = JSON.parse(session)
        // Check if session has expired
        if (sessionData.expires && new Date(sessionData.expires) < new Date()) {
          logout()
        } else {
          const userData = localStorage.getItem(USER_KEY)
          if (userData) {
            currentUser.value = JSON.parse(userData)
            isAuthenticated.value = true
          }
        }
      } catch (e) {
        console.error('Error loading session:', e)
      }
    }
  }

  // Login function
  const login = (email, password) => {
    // Validate inputs
    if (!email || !password) {
      return {
        success: false,
        message: 'Email and password are required'
      }
    }

    // Get stored users
    const users = getUsers()
    
    // Find user
    const user = users.find(u => u.email === email)
    
    if (!user) {
      return {
        success: false,
        message: 'Invalid email or password'
      }
    }

    // Check password
    if (user.password !== password) {
      return {
        success: false,
        message: 'Invalid email or password'
      }
    }

    // Create session
    const sessionData = {
      token: generateToken(),
      userId: user.id,
      email: user.email,
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
    }

    // Store session and user data
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData))
    localStorage.setItem(USER_KEY, JSON.stringify({
      id: user.id,
      name: user.name,
      email: user.email
    }))

    // Update reactive state
    currentUser.value = {
      id: user.id,
      name: user.name,
      email: user.email
    }
    isAuthenticated.value = true

    return {
      success: true,
      message: 'Login successful',
      user: currentUser.value
    }
  }

  // Signup function
  const signup = (userData) => {
    const { name, email, password, confirmPassword } = userData

    // Validate inputs
    if (!name || !email || !password || !confirmPassword) {
      return {
        success: false,
        message: 'All fields are required'
      }
    }

    if (password !== confirmPassword) {
      return {
        success: false,
        message: 'Passwords do not match'
      }
    }

    if (password.length < 6) {
      return {
        success: false,
        message: 'Password must be at least 6 characters'
      }
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return {
        success: false,
        message: 'Please enter a valid email address'
      }
    }

    // Get existing users
    const users = getUsers()

    // Check if email already exists
    if (users.find(u => u.email === email)) {
      return {
        success: false,
        message: 'An account with this email already exists'
      }
    }

    // Create new user
    const newUser = {
      id: generateId(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password,
      createdAt: new Date().toISOString()
    }

    // Add to users array
    users.push(newUser)
    localStorage.setItem('ticketapp_users', JSON.stringify(users))

    // Auto-login after signup
    return login(newUser.email, password)
  }

  // Logout function
  const logout = () => {
    localStorage.removeItem(SESSION_KEY)
    localStorage.removeItem(USER_KEY)
    currentUser.value = null
    isAuthenticated.value = false
    router.push({ name: 'Landing' })
  }

  // Get all users from localStorage
  const getUsers = () => {
    const usersData = localStorage.getItem('ticketapp_users')
    if (!usersData) {
      // Initialize with demo user
      const demoUsers = [
        {
          id: 'user-1',
          name: 'Demo User',
          email: 'demo@ticketflow.com',
          password: 'demo123',
          createdAt: new Date().toISOString()
        }
      ]
      localStorage.setItem('ticketapp_users', JSON.stringify(demoUsers))
      return demoUsers
    }

    try {
      return JSON.parse(usersData)
    } catch (e) {
      return []
    }
  }

  // Generate unique ID
  const generateId = () => {
    return 'user-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9)
  }

  // Generate session token
  const generateToken = () => {
    return 'token-' + Date.now() + '-' + Math.random().toString(36).substr(2, 16)
  }

  // Initialize on first use
  initAuth()

  return {
    currentUser: computed(() => currentUser.value),
    isAuthenticated: computed(() => isAuthenticated.value),
    login,
    signup,
    logout,
    initAuth
  }
}