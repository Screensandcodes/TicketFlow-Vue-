import { ref, computed } from 'vue'
import { useAuth } from './useAuth'

const STORAGE_KEY = 'ticketapp_tickets'
const tickets = ref([])

export function useTickets() {
  const { currentUser } = useAuth()

  // Load all tickets
  const loadTickets = () => {
    const ticketsData = localStorage.getItem(STORAGE_KEY)
    if (ticketsData) {
      try {
        tickets.value = JSON.parse(ticketsData)
      } catch (e) {
        console.error('Error parsing tickets:', e)
        tickets.value = []
      }
    } else {
      tickets.value = []
    }
  }

  // Save tickets to localStorage
  const saveTickets = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets.value))
      return true
    } catch (e) {
      console.error('Error saving tickets:', e)
      return false
    }
  }

  // Create new ticket
  const createTicket = (ticketData) => {
    // Validate ticket data
    const validation = validateTicket(ticketData)
    if (!validation.valid) {
      return {
        success: false,
        message: validation.message
      }
    }

    if (!currentUser.value) {
      return {
        success: false,
        message: 'User not authenticated'
      }
    }

    // Create ticket object
    const ticket = {
      id: generateId('ticket'),
      title: ticketData.title.trim(),
      description: ticketData.description ? ticketData.description.trim() : '',
      status: ticketData.status,
      priority: ticketData.priority || 'medium',
      createdBy: currentUser.value.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // Add to tickets array
    tickets.value.push(ticket)

    // Save to localStorage
    if (saveTickets()) {
      return {
        success: true,
        message: 'Ticket created successfully',
        ticket
      }
    } else {
      return {
        success: false,
        message: 'Failed to save ticket'
      }
    }
  }

  // Get ticket by ID
  const getTicketById = (ticketId) => {
    return tickets.value.find(t => t.id === ticketId) || null
  }

  // Update existing ticket
  const updateTicket = (ticketId, updatedData) => {
    // Validate ticket data
    const validation = validateTicket(updatedData)
    if (!validation.valid) {
      return {
        success: false,
        message: validation.message
      }
    }

    const ticketIndex = tickets.value.findIndex(t => t.id === ticketId)

    if (ticketIndex === -1) {
      return {
        success: false,
        message: 'Ticket not found'
      }
    }

    // Update ticket
    tickets.value[ticketIndex] = {
      ...tickets.value[ticketIndex],
      title: updatedData.title.trim(),
      description: updatedData.description ? updatedData.description.trim() : '',
      status: updatedData.status,
      priority: updatedData.priority || tickets.value[ticketIndex].priority,
      updatedAt: new Date().toISOString()
    }

    // Save to localStorage
    if (saveTickets()) {
      return {
        success: true,
        message: 'Ticket updated successfully',
        ticket: tickets.value[ticketIndex]
      }
    } else {
      return {
        success: false,
        message: 'Failed to update ticket'
      }
    }
  }

  // Delete ticket
  const deleteTicket = (ticketId) => {
    const ticketIndex = tickets.value.findIndex(t => t.id === ticketId)

    if (ticketIndex === -1) {
      return {
        success: false,
        message: 'Ticket not found'
      }
    }

    // Remove ticket
    tickets.value.splice(ticketIndex, 1)

    // Save to localStorage
    if (saveTickets()) {
      return {
        success: true,
        message: 'Ticket deleted successfully'
      }
    } else {
      return {
        success: false,
        message: 'Failed to delete ticket'
      }
    }
  }

  // Validate ticket data
  const validateTicket = (ticketData) => {
    // Validate title
    if (!ticketData.title || !ticketData.title.trim()) {
      return {
        valid: false,
        message: 'Title is required'
      }
    }

    if (ticketData.title.trim().length < 3) {
      return {
        valid: false,
        message: 'Title must be at least 3 characters'
      }
    }

    if (ticketData.title.trim().length > 100) {
      return {
        valid: false,
        message: 'Title must not exceed 100 characters'
      }
    }

    // Validate status
    if (!ticketData.status) {
      return {
        valid: false,
        message: 'Status is required'
      }
    }

    const validStatuses = ['open', 'in_progress', 'closed']
    if (!validStatuses.includes(ticketData.status)) {
      return {
        valid: false,
        message: 'Status must be one of: open, in_progress, closed'
      }
    }

    // Validate description (optional, but check length if provided)
    if (ticketData.description && ticketData.description.length > 1000) {
      return {
        valid: false,
        message: 'Description must not exceed 1000 characters'
      }
    }

    // Validate priority (optional)
    if (ticketData.priority) {
      const validPriorities = ['low', 'medium', 'high']
      if (!validPriorities.includes(ticketData.priority)) {
        return {
          valid: false,
          message: 'Priority must be one of: low, medium, high'
        }
      }
    }

    return { valid: true }
  }

  // Filter tickets by status
  const filterByStatus = (status) => {
    if (status === 'all') {
      return tickets.value
    }
    return tickets.value.filter(t => t.status === status)
  }

  // Search tickets
  const searchTickets = (searchTerm) => {
    if (!searchTerm || !searchTerm.trim()) {
      return tickets.value
    }

    const term = searchTerm.toLowerCase().trim()
    return tickets.value.filter(ticket => {
      return ticket.title.toLowerCase().includes(term) ||
             (ticket.description && ticket.description.toLowerCase().includes(term))
    })
  }

  // Sort tickets
  const sortTickets = (ticketsToSort, sortBy) => {
    const sorted = [...ticketsToSort]

    switch (sortBy) {
      case 'newest':
        return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      case 'oldest':
        return sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
      case 'title':
        return sorted.sort((a, b) => a.title.localeCompare(b.title))
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 }
        return sorted.sort((a, b) => {
          const priorityA = priorityOrder[a.priority] || 0
          const priorityB = priorityOrder[b.priority] || 0
          return priorityB - priorityA
        })
      default:
        return sorted
    }
  }

  // Generate unique ID
  const generateId = (prefix = 'id') => {
    return prefix + '-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9)
  }

  // Computed statistics
  const totalTickets = computed(() => tickets.value.length)
  const openTickets = computed(() => tickets.value.filter(t => t.status === 'open').length)
  const inProgressTickets = computed(() => tickets.value.filter(t => t.status === 'in_progress').length)
  const closedTickets = computed(() => tickets.value.filter(t => t.status === 'closed').length)

  // Initialize tickets on first use
  loadTickets()

  return {
    tickets: computed(() => tickets.value),
    totalTickets,
    openTickets,
    inProgressTickets,
    closedTickets,
    loadTickets,
    createTicket,
    getTicketById,
    updateTicket,
    deleteTicket,
    filterByStatus,
    searchTickets,
    sortTickets,
    validateTicket
  }
}