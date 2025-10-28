import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '@/views/LandingPage.vue'
import LoginPage from '@/views/LoginPage.vue'
import SignupPage from '@/views/SignupPage.vue'
import DashboardPage from '@/views/DashboardPage.vue'
import TicketsPage from '@/views/TicketsPage.vue'
import NotFoundPage from '@/views/NotFoundPage.vue'

const routes = [
  {
    path: '/',
    redirect: '/landing'
  },
  {
    path: '/landing',
    name: 'Landing',
    component: LandingPage,
    meta: { requiresAuth: false }
  },
  {
    path: '/auth/login',
    name: 'Login',
    component: LoginPage,
    meta: { requiresAuth: false }
  },
  {
    path: '/auth/signup',
    name: 'Signup',
    component: SignupPage,
    meta: { requiresAuth: false }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: DashboardPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/tickets',
    name: 'Tickets',
    component: TicketsPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFoundPage
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guard for protected routes
router.beforeEach((to, from, next) => {
  const isAuthenticated = checkAuth()
  
  if (to.meta.requiresAuth && !isAuthenticated) {
    // Store the intended destination
    sessionStorage.setItem('redirectAfterLogin', to.fullPath)
    // Redirect to login
    next({ name: 'Login' })
  } else if ((to.name === 'Login' || to.name === 'Signup') && isAuthenticated) {
    // If already logged in, redirect to dashboard
    next({ name: 'Dashboard' })
  } else {
    next()
  }
})

// Check if user is authenticated
function checkAuth() {
  const session = localStorage.getItem('ticketapp_session')
  if (!session) return false
  
  try {
    const sessionData = JSON.parse(session)
    // Check if session has expired
    if (sessionData.expires && new Date(sessionData.expires) < new Date()) {
      localStorage.removeItem('ticketapp_session')
      localStorage.removeItem('ticketapp_user')
      return false
    }
    return true
  } catch (e) {
    return false
  }
}

export default router