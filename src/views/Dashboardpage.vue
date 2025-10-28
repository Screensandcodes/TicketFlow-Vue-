<template>
  <div class="dashboard-container">
    <!-- Dashboard Header -->
    <header class="dashboard-header">
      <div class="dashboard-header-circle"></div>
      <div class="container">
        <nav class="dashboard-nav">
          <router-link to="/dashboard" class="dashboard-brand">TicketFlow</router-link>
          <div class="dashboard-actions">
            <router-link to="/tickets" class="btn btn-white">
              View Tickets
            </router-link>
            <button @click="handleLogout" class="btn btn-logout">
              Logout
            </button>
          </div>
        </nav>
        
        <div class="dashboard-welcome">
          <h1 class="welcome-title">Welcome back, {{ currentUser?.name || 'User' }}!</h1>
          <p class="welcome-subtitle">Here's what's happening with your tickets today</p>
        </div>
      </div>
    </header>
    
    <!-- Dashboard Content -->
    <div class="dashboard-content">
      <div class="container">
        <!-- Statistics Grid -->
        <div class="stats-grid">
          <!-- Total Tickets -->
          <div class="stat-card">
            <div class="stat-header">
              <span class="stat-label">Total Tickets</span>
              <div class="stat-icon icon-total">📊</div>
            </div>
            <div class="stat-number">{{ totalTickets }}</div>
            <div class="stat-footer">All time tickets created</div>
          </div>
          
          <!-- Open Tickets -->
          <div class="stat-card stat-open">
            <div class="stat-header">
              <span class="stat-label">Open Tickets</span>
              <div class="stat-icon icon-open">🟢</div>
            </div>
            <div class="stat-number">{{ openTickets }}</div>
            <div class="stat-footer">Awaiting attention</div>
          </div>
          
          <!-- In Progress Tickets -->
          <div class="stat-card stat-in-progress">
            <div class="stat-header">
              <span class="stat-label">In Progress</span>
              <div class="stat-icon icon-in-progress">🟡</div>
            </div>
            <div class="stat-number">{{ inProgressTickets }}</div>
            <div class="stat-footer">Currently being worked on</div>
          </div>
          
          <!-- Resolved Tickets -->
          <div class="stat-card stat-closed">
            <div class="stat-header">
              <span class="stat-label">Resolved</span>
              <div class="stat-icon icon-closed">⚫</div>
            </div>
            <div class="stat-number">{{ closedTickets }}</div>
            <div class="stat-footer">Successfully resolved</div>
          </div>
        </div>
        
        <!-- Quick Actions -->
        <section class="quick-actions">
          <h2 class="section-title">Quick Actions</h2>
          <div class="actions-grid">
            <router-link to="/tickets" class="action-card">
              <div class="action-icon">🎫</div>
              <div class="action-content">
                <div class="action-title">View All Tickets</div>
                <div class="action-description">Browse and manage all your support tickets</div>
              </div>
            </router-link>
            
            <router-link to="/tickets?action=create" class="action-card">
              <div class="action-icon">➕</div>
              <div class="action-content">
                <div class="action-title">Create New Ticket</div>
                <div class="action-description">Submit a new support request</div>
              </div>
            </router-link>
            
            <router-link to="/tickets?filter=open" class="action-card">
              <div class="action-icon">🔍</div>
              <div class="action-content">
                <div class="action-title">Filter Tickets</div>
                <div class="action-description">Search and filter by status or priority</div>
              </div>
            </router-link>
          </div>
        </section>
        
        <!-- Recent Activity -->
        <section class="recent-activity">
          <div class="activity-header">
            <h2 class="section-title" style="margin-bottom: 0;">Recent Activity</h2>
            <router-link to="/tickets" class="btn btn-secondary btn-sm">View All</router-link>
          </div>
          <ul class="activity-list" v-if="recentTickets.length > 0">
            <li v-for="ticket in recentTickets" :key="ticket.id" class="activity-item">
              <div class="activity-content">
                <strong>{{ ticket.title }}</strong> 
                - Status: <span :class="['status-badge', `status-${ticket.status}`]">
                  {{ formatStatus(ticket.status) }}
                </span>
              </div>
              <div class="activity-time">
                {{ formatDateTime(ticket.updatedAt) }}
              </div>
            </li>
          </ul>
          <div v-else class="empty-state">
            <div class="empty-state-icon">📭</div>
            <div class="empty-state-text">No recent activity</div>
            <p style="color: var(--gray-500); font-size: var(--font-size-sm);">
              Create your first ticket to get started
            </p>
          </div>
        </section>
      </div>
    </div>
    
    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useTickets } from '@/composables/useTickets'
import { formatStatus, formatDateTime } from '@/utils/validation'
import Footer from '@/components/Footer.vue'

