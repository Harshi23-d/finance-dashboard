# FinanceFlow - Interactive Dashboard

A clean, responsive, and interactive finance dashboard built to evaluate frontend architecture, state management, and data visualization skills.

## 🚀 Tech Stack
* **Framework:** React + Vite (for lightning-fast compilation)
* **Styling:** Tailwind CSS
* **State Management:** Zustand (includes LocalStorage persistence)
* **Charts:** Recharts
* **Icons:** Lucide-React

## ✨ Core Features & Enhancements

### 1. Dashboard Overview & Visualizations
* **Summary Cards:** Dynamic calculation of Total Balance, Income, and Expenses in real-time.
* **Cash Flow (Time-Based):** A responsive Bar Chart tracking Income vs. Expenses over time.
* **Spending Breakdown (Categorical):** A Donut Chart visualizing expense distribution by category.

### 2. Smart Insights Engine
* An automated algorithm that scans current transaction data to identify and highlight the user's highest spending category, providing an actionable financial insight.

### 3. Advanced Transactions System
* **Real-time Search:** Filter transactions instantly by description or category.
* **Categorical Filtering:** Isolate views by "Income Only" or "Expenses Only".
* **Dynamic Sorting:** Clickable table headers to sort data ascending/descending by `Date` or `Amount`.
* **UX Polish:** Beautifully designed empty states that guide the user when a search or filter returns no results.

### 4. Role-Based Access Control (RBAC) Simulation
* **Viewer Mode (Default):** Clean, read-only access to the dashboard and transaction data.
* **Admin Mode:** Unlocks full CRUD capabilities:
  * **Add:** Opens a fully validated modal form to input new transactions.
  * **Delete:** Reveals inline actions to remove specific transactions from the ledger.
* *Note: State automatically recalculates and charts animate to reflect any data changes.*

### 5. Data Persistence
* Global state is synced directly to the browser's `localStorage`. User data, applied roles, and new transactions survive page refreshes.

## 🛠️ Setup Instructions

1. **Install Dependencies:**
   ```bash
   npm install