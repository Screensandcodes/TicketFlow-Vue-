<template>
  <div class="landing-page">
    <!-- Hero Section with Wave -->
    <section class="hero-section">
      <!-- Decorative Circles -->
      <div class="hero-circle-1"></div>
      <div class="hero-circle-2"></div>
      
      <!-- Navigation -->
      <nav class="navbar">
        <div class="container">
          <div class="navbar-content">
            <router-link to="/landing" class="navbar-brand">TicketFlow</router-link>
            <div class="navbar-actions">
              <router-link to="/auth/login" class="btn btn-outline-white">Login</router-link>
              <router-link to="/auth/signup" class="btn btn-white">Get Started</router-link>
            </div>
          </div>
        </div>
      </nav>
      
      <!-- Hero Content -->
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">
            Streamline Your Support with Smart Ticket Management
          </h1>
          <p class="hero-subtitle">
            Manage customer support tickets efficiently with our intuitive platform. 
            Track, prioritize, and resolve issues faster than ever before.
          </p>
          <div class="hero-cta">
            <router-link to="/auth/signup" class="btn btn-white btn-lg">
              Get Started Free
            </router-link>
            <router-link to="/auth/login" class="btn btn-outline-white btn-lg">
              Login to Dashboard
            </router-link>
          </div>
        </div>
      </div>
      
      <!-- Wavy Background -->
      <div class="hero-wave">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="#ffffff" fill-opacity="1" d="M0,96L48,112C96,128,192,160,288,165.3C384,171,480,149,576,154.7C672,160,768,192,864,197.3C960,203,1056,181,1152,165.3C1248,149,1344,139,1392,133.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Everything You Need to Manage Tickets</h2>
          <p class="section-subtitle">
            Powerful features designed to make support ticket management effortless
          </p>
        </div>
        
        <div class="features-grid">
          <!-- Feature 1 -->
          <div class="feature-box">
            <div class="feature-icon">📋</div>
            <h3 class="feature-title">Easy Ticket Creation</h3>
            <p class="feature-description">
              Create and organize tickets with just a few clicks. Add descriptions, 
              set priorities, and track status updates seamlessly.
            </p>
          </div>
          
          <!-- Feature 2 -->
          <div class="feature-box">
            <div class="feature-icon">🎯</div>
            <h3 class="feature-title">Smart Status Tracking</h3>
            <p class="feature-description">
              Monitor ticket progress from open to in-progress to closed. 
              Visual indicators keep your team aligned on priorities.
            </p>
          </div>
          
          <!-- Feature 3 -->
          <div class="feature-box">
            <div class="feature-icon">⚡</div>
            <h3 class="feature-title">Real-time Updates</h3>
            <p class="feature-description">
              Get instant notifications on ticket changes. Stay informed 
              and respond faster to critical issues.
            </p>
          </div>
          
          <!-- Feature 4 -->
          <div class="feature-box">
            <div class="feature-icon">📊</div>
            <h3 class="feature-title">Insightful Dashboard</h3>
            <p class="feature-description">
              View key metrics at a glance. Track open tickets, resolved issues, 
              and team performance with beautiful visualizations.
            </p>
          </div>
          
          <!-- Feature 5 -->
          <div class="feature-box">
            <div class="feature-icon">🔒</div>
            <h3 class="feature-title">Secure & Private</h3>
            <p class="feature-description">
              Your data is protected with enterprise-grade security. 
              Role-based access ensures information stays confidential.
            </p>
          </div>
          
          <!-- Feature 6 -->
          <div class="feature-box">
            <div class="feature-icon">📱</div>
            <h3 class="feature-title">Mobile Responsive</h3>
            <p class="feature-description">
              Manage tickets from anywhere, on any device. Our responsive 
              design works perfectly on desktop, tablet, and mobile.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section">
      <div class="stats-circle"></div>
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Trusted by Teams Worldwide</h2>
          <p class="section-subtitle">
            Join thousands of teams managing their support efficiently
          </p>
        </div>
        
        <div class="stats-grid">
          <div class="stat-box">
            <div class="stat-number">10K+</div>
            <div class="stat-label">Active Users</div>
          </div>
          
          <div class="stat-box">
            <div class="stat-number">50K+</div>
            <div class="stat-label">Tickets Resolved</div>
          </div>
          
          <div class="stat-box">
            <div class="stat-number">99.9%</div>
            <div class="stat-label">Uptime</div>
          </div>
          
          <div class="stat-box">
            <div class="stat-number">24/7</div>
            <div class="stat-label">Support Available</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-box">
          <h2 class="cta-title">Ready to Transform Your Support?</h2>
          <p class="cta-description">
            Join thousands of teams already using TicketFlow to deliver 
            exceptional customer support. Get started in minutes.
          </p>
          <div class="cta-buttons">
            <router-link to="/auth/signup" class="btn btn-primary btn-lg">
              Create Free Account
            </router-link>
            <router-link to="/auth/login" class="btn btn-secondary btn-lg">
              Sign In
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import Footer from '@/components/Footer.vue'

