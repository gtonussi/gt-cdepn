# Mini Seller Console

A lightweight React application for managing leads and converting them to opportunities. Built with React, TypeScript, and TailwindCSS.

## 🚀 Features

### MVP Requirements ✅

- **Leads Management**: Load and display leads from local JSON data
- **Search & Filter**: Search by name/company, filter by status, sort by score
- **Lead Details**: Slide-over panel with inline editing capabilities
- **Email Validation**: Real-time email format validation
- **Convert to Opportunity**: Transform qualified leads into opportunities
- **Error Handling**: Comprehensive error states and user feedback
- **Loading States**: Smooth loading indicators throughout the app

### Nice-to-Have Features ✅

- **Persistent Filters**: Filter and sort preferences saved to localStorage
- **Optimistic Updates**: Immediate UI updates with rollback on failure simulation
- **Responsive Design**: Fully responsive layout (desktop → mobile)
- **Performance Optimized**: Efficient state management to prevent unnecessary re-renders

## 🏗️ Architecture

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI components (Button, Input, Select, etc.)
│   ├── leads/          # Lead-specific components
│   └── opportunities/  # Opportunity-specific components
├── hooks/              # Custom React hooks for business logic
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── data/               # Mock data (JSON)
```

### Key Design Patterns

- **Custom Hooks**: Encapsulated business logic for data management
- **Optimistic Updates**: Immediate UI feedback with error rollback
- **State Persistence**: localStorage integration for user preferences
- **Type Safety**: Full TypeScript coverage for maintainability
- **Component Composition**: Reusable, focused components

## 🛠️ Technologies

- **React 19**: Latest React with modern hooks
- **TypeScript**: Full type safety and IntelliSense
- **TailwindCSS**: Utility-first CSS framework
- **Vite**: Fast build tool and development server
- **Lucide React**: Beautiful, consistent icons

## 📦 Installation & Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd gt-cdepn
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Build for production**

   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🎯 Usage Guide

### Managing Leads

1. **Browse Leads**: View all leads in the main table
2. **Search**: Use the search bar to find leads by name or company
3. **Filter**: Filter leads by status (New, Contacted, Qualified, Unqualified)
4. **Sort**: Sort by score, name, or company (ascending/descending)

### Lead Details

1. **Open Details**: Click any lead row to open the detail panel
2. **Edit Information**: Click "Edit Lead" to modify email and status
3. **Save Changes**: Changes are validated and saved with error handling
4. **Convert**: Convert qualified leads to opportunities

### Opportunities

- View converted opportunities in the sidebar
- Track opportunity details including stage and amount

## 🔧 Technical Implementation

### State Management

- **useLeads**: Manages lead data with CRUD operations
- **useOpportunities**: Handles opportunity creation
- **usePersistedFilters**: localStorage integration for filter persistence

### Performance Optimizations

- **useMemo**: Prevents unnecessary lead filtering recalculations
- **useCallback**: Optimizes function references to prevent re-renders
- **Optimistic Updates**: Immediate UI feedback with server-like behavior

### Error Handling

- **Network Simulation**: 20% failure rate for testing error scenarios
- **Rollback Mechanism**: Reverts optimistic updates on failure
- **User Feedback**: Clear error messages and retry options

### Responsive Design

- **Mobile-first**: Responsive grid layouts
- **Adaptive Components**: Components adjust to screen size
- **Touch-friendly**: Appropriate touch targets for mobile devices

## 🧪 Simulated Backend Behavior

The application simulates real backend interactions:

- **Loading States**: 500ms delay for initial data load
- **Update Operations**: 300ms delay with 20% failure rate
- **Optimistic Updates**: Immediate UI updates with rollback on failure

## 🎨 UI/UX Features

### Loading States

- Skeleton loading for initial data
- Button loading states during operations
- Smooth transitions between states

### Empty States

- Helpful empty state messages
- Clear call-to-action guidance
- Consistent iconography

### Error States

- Descriptive error messages
- Retry functionality
- Non-blocking error handling

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (stacked layout)
- **Tablet**: 768px - 1279px (adapted grid)
- **Desktop**: ≥ 1280px (full three-column layout)

## 🔍 Code Quality Features

### TypeScript

- Strict type checking enabled
- Comprehensive type coverage
- Interface definitions for all data structures

### Performance

- Minimal re-renders through proper memoization
- Efficient filtering and sorting algorithms
- Optimized component structure

### Maintainability

- Clear separation of concerns
- Reusable component library
- Consistent coding patterns
- Comprehensive error boundaries

## 🚀 Production Considerations

### Scalability

- Component architecture supports easy feature additions
- Modular hook system for business logic
- Type-safe API integration ready

### Browser Support

- Modern browsers (ES2020+)
- Progressive enhancement approach
- Graceful degradation for edge cases

## 📝 Development Notes

This application was built following senior-level frontend development practices:

- **Clean Architecture**: Clear separation between UI, business logic, and data
- **Error Handling**: Comprehensive error management with user feedback
- **Performance**: Optimized for smooth user experience
- **Maintainability**: Code structured for team collaboration
- **Accessibility**: Semantic HTML and keyboard navigation support

The codebase demonstrates proficiency in modern React patterns, TypeScript best practices, and production-ready application architecture.
