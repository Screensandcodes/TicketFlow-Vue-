<template>
  <div class="error-container">
    <div class="error-circle-1"></div>
    <div class="error-circle-2"></div>
    
    <div class="error-content">
      <div class="error-code">404</div>
      <h1 class="error-title">Page Not Found</h1>
      <p class="error-message">
        Oops! The page you're looking for doesn't exist. 
        It might have been moved or deleted.
      </p>
      <div class="error-actions">
        <router-link to="/landing" class="btn btn-white btn-lg">
          Go to Home
        </router-link>
        <router-link to="/dashboard" class="btn btn-outline-white btn-lg">
          Go to Dashboard
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
// No script needed for this simple component
</script>

<style scoped>
.error-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: var(--spacing-xl);
  position: relative;
  overflow: hidden;
}

.error-circle-1 {
  position: absolute;
  width: 400px;
  height: 400px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  top: -200px;
  right: -100px;
}

.error-circle-2 {
  position: absolute;
  width: 300px;
  height: 300px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 50%;
  bottom: -150px;
  left: -100px;
}

.error-content {
  text-align: center;
  color: var(--white);
  position: relative;
  z-index: 10;
  max-width: 600px;
}

.error-code {
  font-size: 8rem;
  font-weight: 800;
  line-height: 1;
  margin-bottom: var(--spacing-lg);
  opacity: 0.9;
}

.error-title {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  margin-bottom: var(--spacing-md);
}

.error-message {
  font-size: var(--font-size-lg);
  margin-bottom: var(--spacing-2xl);
  opacity: 0.9;
  line-height: 1.6;
}

.error-actions {
  display: flex;
  gap: var(--spacing-md);
  justify-content: center;
  flex-wrap: wrap;
}

.btn-white {
  background-color: var(--white);
  color: var(--primary-color);
  border-color: var(--white);
}

.btn-white:hover {
  background-color: var(--gray-100);
  transform: translateY(-2px);
}

.btn-outline-white {
  background-color: transparent;
  color: var(--white);
  border-color: var(--white);
}

.btn-outline-white:hover {
  background-color: var(--white);
  color: var(--primary-color);
}

@media (max-width: 768px) {
  .error-code {
    font-size: 6rem;
  }
  
  .error-title {
    font-size: var(--font-size-2xl);
  }
  
  .error-actions {
    flex-direction: column;
    width: 100%;
  }
  
  .error-actions .btn {
    width: 100%;
  }
}
</style>