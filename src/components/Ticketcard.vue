<template>
  <div class="ticket-card">
    <div class="ticket-header">
      <h3 class="ticket-title">{{ ticket.title }}</h3>
      <div class="ticket-badges">
        <span :class="['status-badge', `status-${ticket.status}`]">
          {{ formatStatus(ticket.status) }}
        </span>
        <span class="priority-badge" :style="{ color: priorityColor }">
          {{ (ticket.priority || 'medium').toUpperCase() }}
        </span>
      </div>
    </div>
    
    <p v-if="ticket.description" class="ticket-description">
      {{ truncatedDescription }}
    </p>
    
    <div class="ticket-meta">
      <span class="ticket-date">
        Created: {{ formatDate(ticket.createdAt) }}
      </span>
      <span v-if="ticket.updatedAt !== ticket.createdAt" class="ticket-date">
        Updated: {{ formatDate(ticket.updatedAt) }}
      </span>
    </div>
    
    <div class="ticket-actions">
      <button @click="$emit('edit', ticket.id)" class="btn btn-secondary btn-sm">
        Edit
      </button>
      <button @click="$emit('delete', ticket.id)" class="btn btn-danger btn-sm">
        Delete
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { formatStatus, formatDate } from '@/utils/validation'

const props = defineProps({
  ticket: {
    type: Object,
    required: true
  }
})

defineEmits(['edit', 'delete'])

const priorityColors = {
  low: 'var(--gray-500)',
  medium: 'var(--warning)',
  high: 'var(--error)'
}

const priorityColor = computed(() => {
  return priorityColors[props.ticket.priority] || priorityColors.medium
})

const truncatedDescription = computed(() => {
  if (!props.ticket.description) return ''
  return props.ticket.description.length > 150
    ? props.ticket.description.substring(0, 150) + '...'
    : props.ticket.description
})
</script>

<style scoped>
.ticket-card {
  background-color: var(--white);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base);
  border-left: 4px solid var(--primary-color);
}

.ticket-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.ticket-header {
  margin-bottom: var(--spacing-md);
}

.ticket-title {
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--gray-900);
  margin-bottom: var(--spacing-sm);
  line-height: 1.4;
}

.ticket-badges {
  display: flex;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}

.priority-badge {
  font-size: var(--font-size-xs);
  font-weight: 700;
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-sm);
  background-color: var(--gray-100);
}

.ticket-description {
  color: var(--gray-600);
  line-height: 1.6;
  margin-bottom: var(--spacing-md);
  font-size: var(--font-size-sm);
}

.ticket-meta {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  padding-top: var(--spacing-md);
  margin-bottom: var(--spacing-md);
  border-top: 1px solid var(--gray-200);
}

.ticket-date {
  font-size: var(--font-size-xs);
  color: var(--gray-500);
}

.ticket-actions {
  display: flex;
  gap: var(--spacing-sm);
}
</style>