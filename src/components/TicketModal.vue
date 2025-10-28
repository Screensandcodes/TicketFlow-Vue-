<template>
  <transition name="modal">
    <div v-if="isOpen" class="modal" @click="handleBackdropClick">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2 class="modal-title">{{ isEditing ? 'Edit Ticket' : 'Create Ticket' }}</h2>
          <button class="modal-close" @click="$emit('close')" aria-label="Close modal">
            &times;
          </button>
        </div>
        
        <form @submit.prevent="handleSubmit" class="modal-body" novalidate>
          <!-- Title -->
          <div class="form-group">
            <label for="ticketTitle" class="form-label required">Title</label>
            <input 
              type="text" 
              id="ticketTitle" 
              v-model="formData.title"
              class="form-input" 
              :class="{ error: errors.title }"
              placeholder="Brief description of the issue"
              required
              minlength="3"
              maxlength="100"
              @blur="validateTitle"
              @input="clearError('title')"
            >
            <div class="form-help">3-100 characters</div>
            <div v-if="errors.title" class="form-error">{{ errors.title }}</div>
          </div>
          
          <!-- Description -->
          <div class="form-group">
            <label for="ticketDescription" class="form-label">Description</label>
            <textarea 
              id="ticketDescription" 
              v-model="formData.description"
              class="form-textarea" 
              :class="{ error: errors.description }"
              placeholder="Detailed description of the issue (optional)"
              maxlength="1000"
              rows="5"
              @blur="validateDescription"
              @input="clearError('description')"
            ></textarea>
            <div class="form-help">Maximum 1000 characters</div>
            <div v-if="errors.description" class="form-error">{{ errors.description }}</div>
          </div>
          
          <!-- Status -->
          <div class="form-group">
            <label for="ticketStatus" class="form-label required">Status</label>
            <select 
              id="ticketStatus" 
              v-model="formData.status"
              class="form-select" 
              :class="{ error: errors.status }"
              required
              @blur="validateStatus"
              @change="clearError('status')"
            >
              <option value="">Select status...</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>
            <div v-if="errors.status" class="form-error">{{ errors.status }}</div>
          </div>
          
          <!-- Priority -->
          <div class="form-group">
            <label for="ticketPriority" class="form-label">Priority</label>
            <select 
              id="ticketPriority" 
              v-model="formData.priority"
              class="form-select"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </form>
        
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" @click="$emit('close')">
            Cancel
          </button>
          <button 
            type="submit" 
            class="btn btn-primary" 
            @click="handleSubmit"
            :disabled="isLoading"
          >
            {{ isLoading ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update Ticket' : 'Create Ticket') }}
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  ticket: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close', 'submit'])

const isEditing = ref(false)
const isLoading = ref(false)

const formData = reactive({
  title: '',
  description: '',
  status: '',
  priority: 'medium'
})

const errors = reactive({
  title: '',
  description: '',
  status: ''
})

// Define resetForm function BEFORE watch statements
const resetForm = () => {
  formData.title = ''
  formData.description = ''
  formData.status = ''
  formData.priority = 'medium'
  errors.title = ''
  errors.description = ''
  errors.status = ''
}

// Watch for ticket prop changes
watch(() => props.ticket, (newTicket) => {
  if (newTicket) {
    isEditing.value = true
    formData.title = newTicket.title
    formData.description = newTicket.description || ''
    formData.status = newTicket.status
    formData.priority = newTicket.priority || 'medium'
  } else {
    isEditing.value = false
    resetForm()
  }
}, { immediate: true })

// Watch for modal close to reset form
watch(() => props.isOpen, (isOpen) => {
  if (!isOpen && !props.ticket) {
    resetForm()
  }
})

const validateTitle = () => {
  if (!formData.title) {
    errors.title = 'Title is required'
    return false
  } else if (formData.title.length < 3) {
    errors.title = 'Title must be at least 3 characters'
    return false
  } else if (formData.title.length > 100) {
    errors.title = 'Title must not exceed 100 characters'
    return false
  }
  errors.title = ''
  return true
}

const validateDescription = () => {
  if (formData.description && formData.description.length > 1000) {
    errors.description = 'Description must not exceed 1000 characters'
    return false
  }
  errors.description = ''
  return true
}

const validateStatus = () => {
  if (!formData.status) {
    errors.status = 'Status is required'
    return false
  }
  const validStatuses = ['open', 'in_progress', 'closed']
  if (!validStatuses.includes(formData.status)) {
    errors.status = 'Invalid status selected'
    return false
  }
  errors.status = ''
  return true
}

const clearError = (field) => {
  errors[field] = ''
}


const handleSubmit = () => {
  // Validate all fields
  const isTitleValid = validateTitle()
  const isDescriptionValid = validateDescription()
  const isStatusValid = validateStatus()
  
  if (!isTitleValid || !isDescriptionValid || !isStatusValid) {
    return
  }
  
  isLoading.value = true
  
  // Emit submit event with form data
  setTimeout(() => {
    emit('submit', { ...formData })
    isLoading.value = false
  }, 500)
}

const handleBackdropClick = () => {
  emit('close')
}
</script>

<style scoped>
.modal {
  display: flex;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-lg);
}

.modal-content {
  background-color: var(--white);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  padding: var(--spacing-xl);
  border-bottom: 1px solid var(--gray-200);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--gray-900);
}

.modal-close {
  background: none;
  border: none;
  font-size: var(--font-size-2xl);
  color: var(--gray-400);
  cursor: pointer;
  padding: 0;
  line-height: 1;
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
}

.modal-close:hover {
  background-color: var(--gray-100);
  color: var(--gray-600);
}

.modal-body {
  padding: var(--spacing-xl);
}

.modal-footer {
  padding: var(--spacing-xl);
  border-top: 1px solid var(--gray-200);
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-md);
}

/* Modal animations */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-content,
.modal-leave-active .modal-content {
  transition: transform 0.3s ease;
}

.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  transform: translateY(-50px);
}
</style>