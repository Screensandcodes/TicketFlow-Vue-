<template>
  <div class="tickets-container">
    <!-- Tickets Header -->
    <header class="tickets-header">
      <div class="tickets-header-circle"></div>
      <div class="container">
        <nav class="tickets-nav">
          <router-link to="/dashboard" class="tickets-brand">TicketFlow</router-link>
          <div class="tickets-nav-actions">
            <router-link to="/dashboard" class="btn btn-outline-white">
              Dashboard
            </router-link>
            <button @click="handleLogout" class="btn btn-outline-white">
              Logout
            </button>
          </div>
        </nav>
        
        <div class="tickets-title-section">
          <h1 class="tickets-title">Ticket Management</h1>
          <button @click="openCreateModal" class="btn btn-white btn-lg">
            + Create Ticket
          </button>
        </div>
      </div>
    </header>
    
    <!-- Tickets Content -->
    <div class="tickets-content">
      <div class="container">
        <!-- Quick Stats -->
        <div class="quick-stats">
          <div class="quick-stat">
            <div class="quick-stat-number">{{ totalTickets }}</div>
            <div class="quick-stat-label">Total</div>
          </div>
          <div class="quick-stat">
            <div class="quick-stat-number">{{ openTickets }}</div>
            <div class="quick-stat-label">Open</div>
          </div>
          <div class="quick-stat">
            <div class="quick-stat-number">{{ inProgressTickets }}</div>
            <div class="quick-stat-label">In Progress</div>
          </div>
          <div class="quick-stat">
            <div class="quick-stat-number">{{ closedTickets }}</div>
            <div class="quick-stat-label">Closed</div>
          </div>
        </div>
        
        <!-- Toolbar -->
        <div class="tickets-toolbar">
          <div class="toolbar-left">
            <!-- Search -->
            <div class="search-box">
              <span class="search-icon">🔍</span>
              <input 
                type="text" 
                v-model="searchTerm"
                class="form-input" 
                placeholder="Search tickets..."
                aria-label="Search tickets"
                @input="handleSearch"
              >
            </div>
            
            <!-- Filter Buttons -->
            <div class="filter-group">
              <button 
                v-for="filter in filters"
                :key="filter.value"
                :class="['filter-btn', { active: currentFilter === filter.value }]"
                @click="handleFilter(filter.value)"
              >
                {{ filter.label }}
              </button>
            </div>
          </div>
          
          <div class="toolbar-right">
            <!-- Sort Dropdown -->
            <select v-model="currentSort" class="form-select" aria-label="Sort tickets" @change="applyFilters">
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="title">Title (A-Z)</option>
              <option value="priority">Priority</option>
            </select>
          </div>
        </div>
        
        <!-- Tickets Grid -->
        <div v-if="filteredTickets.length > 0" class="tickets-grid">
          <TicketCard
            v-for="ticket in filteredTickets"
            :key="ticket.id"
            :ticket="ticket"
            @edit="openEditModal"
            @delete="confirmDelete"
          />
        </div>
        
        <!-- Empty State -->
        <div v-else class="empty-state">
          <div class="empty-state-icon">📭</div>
          <div class="empty-state-text">No tickets found</div>
          <p style="color: var(--gray-500); font-size: var(--font-size-sm); margin-bottom: var(--spacing-lg);">
            {{ currentFilter === 'all' ? 'Create your first ticket to get started' : 'No tickets match the current filter' }}
          </p>
          <button @click="openCreateModal" class="btn btn-primary">
            Create Ticket
          </button>
        </div>
      </div>
    </div>
    
    <!-- Footer -->
    <Footer />
    
    <!-- Ticket Modal -->
    <TicketModal
      :is-open="isModalOpen"
      :ticket="selectedTicket"
      @close="closeModal"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useTickets } from '@/composables/useTickets'
import { useToast } from '@/composables/useToast'
import { debounce } from '@/utils/validation'
import TicketCard from '@/components/TicketCard.vue'
import TicketModal from '@/components/TicketModal.vue'
import Footer from '@/components/Footer.vue'

const router = useRouter()
const { logout } = useAuth()
const {
  tickets,
  totalTickets,
  openTickets,
  inProgressTickets,
  closedTickets,
  createTicket,
  updateTicket,
  deleteTicket,
  getTicketById,
  filterByStatus,
  searchTickets,
  sortTickets
} = useTickets()
const { success, error } = useToast()

const isModalOpen = ref(false)
const selectedTicket = ref(null)
const searchTerm = ref('')
const currentFilter = ref('all')
const currentSort = ref('newest')

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Open', value: 'open' },
  { label: 'In Progress', value: 'in_progress' },
  { label: 'Closed', value: 'closed' }
]

const filteredTickets = computed(() => {
  let result = tickets.value
  
  // Apply search
  if (searchTerm.value) {
    result = searchTickets(searchTerm.value)
  }
  
  // Apply filter
  if (currentFilter.value !== 'all') {
    result = result.filter(t => t.status === currentFilter.value)
  }
  
  // Apply sort
  result = sortTickets(result, currentSort.value)
  
  return result
})

const openCreateModal = () => {
  selectedTicket.value = null
  isModalOpen.value = true
}

const openEditModal = (ticketId) => {
  const ticket = getTicketById(ticketId)
  if (ticket) {
    selectedTicket.value = ticket
    isModalOpen.value = true
  }
}

