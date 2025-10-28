# Ticket Management System - Vue.js Implementation

A professional ticket management web application built with Vue 3, Vue Router, and Vite, featuring complete CRUD operations, authentication, and a modern, responsive design.

## 🚀 Features

- **Landing Page**: Eye-catching hero section with wavy background and decorative elements
- **Authentication**: Secure login and signup with session management
- **Dashboard**: Overview with ticket statistics and quick navigation
- **Ticket Management**: Full CRUD operations (Create, Read, Update, Delete)
- **Form Validation**: Real-time validation with inline error messages
- **Toast Notifications**: User-friendly feedback for all actions
- **Responsive Design**: Mobile-first approach, works on all devices
- **Accessibility**: WCAG 2.1 compliant with semantic HTML and ARIA labels

## 📋 Technologies Used

### Frontend Framework
- **Vue 3**: Composition API with script setup syntax
- **Vue Router 4**: Client-side routing with navigation guards
- **Vite**: Next-generation frontend build tool

### State Management
- **Composables**: Vue's reusable logic functions (like React hooks)
- **localStorage**: Client-side data persistence

### Styling
- **CSS3**: Custom properties, flexbox, grid, animations
- **SVG**: Vector graphics for decorative elements

## 📁 Project Structure

\`\`\`
vue-ticket-app/
├── index.html                      # HTML entry point
├── package.json                    # Dependencies and scripts
├── vite.config.js                  # Vite configuration
├── src/
│   ├── main.js                     # App initialization
│   ├── App.vue                     # Root component
│   ├── router/
│   │   └── index.js                # Vue Router configuration
│   ├── views/                      # Page components
│   │   ├── LandingPage.vue        # Landing page
│   │   ├── LoginPage.vue          # Login page
│   │   ├── SignupPage.vue         # Signup page
│   │   ├── DashboardPage.vue      # Dashboard
│   │   ├── TicketsPage.vue        # Ticket management
│   │   └── NotFoundPage.vue       # 404 page
│   ├── components/                 # Reusable components
│   │   ├── Footer.vue             # Footer component
│   │   ├── ToastContainer.vue     # Toast notifications
│   │   ├── TicketCard.vue         # Ticket card (to be created)
│   │   └── TicketModal.vue        # Ticket modal (to be created)
│   ├── composables/                # Reusable logic (like hooks)
│   │   ├── useAuth.js             # Authentication logic
│   │   ├── useToast.js            # Toast notifications
│   │   └── useTickets.js          # Ticket CRUD operations
│   ├── utils/
│   │   └── validation.js          # Validation utilities
│   └── assets/
│       ├── css/
│       │   └── main.css           # Global styles
│       └── svg/
│           └── wave.svg           # Wavy background
└── README.md                       # This file
\`\`\`

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 18+ and npm (or yarn)
- Modern web browser

### Step 1: Install Dependencies

\`\`\`bash
# Navigate to project directory
cd vue-ticket-app

# Install dependencies
npm install
\`\`\`

### Step 2: Start Development Server

\`\`\`bash
# Start Vite dev server
npm run dev

# The app will open automatically at:
# http://localhost:3000
\`\`\`

### Step 3: Build for Production

\`\`\`bash
# Create production build
npm run build

# Preview production build
npm run preview
\`\`\`

## 👤 Test User Credentials

A demo user is pre-configured for testing:

\`\`\`
Email: demo@ticketflow.com
Password: demo123
\`\`\`

You can also create a new account via the signup page.

## 🎨 Design System

### Layout
- **Max Width**: 1440px (centered on large screens)
- **Responsive Breakpoints**:
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px

### Colors
- **Primary**: #4F46E5 (Indigo)
- **Status Colors**:
  - Open: #10B981 (Green)
  - In Progress: #F59E0B (Amber)
  - Closed: #6B7280 (Gray)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Font Sizes**: Responsive scale from 0.75rem to 3rem

### Decorative Elements
- **Wavy Background**: SVG-based wave in hero section
- **Decorative Circles**: CSS-based circles positioned across pages
- **Card Components**: Rounded corners with shadows

## 🔐 Authentication & Security

### Session Management
- Sessions stored in \`localStorage\` with key: \`ticketapp_session\`
- Session token expires after 24 hours
- Protected routes redirect unauthorized users to login

### Protected Routes
- \`/dashboard\` - Requires authentication
- \`/tickets\` - Requires authentication

### Password Requirements
- Minimum 6 characters
- Validated on client side

## 📝 Ticket Management

### Ticket Fields
- **Title** (required): 3-100 characters
- **Description** (optional): Up to 1000 characters
- **Status** (required): Must be one of:
  - \`open\` - New ticket
  - \`in_progress\` - Being worked on
  - \`closed\` - Resolved
- **Priority** (optional): low, medium, high

### CRUD Operations

#### Create
1. Navigate to Tickets page
2. Click "Create Ticket" button
3. Fill in form with validation
4. Submit to add new ticket

#### Read
- View all tickets in card layout
- See ticket details, status, and metadata
- Filter and search capabilities

#### Update
1. Click "Edit" on any ticket card
2. Modify fields in the form
3. Save changes with validation

#### Delete
1. Click "Delete" on ticket card
2. Confirm deletion in dialog
3. Ticket removed from storage

### Validation Rules
- **Title**: Required, 3-100 characters
- **Status**: Required, must be valid enum value
- **Description**: Optional, max 1000 characters
- Real-time validation with inline error messages
- Toast notifications for success/failure

## ♿ Accessibility Features

- **Semantic HTML**: Proper use of heading hierarchy, landmarks
- **ARIA Labels**: Descriptive labels for interactive elements
- **Keyboard Navigation**: Full keyboard support, visible focus states
- **Color Contrast**: WCAG AA compliant color ratios
- **Screen Reader Support**: Meaningful alt text and announcements
- **Reduced Motion**: Respects \`prefers-reduced-motion\` setting

## 🐛 Error Handling

### Client-Side Errors
- Form validation errors (inline messages)
- Network/API failures (toast notifications)
- Session expiration (redirect with message)

### Error Messages
- Clear, descriptive, user-friendly
- Examples:
  - "Your session has expired - please log in again"
  - "Title is required and must be between 3-100 characters"

## 🔄 State Management

### Composables (Vue's Hooks)

#### useAuth
- Manages user authentication
- Handles login/signup/logout
- Provides reactive authentication state

#### useTickets
- Manages ticket CRUD operations
- Provides reactive ticket list
- Computed statistics

#### useToast
- Global toast notification system
- Success, error, warning, info toasts

### localStorage Keys
- \`ticketapp_session\`: User session data
- \`ticketapp_user\`: Current user profile
- \`ticketapp_users\`: All registered users
- \`ticketapp_tickets\`: All tickets data

## 🎯 Component Overview

### Views (Pages)
- **LandingPage**: Hero with wavy background, features
- **LoginPage**: Authentication form
- **SignupPage**: Registration form
- **DashboardPage**: Statistics and quick actions
- **TicketsPage**: Full CRUD interface
- **NotFoundPage**: 404 error page

### Components (Reusable)
- **Footer**: Site footer
- **ToastContainer**: Toast notifications
- **TicketCard**: Individual ticket display (to be created)
- **TicketModal**: Create/Edit modal (to be created)

## 🚨 Known Issues & Limitations

1. **Data Persistence**: Uses localStorage (data lost on clear cache)
2. **Security**: Passwords stored in plain text (demo purposes only)
3. **Server**: No real backend API (simulated with localStorage)
4. **File Uploads**: Not supported in current version

## 🔧 Development

### Vue Devtools
Install Vue Devtools browser extension for debugging:
- Chrome: [Vue Devtools](https://chrome.google.com/webstore/detail/vuejs-devtools/)
- Firefox: [Vue Devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)

### Hot Module Replacement (HMR)
Vite provides instant hot module replacement. Changes are reflected immediately without full page reload.

### Code Organization
- **Views**: Full page components
- **Components**: Reusable UI components
- **Composables**: Reusable stateful logic
- **Utils**: Pure utility functions

## 📱 Responsive Behavior

### Mobile (< 640px)
- Single column layout
- Stacked navigation
- Full-width cards

### Tablet (640px - 1024px)
- Two-column grid
- Optimized spacing

### Desktop (> 1024px)
- Multi-column grid
- Maximum width constraint (1440px)

## 🧪 Testing

### Manual Testing Checklist
- [ ] Landing page loads correctly
- [ ] Authentication flow works (login/signup/logout)
- [ ] Dashboard displays statistics
- [ ] Create ticket with validation
- [ ] Edit existing ticket
- [ ] Delete ticket with confirmation
- [ ] Protected routes redirect properly
- [ ] Toast notifications appear
- [ ] Form validation shows errors
- [ ] Responsive on mobile/tablet/desktop

## 🚀 Deployment

### Build for Production
\`\`\`bash
npm run build
\`\`\`

This creates a \`dist/\` folder with optimized production files.

### Deploy to Static Hosting
The built app can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## 📚 Vue 3 Concepts Used

### Composition API
- \`<script setup>\` syntax for cleaner code
- \`ref()\` and \`reactive()\` for reactive state
- \`computed()\` for derived state
- \`watch()\` for side effects

### Composables
- Reusable stateful logic
- Similar to React hooks
- Prefix with \`use\`

### Vue Router
- Declarative routing
- Navigation guards
- Protected routes

## 📞 Support

For issues or questions:
1. Check the Vue.js documentation: https://vuejs.org/
2. Review error messages in browser console
3. Verify all dependencies are installed

## 📄 License

This project is created for assessment purposes.

---

**Built with ❤️ using Vue 3, Vite, and Modern JavaScript**