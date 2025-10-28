<template>
  <div id="app">
    <!-- Toast Container -->
    <ToastContainer />
    
    <!-- Router View - All pages render here -->
    <RouterView />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import ToastContainer from '@/components/ToastContainer.vue'
</script>

<style>
/* Global app styles are in main.css */
#app {
  min-height: 100vh;
}
</style>