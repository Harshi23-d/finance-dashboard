import { useFinanceStore } from './store/useFinanceStore';
import SummaryCards from './components/SummaryCards';
import Insights from './components/Insights';
import DashboardCharts from './components/DashboardCharts';
import TransactionList from './components/TransactionList';
import { LayoutDashboard, ShieldUser } from 'lucide-react';

export default function App() {
  // Bring in the role state and the function to change it from our store
  const { role, setRole } = useFinanceStore();

  // Simple toggle function for our Role-Based Access Control
  const toggleRole = () => {
    setRole(role === 'ADMIN' ? 'VIEWER' : 'ADMIN');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-12">
      
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-2 text-blue-600">
            <LayoutDashboard size={28} />
            <h1 className="text-xl font-bold text-gray-800">FinanceFlow</h1>
          </div>

          {/* Role Toggle Button */}
          <button 
            onClick={toggleRole}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 transition-colors rounded-lg text-sm font-medium text-gray-700"
          >
            <ShieldUser size={16} />
            Viewing as: <span className={role === 'ADMIN' ? 'text-blue-600 font-bold' : ''}>{role}</span>
          </button>

        </div>
      </nav>

      {/* Main Dashboard Content */}
      <main className="max-w-6xl mx-auto px-6 mt-8 space-y-8">
        
        {/* Section 1: Overview, Insights, and Charts */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-gray-700">Dashboard Overview</h2>
          <SummaryCards />
          <Insights />
          <DashboardCharts /> 
        </section>

        {/* Section 2: Transactions Table */}
        <section>
          <TransactionList />
        </section>

      </main>
    </div>
  );
}