const closeModal = () => {
  isModalOpen.value = false
  selectedTicket.value = null
}

const handleSubmit = (formData) => {
  if (selectedTicket.value) {
    // Update existing ticket
    const result = updateTicket(selectedTicket.value.id, formData)
    if (result.success) {
      success(result.message)
      closeModal()
    } else {
      error(result.message)
    }
  } else {
    // Create new ticket
    const result = createTicket(formData)
    if (result.success) {
      success(result.message)
      closeModal()
    } else {
      error(result.message)
    }
  }
}

const confirmDelete = (ticketId) => {
  const ticket = getTicketById(ticketId)
  if (!ticket) {
    error('Ticket not found')
    return
  }
  
  if (confirm(`Are you sure you want to delete "${ticket.title}"? This action cannot be undone.`)) {
    const result = deleteTicket(ticketId)
    if (result.success) {
      success(result.message)
    } else {
      error(result.message)
    }
  }
}

const handleSearch = debounce(() => {
  // Debounced search happens automatically via computed property
}, 300)

const handleFilter = (filterValue) => {
  currentFilter.value = filterValue
}

const applyFilters = () => {
  // Filters are applied automatically via computed property
}

const handleLogout = () => {
  if (confirm('Are you sure you want to logout?')) {
    logout()
  }
}

// Keyboard shortcuts
onMounted(() => {
  const handleKeydown = (e) => {
    // Ctrl/Cmd + K to open create modal
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault()
      openCreateModal()
    }
    
    // Escape to close modal
    if (e.key === 'Escape' && isModalOpen.value) {
      closeModal()
    }
  }
  
  document.addEventListener('keydown', handleKeydown)
  
  return () => {
    document.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<style scoped>
.tickets-container {
  min-height: 100vh;
  background-color: var(--gray-50);
}

.tickets-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: var(--white);
  padding: var(--spacing-2xl) 0;
  position: relative;
  overflow: hidden;
}

.tickets-header-circle {
  position: absolute;
  width: 300px;
  height: 300px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  top: -150px;
  right: -50px;
}

.tickets-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-xl);
  position: relative;
  z-index: 10;
}

.tickets-brand {
  font-size: var(--font-size-2xl);
  font-weight: 800;
  color: var(--white);
  text-decoration: none;
}

.tickets-nav-actions {
  display: flex;
  gap: var(--spacing-md);
}

.tickets-title-section {
  position: relative;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.tickets-title {
  font-size: var(--font-size-3xl);
  font-weight: 700;
}

.tickets-content {
  padding: var(--spacing-3xl) 0;
}

.quick-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-2xl);
}

.quick-stat {
  background-color: var(--white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  text-align: center;
  box-shadow: var(--shadow-sm);
}

.quick-stat-number {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--gray-900);
}

.quick-stat-label {
  font-size: var(--font-size-xs);
  color: var(--gray-600);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: var(--spacing-xs);
}

.tickets-toolbar {
  background-color: var(--white);
  border-radius: var(--radius-xl);
  padding: var(--spacing-lg);
  box-shadow: var(--shadow-md);
  margin-bottom: var(--spacing-xl);
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
  justify-content: space-between;
  align-items: center;
}

.toolbar-left {
  display: flex;
  gap: var(--spacing-md);
  flex: 1;
  flex-wrap: wrap;
}

.toolbar-right {
  display: flex;
  gap: var(--spacing-md);
}

.search-box {
  position: relative;
  flex: 1;
  min-width: 200px;
  max-width: 400px;
}

.search-box input {
  width: 100%;
  padding-left: 2.5rem;
}

.search-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--gray-400);
}

.filter-group {
  display: flex;
  gap: var(--spacing-sm);
}

.filter-btn {
  padding: 0.5rem 1rem;
  background-color: var(--gray-100);
  color: var(--gray-700);
  border: 2px solid transparent;
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-base);
}

.filter-btn:hover {
  background-color: var(--gray-200);
}

.filter-btn.active {
  background-color: var(--primary-color);
  color: var(--white);
  border-color: var(--primary-color);
}

.tickets-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: var(--spacing-xl);
}

.empty-state {
  text-align: center;
  padding: var(--spacing-3xl) var(--spacing-xl);
  background-color: var(--white);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
}

.empty-state-icon {
  font-size: 4rem;
  margin-bottom: var(--spacing-lg);
  opacity: 0.5;
}

.empty-state-text {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--gray-900);
  margin-bottom: var(--spacing-md);
}

@media (max-width: 768px) {
  .tickets-nav {
    flex-direction: column;
    gap: var(--spacing-md);
  }
  
  .tickets-nav-actions {
    width: 100%;
    flex-direction: column;
  }
  
  .tickets-nav-actions .btn {
    width: 100%;
  }
  
  .tickets-title-section {
    flex-direction: column;
    gap: var(--spacing-md);
    text-align: center;
  }
  
  .tickets-toolbar {
    flex-direction: column;
    align-items: stretch;
  }
  
  .toolbar-left {
    flex-direction: column;
  }
  
  .toolbar-right {
    width: 100%;
  }
  
  .search-box {
    max-width: 100%;
  }
  
  .tickets-grid {
    grid-template-columns: 1fr;
  }
}
</style>