const router = useRouter()
const { currentUser, logout } = useAuth()
const { tickets, totalTickets, openTickets, inProgressTickets, closedTickets } = useTickets()

const recentTickets = computed(() => {
  return [...tickets.value]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 5)
})

const handleLogout = () => {
  if (confirm('Are you sure you want to logout?')) {
    logout()
  }
}
</script>

<style scoped>
.dashboard-container {
  min-height: 100vh;
  background-color: var(--gray-50);
}

.dashboard-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: var(--white);
  padding: var(--spacing-2xl) 0;
  position: relative;
  overflow: hidden;
}

.dashboard-header-circle {
  position: absolute;
  width: 300px;
  height: 300px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  top: -150px;
  right: -50px;
}

.dashboard-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-xl);
  position: relative;
  z-index: 10;
}

.dashboard-brand {
  font-size: var(--font-size-2xl);
  font-weight: 800;
  color: var(--white);
  text-decoration: none;
}

.dashboard-actions {
  display: flex;
  gap: var(--spacing-md);
  align-items: center;
}

.btn-logout {
  background-color: rgba(255, 255, 255, 0.2);
  color: var(--white);
  border: 2px solid var(--white);
}

.btn-logout:hover {
  background-color: var(--white);
  color: var(--primary-color);
}

.dashboard-welcome {
  position: relative;
  z-index: 10;
}

.welcome-title {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  margin-bottom: var(--spacing-sm);
}

.welcome-subtitle {
  font-size: var(--font-size-lg);
  opacity: 0.9;
}

.dashboard-content {
  padding: var(--spacing-3xl) 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-xl);
  margin-bottom: var(--spacing-3xl);
}

.stat-card {
  background-color: var(--white);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base);
  border-left: 4px solid var(--primary-color);
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.stat-card.stat-open {
  border-left-color: var(--status-open);
}

.stat-card.stat-in-progress {
  border-left-color: var(--status-in-progress);
}

.stat-card.stat-closed {
  border-left-color: var(--status-closed);
}

.stat-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--spacing-md);
}

.stat-label {
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--gray-600);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stat-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.stat-icon.icon-total {
  background-color: rgba(79, 70, 229, 0.1);
}

.stat-icon.icon-open {
  background-color: var(--status-open-bg);
}

.stat-icon.icon-in-progress {
  background-color: var(--status-in-progress-bg);
}

.stat-icon.icon-closed {
  background-color: var(--status-closed-bg);
}

.stat-number {
  font-size: var(--font-size-4xl);
  font-weight: 800;
  color: var(--gray-900);
  line-height: 1;
}

.stat-footer {
  margin-top: var(--spacing-md);
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--gray-200);
  font-size: var(--font-size-sm);
  color: var(--gray-600);
}

.quick-actions {
  margin-bottom: var(--spacing-3xl);
}

.section-title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--gray-900);
  margin-bottom: var(--spacing-lg);
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-lg);
}

.action-card {
  background-color: var(--white);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base);
  text-decoration: none;
  color: inherit;
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
}

.action-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.action-icon {
  width: 60px;
  height: 60px;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
  color: var(--white);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  flex-shrink: 0;
}

.action-content {
  flex: 1;
}

.action-title {
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--gray-900);
  margin-bottom: var(--spacing-xs);
}

.action-description {
  font-size: var(--font-size-sm);
  color: var(--gray-600);
}

.recent-activity {
  background-color: var(--white);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-md);
}

.activity-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-lg);
}

.activity-list {
  list-style: none;
}

.activity-item {
  padding: var(--spacing-md) 0;
  border-bottom: 1px solid var(--gray-200);
}

.activity-item:last-child {
  border-bottom: none;
}

.activity-content {
  font-size: var(--font-size-sm);
  color: var(--gray-700);
  margin-bottom: var(--spacing-xs);
}

.activity-time {
  font-size: var(--font-size-xs);
  color: var(--gray-500);
}

.empty-state {
  text-align: center;
  padding: var(--spacing-3xl) var(--spacing-xl);
  color: var(--gray-500);
}

.empty-state-icon {
  font-size: 4rem;
  margin-bottom: var(--spacing-lg);
  opacity: 0.5;
}

.empty-state-text {
  font-size: var(--font-size-lg);
  margin-bottom: var(--spacing-md);
}

@media (max-width: 768px) {
  .dashboard-nav {
    flex-direction: column;
    gap: var(--spacing-md);
    text-align: center;
  }
  
  .dashboard-actions {
    width: 100%;
    flex-direction: column;
  }
  
  .dashboard-actions .btn {
    width: 100%;
  }
  
  .welcome-title {
    font-size: var(--font-size-2xl);
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .actions-grid {
    grid-template-columns: 1fr;
  }
}
</style>