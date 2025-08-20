# Order Management Dashboard

A modern React TypeScript application for managing orders, customers, and business operations. Built with React Query for efficient data fetching, Zod for form validation, and Tailwind CSS for responsive design.

## 🚀 Features

- **Authentication System** - Secure login with form validation
- **Order Management** - Create, view, update, and delete orders
- **Advanced Filtering** - Filter orders by status, search by customer, sort by multiple fields
- **URL Persistence** - Filter state persisted in URL parameters
- **Real-time Statistics** - Dashboard with order and revenue analytics
- **Customer Management** - View customer information and details
- **Responsive Design** - Mobile-first design with Tailwind CSS
- **Type Safety** - Full TypeScript implementation with strict typing
- **Form Validation** - Robust validation using Zod schemas
- **Testing** - Comprehensive test coverage with Vitest and React Testing Library

## 🛠️ Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: TanStack React Query
- **Form Handling**: React Hook Form
- **Validation**: Zod
- **Routing**: React Router DOM
- **Testing**: Vitest + React Testing Library
- **Mock API**: JSON Server
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone [repo-url]
   cd adilas-frontend-assessment-react-gd
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the mock API server** (in one terminal)
   ```bash
   npm run serve:api
   ```
   This starts JSON Server on `http://localhost:3001`

4. **Start the development server** (in another terminal)
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

## 🎮 Usage

### Login
- Use the following credentials to access the application:
  - **Admin**: `admin` / `admin123`
  - **User**: `user` / `user123`

### Features Available

1. **Dashboard**
   - View order statistics and recent orders
   - Quick navigation to all sections

2. **Orders Management**
   - View all orders in a filterable table
   - Filter by status (pending, processing, completed, cancelled)
   - Search by customer name
   - Sort by date, total amount, or customer name
   - Create new orders with multiple items
   - View detailed order information
   - Update order status
   - Delete orders

3. **Customer Management**
   - View all customers with contact information
   - Customer details display

## 🧪 Testing

Run the test suite:

```bash
# Run tests
npm run test

# Run tests with UI
npm run test:ui

# Run tests in watch mode
npm test -- --watch
```

The project includes tests for:
- Login component functionality
- Orders page filtering and display
- Utility functions
- Form validation

## 🏗️ Project Structure

```
src/
├── api/                 # API functions and endpoints
├── components/          # Reusable UI components
├── hooks/              # Custom React hooks for API operations
├── lib/                # Utility functions and configurations
├── pages/              # Page components
├── test/               # Test files
├── types/              # TypeScript type definitions
└── main.tsx           # App entry point
```

## 🔧 Configuration Files

- **`tailwind.config.js`** - Tailwind CSS configuration
- **`vite.config.ts`** - Vite build configuration with Vitest setup
- **`tsconfig.json`** - TypeScript configuration
- **`db.json`** - Mock database for JSON Server
- **`package.json`** - Dependencies and scripts

## 📊 API Endpoints

The mock API provides the following endpoints:

- `GET /orders` - Fetch all orders (supports filtering)
- `GET /orders/:id` - Fetch specific order
- `POST /orders` - Create new order
- `PATCH /orders/:id` - Update order
- `DELETE /orders/:id` - Delete order
- `GET /customers` - Fetch all customers
- `GET /users` - Fetch users for authentication

## 🎨 Design Decisions

### Architecture
- **Feature-based organization**: Components and hooks are organized by functionality
- **Custom hooks**: Abstracted API operations into reusable hooks
- **Type-first approach**: Strong TypeScript typing throughout the application

### State Management
- **React Query**: Chosen for server state management, caching, and background updates
- **React Hook Form**: For efficient form state management with minimal re-renders
- **URL State**: Filter parameters persisted in URL for better UX

### Styling
- **Tailwind CSS**: Utility-first CSS framework for rapid development
- **Component classes**: Custom utility classes for common patterns
- **Responsive design**: Mobile-first approach with responsive breakpoints

### Form Validation
- **Zod schemas**: Type-safe validation schemas that work with TypeScript
- **Real-time validation**: Immediate feedback on form errors
- **Reusable validation**: Shared schemas across components

## 🚧 Future Improvements

With more time, the following enhancements could be implemented:

1. **Advanced Features**
   - Real-time notifications
   - Bulk operations for orders
   - Advanced analytics and reporting
   - Export functionality (PDF, CSV)

2. **Technical Improvements**
   - Error boundary implementation
   - Optimistic updates
   - Offline support with service workers
   - Performance optimization with React.memo

3. **User Experience**
   - Advanced search with multiple criteria
   - Keyboard shortcuts
   - Drag and drop for order items
   - Dark mode support

4. **Testing & Quality**
   - E2E tests with Playwright
   - Visual regression testing
   - Performance testing
   - Accessibility testing


## 🎯 Assessment Completion Checklist

- [x] **Fix and complete routing** - All routes working with protected routes
- [x] **TypeScript: Ensure strong type safety** - Full TypeScript implementation
- [x] **Setup working API and error handling** - JSON Server with comprehensive error handling
- [x] **Setup Tailwind CSS** - Complete styling with responsive design
- [x] **Add form and validation** - React Hook Form + Zod validation
- [x] **Implement order details page** - Full CRUD operations
- [x] **Add filtering and URL persistence** - Advanced filtering with URL state
- [x] **Loading states and statistics** - Comprehensive loading states and dashboard stats
- [x] **Write meaningful tests** - Multiple test suites covering core functionality

**Additional Features Implemented:**
- Authentication system with protected routes
- Advanced search and filtering
- Real-time statistics dashboard
- Responsive mobile design
- Custom hooks for API operations
- Error boundaries and error handling
- Form validation with Zod schemas
- Comprehensive TypeScript typing