onMounted(() => {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute('href'))
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }
    })
  })

  // Add animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1'
        entry.target.style.transform = 'translateY(0)'
      }
    })
  }, observerOptions)

  // Observe feature boxes
  document.querySelectorAll('.feature-box').forEach((box, index) => {
    box.style.opacity = '0'
    box.style.transform = 'translateY(30px)'
    box.style.transition = `all 0.6s ease ${index * 0.1}s`
    observer.observe(box)
  })
})
</script>

<style scoped>
/* Landing Page Specific Styles */
.hero-section {
  position: relative;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: var(--white);
  padding: 6rem 0 8rem;
  overflow: hidden;
}

.hero-content {
  position: relative;
  z-index: 10;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  font-size: var(--font-size-5xl);
  font-weight: 800;
  margin-bottom: var(--spacing-lg);
  line-height: 1.2;
}

.hero-subtitle {
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-2xl);
  opacity: 0.95;
  line-height: 1.6;
}

.hero-cta {
  display: flex;
  gap: var(--spacing-lg);
  justify-content: center;
  flex-wrap: wrap;
}

.hero-wave {
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 150px;
  z-index: 5;
}

.hero-wave svg {
  width: 100%;
  height: 100%;
  display: block;
}

.hero-circle-1 {
  position: absolute;
  width: 500px;
  height: 500px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  top: -250px;
  right: -100px;
  z-index: 1;
}

.hero-circle-2 {
  position: absolute;
  width: 300px;
  height: 300px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 50%;
  bottom: 50px;
  left: -50px;
  z-index: 1;
}

.navbar {
  position: relative;
  z-index: 20;
  padding: var(--spacing-lg) 0;
}

.navbar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar-brand {
  font-size: var(--font-size-2xl);
  font-weight: 800;
  color: var(--white);
  text-decoration: none;
}

.navbar-actions {
  display: flex;
  gap: var(--spacing-md);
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

.features-section {
  padding: var(--spacing-3xl) 0;
  background-color: var(--white);
  position: relative;
}

.section-header {
  text-align: center;
  margin-bottom: var(--spacing-3xl);
}

.section-title {
  font-size: var(--font-size-4xl);
  font-weight: 700;
  color: var(--gray-900);
  margin-bottom: var(--spacing-md);
}

.section-subtitle {
  font-size: var(--font-size-lg);
  color: var(--gray-600);
  max-width: 600px;
  margin: 0 auto;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-2xl);
  margin-bottom: var(--spacing-2xl);
}

.feature-box {
  background-color: var(--white);
  border-radius: var(--radius-xl);
  padding: var(--spacing-2xl);
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base);
  border: 2px solid var(--gray-100);
}

.feature-box:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-xl);
  border-color: var(--primary-light);
}

.feature-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--spacing-lg);
  font-size: 2rem;
}

.feature-title {
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--gray-900);
  margin-bottom: var(--spacing-sm);
}

.feature-description {
  color: var(--gray-600);
  line-height: 1.6;
}

.stats-section {
  padding: var(--spacing-3xl) 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: var(--white);
  position: relative;
  overflow: hidden;
}

.stats-circle {
  position: absolute;
  width: 400px;
  height: 400px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 50%;
  bottom: -200px;
  right: -100px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-2xl);
  position: relative;
  z-index: 10;
}

.stat-box {
  text-align: center;
}

.stat-number {
  font-size: var(--font-size-5xl);
  font-weight: 800;
  margin-bottom: var(--spacing-sm);
}

.stat-label {
  font-size: var(--font-size-lg);
  opacity: 0.9;
}

.cta-section {
  padding: var(--spacing-3xl) 0;
  background-color: var(--gray-50);
  text-align: center;
}

.cta-box {
  background-color: var(--white);
  border-radius: var(--radius-xl);
  padding: var(--spacing-3xl);
  box-shadow: var(--shadow-lg);
  max-width: 700px;
  margin: 0 auto;
}

.cta-title {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--gray-900);
  margin-bottom: var(--spacing-md);
}

.cta-description {
  font-size: var(--font-size-lg);
  color: var(--gray-600);
  margin-bottom: var(--spacing-2xl);
}

.cta-buttons {
  display: flex;
  gap: var(--spacing-lg);
  justify-content: center;
  flex-wrap: wrap;
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-title {
    font-size: var(--font-size-3xl);
  }
  
  .hero-subtitle {
    font-size: var(--font-size-lg);
  }
  
  .hero-cta {
    flex-direction: column;
  }
  
  .navbar-brand {
    font-size: var(--font-size-xl);
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .section-title {
    font-size: var(--font-size-2xl);
  }
  
  .stat-number {
    font-size: var(--font-size-3xl);
  }
}

@media (max-width: 480px) {
  .hero-section {
    padding: 4rem 0 6rem;
  }
  
  .navbar-actions {
    flex-direction: column;
    width: 100%;
  }
  
  .navbar-actions .btn {
    width: 100%;
  }
}
</style>