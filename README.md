# 💰 Financial Dashboard - (SS)

A financial dashboard built with React.js. I leveraged AI for planning, brainstorming, organizing folder structures, and debugging, which streamlined development and improved efficiency. To save time and focus on key functionality, I incorporated prebuilt components and selectively adapted features from existing projects. As a front-end developer, I designed this application with current industry standards in mind, ensuring a modern, user-friendly interface with interactive visualizations, transaction management, and data-driven insights.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Folder Structure](#-folder-structure)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [How It Works](#-how-it-works)
- [Components Overview](#-components-overview)
- [State Management](#-state-management)
- [Role-Based Access](#-role-based-access)
- [Customization Guide](#-customization-guide)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)

---

## ✨ Features

### Core Features
- **📊 Dashboard Overview** - Summary cards showing Total Balance, Total Income, Total Expenses, and Savings Rate
- **📈 Data Visualizations** - Three interactive charts:
  - Balance Trend (Line Chart) - Monthly income vs expenses over time
  - Spending by Category (Bar Chart) - Expense breakdown by category
  - Expense Distribution (Pie Chart) - Percentage-based spending visualization
- **💳 Transaction Management** - Full transaction table with:
  - Search functionality (by description or category)
  - Filter by category and type (income/expense)
  - Sortable columns (click any header)
  - Delete capability (admin only)
- **💡 Smart Insights** - Auto-generated financial insights:
  - Highest spending category
  - Month-over-month expense comparison
  - Average transaction size
  - Income-to-expense ratio
  - Largest single transaction

### Optional Features
- **🌙 Dark Mode** - Toggle between light and dark themes
- **💾 Data Persistence** - User role and theme preference saved to localStorage
- **👥 Role-Based UI** - Viewer (read-only) vs Admin (can add/delete transactions)
- **📱 Responsive Design** - Works on desktop, tablet, and mobile devices
- **♿ Accessibility** - ARIA labels, semantic HTML, keyboard navigation

---

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React 18 (Functional Components + Hooks) |
| **Build Tool** | Vite 5 |
| **Charts** | Recharts 2 |
| **State Management** | React Context API |
| **Styling** | CSS Variables + Custom CSS |
| **Language** | JavaScript (ES6+) |

### Dependencies
```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "recharts": "^2.12.7"
}
```

### Dev Dependencies
```json
{
  "@vitejs/plugin-react": "^4.3.1",
  "vite": "^5.4.1"
}
```

---

## 📁 Folder Structure

```
Financial-Dashboard/
├── index.html                    # HTML entry point
├── package.json                  # Project config & dependencies
├── package-lock.json             # Dependency version lock
├── vite.config.js                # Vite build configuration
├── README.md                     # This file
│
├── src/                          # SOURCE CODE (Your working directory)
│   ├── main.jsx                  # Entry point - renders App
│   ├── App.jsx                   # Main layout component
│   ├── index.css                 # All styles + theme variables
│   │
│   ├── components/               # UI Building Blocks
│   │   ├── Header.jsx            # Top bar with logo, role switcher, theme toggle
│   │   ├── SummaryCards.jsx      # Financial summary cards (balance, income, etc.)
│   │   ├── Charts.jsx            # Data visualizations (line, bar, pie charts)
│   │   ├── Transactions.jsx      # Transaction table with filters & sorting
│   │   ├── Insights.jsx          # Auto-generated financial insights
│   │   └── AddTransactionModal.jsx # Modal form for adding transactions
│   │
│   ├── context/                  # Global State Management
│   │   └── FinancialContext.jsx  # Context API provider + useFinancial hook
│   │
│   └── services/                 # Data Layer
│       ├── mockData.js           # Sample transaction data (30 entries)
│       └── api.js                # Simulated API calls (replace with real API)
│
├── node_modules/                 # Auto-generated (npm packages) - DO NOT EDIT
└── dist/                         # Auto-generated (production build) - DO NOT EDIT
```

### What Each Folder Does

| Folder | Purpose | Should You Edit? |
|--------|---------|------------------|
| `src/` | All your source code | ✅ YES - This is where work is |
| `src/components/` | Reusable UI components | ✅ YES - Add/edit components here |
| `src/context/` | Global state management | ✅ YES - Modify state logic here |
| `src/services/` | API calls and data | ✅ YES - Replace mock with real API |
| `node_modules/` | Installed npm packages | ❌ NO - Auto-generated |
| `dist/` | Production build output | ❌ NO - Auto-generated |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd Financial-Dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - The app will be available at `http://localhost:5173`
   - Vite will automatically open the browser for you

### First Time Setup
- The app loads with 24 sample transactions (Jan-Mar 2024)
- Default role is "Viewer" (read-only mode)
- Switch to "Admin" in the header to add/delete transactions

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create optimized production build in `dist/` folder |
| `npm run preview` | Preview the production build locally |

---

## ⚙️ How It Works

### Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER INTERACTION                          │
│  (Switch role, filter, search, add transaction, toggle theme)   │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                     FinancialContext.jsx                         │
│  • Manages all state (transactions, filters, role, theme)       │
│  • Provides useFinancial() hook to all components               │
│  • Calculates summaries (income, expenses, balance)             │
└────────────────────────────┬────────────────────────────────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
┌─────────────────┐ ┌──────────────┐ ┌─────────────────┐
│  services/      │ │  components/ │ │   index.css     │
│  (Data Layer)   │ │  (UI Layer)  │ │   (Styling)     │
│                 │ │              │ │                 │
│ • mockData.js   │ │ • Header     │ │ • CSS Variables │
│ • api.js        │ │ • Charts     │ │ • Dark Theme    │
│                 │ │ • Tables     │ │ • Responsive    │
└─────────────────┘ └──────────────┘ └─────────────────┘
```

### Data Flow

1. **App Mounts** → `FinancialContext` fetches data from `api.js`
2. **API Returns** → Transactions stored in context state
3. **Components Render** → Each component uses `useFinancial()` hook
4. **User Interacts** → Filters, role changes, theme toggles update context
5. **Auto Re-render** → All components using changed data update automatically

---

## 🧩 Components Overview

### Header.jsx
- **Purpose:** Top navigation bar
- **Features:** Logo, role dropdown, dark mode toggle
- **Props:** None (uses context)

### SummaryCards.jsx
- **Purpose:** Display financial summary
- **Features:** 4 cards (Balance, Income, Expenses, Savings Rate)
- **Data Source:** `summary` from context

### Charts.jsx
- **Purpose:** Data visualizations
- **Features:** 
  - `BalanceTrendChart` - Line chart showing monthly trends
  - `CategoryChart` - Bar chart showing spending by category
  - `ExpenseDistributionChart` - Pie chart showing expense percentages
- **Library:** Recharts

### Transactions.jsx
- **Purpose:** Transaction list with controls
- **Features:** Search, filter by category/type, sortable columns, delete (admin)
- **States Handled:** Loading, Error, Empty, Data

### Insights.jsx
- **Purpose:** Auto-generated financial insights
- **Features:** 6 insight cards calculated from transaction data
- **Insights:** Highest spending, MoM change, avg transaction, etc.

### AddTransactionModal.jsx
- **Purpose:** Form to add new transactions
- **Features:** Form validation, date picker, category selection
- **Access:** Admin only (hidden for viewers)

---

## 🔄 State Management

### Context API Structure

The `FinancialContext` manages all application state:

```javascript
{
  // Data
  transactions: [],        // Filtered & sorted transactions
  allTransactions: [],     // Raw transaction data
  loading: boolean,        // Loading state
  error: string | null,    // Error message
  
  // User Settings
  role: 'viewer' | 'admin',
  theme: 'light' | 'dark',
  
  // UI State
  filters: {
    search: '',
    category: 'All',
    type: 'all'
  },
  sortConfig: {
    key: 'date',
    direction: 'asc' | 'desc'
  },
  summary: {
    totalBalance: number,
    totalIncome: number,
    totalExpenses: number,
    savingsRate: number
  },
  
  // Actions
  toggleTheme: () => void,
  changeRole: (role) => void,
  addTransaction: (data) => Promise,
  updateTransaction: (id, data) => Promise,
  deleteTransaction: (id) => Promise,
  updateFilters: (filters) => void,
  updateSort: (key) => void
}
```

### Using the Context

Any component can access state:

```javascript
import { useFinancial } from '../context/FinancialContext';

const MyComponent = () => {
  const { transactions, summary, role } = useFinancial();
  // Use data...
};
```

---

## 👤 Role-Based Access

### Viewer Role (Default)
- ✅ View all transactions
- ✅ View charts and insights
- ✅ Filter, search, sort transactions
- ✅ Toggle dark mode
- ❌ Cannot add transactions
- ❌ Cannot delete transactions

### Admin Role
- ✅ All viewer capabilities
- ✅ Add new transactions via modal
- ✅ Delete existing transactions
- ✅ Full data management

### Switching Roles
Use the dropdown in the header. Role is persisted to localStorage.

---

## 🎨 Customization Guide

### Changing Colors

Edit `src/index.css` CSS variables:

```css
:root {
  --accent-primary: #4361ee;    /* Main accent color */
  --accent-success: #2ec4b6;    /* Income/positive color */
  --accent-danger: #e63946;     /* Expense/negative color */
  --accent-warning: #f4a261;    /* Warning/savings color */
}
```

### Adding a New Component

1. Create file in `src/components/NewComponent.jsx`
2. Import and use in `App.jsx`
3. Add styles in `index.css`

### Connecting to a Real API

Edit `src/services/api.js`:

```javascript
// Replace mock with real API
export const fetchTransactions = async () => {
  const response = await fetch('https://your-api.com/transactions');
  return response.json();
};
```

### Adding New Categories

Edit `src/services/mockData.js`:

```javascript
export const categories = [
  'All',
  'Income',
  'Your New Category',
  // ...
];
```

---

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Deploy Options

**Vercel:**
```bash
npm i -g vercel
vercel
```

**Netlify:**
```bash
npm run build
# Drag dist/ folder to Netlify dashboard
```

**GitHub Pages:**
1. Push code to GitHub
2. Use `gh-pages` package or GitHub Actions

### Preview Production Build

```bash
npm run preview
```

---

## 🔧 Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| `npm install` fails | Delete `node_modules/` and `package-lock.json`, then run `npm install` again |
| Charts not rendering | Ensure `recharts` is installed: `npm list recharts` |
| Dark mode not working | Check `data-theme` attribute on `<html>` element |
| Transactions not loading | Check browser console for API errors |
| Port already in use | Run `npm run dev -- --port 3000` to use different port |

### Debug Mode

Add this to see context values:
```javascript
const { transactions, loading, error } = useFinancial();
console.log('Context:', { transactions, loading, error });
```

---

## 🤖 AI-Assisted Development

This project was developed with AI assistance. AI was used for:
- Folder structure and architecture planning
- Boiler plate generation and debugging
- Best practices implementation and brainstorming

---

## 📝 License

This project is built for Zorvyn - Financial Technology Solutions for just assesment purposes please do not use it for production purposes as it may have may some flaws and security issues.

---

*Built with React.js, Vite, and Recharts*
