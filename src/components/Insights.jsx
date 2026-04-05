import { useFinanceStore } from '../store/useFinanceStore';
import { Lightbulb, TrendingUp } from 'lucide-react';

export default function Insights() {
  const transactions = useFinanceStore((state) => state.transactions);

  // Separate income and expenses
  const expenses = transactions.filter(t => t.type === 'expense');
  const income = transactions.filter(t => t.type === 'income');

  if (expenses.length === 0) return null;

  // --- Insight 1 Logic: Highest Category & Percentage ---
  const totalExpenses = expenses.reduce((sum, curr) => sum + curr.amount, 0);
  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  let highestCategory = '';
  let highestAmount = 0;

  for (const [category, amount] of Object.entries(categoryTotals)) {
    if (amount > highestAmount) {
      highestAmount = amount;
      highestCategory = category;
    }
  }

  // Calculate what percentage of total expenses this category takes up
  const percentage = totalExpenses > 0 ? ((highestAmount / totalExpenses) * 100).toFixed(0) : 0;

  // --- Insight 2 Logic: Savings Rate ---
  const totalIncome = income.reduce((sum, curr) => sum + curr.amount, 0);
  // Calculate percentage of income that is NOT spent
  const savingsRate = totalIncome > 0 ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(0) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
      
      {/* Insight 1: Highest Expense */}
      <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex items-start gap-4 shadow-sm">
        <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg shrink-0">
          <Lightbulb size={20} />
        </div>
        <div>
          <h4 className="font-semibold text-indigo-900">Highest Expense</h4>
          <p className="text-sm text-indigo-800 mt-1">
            Your top spending category is <span className="font-bold">{highestCategory}</span> (${highestAmount.toFixed(2)}). That makes up <span className="font-bold">{percentage}%</span> of your total expenses.
          </p>
        </div>
      </div>

      {/* Insight 2: Savings Rate (Only show if they have income) */}
      {totalIncome > 0 && (
        <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-start gap-4 shadow-sm">
          <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg shrink-0">
            <TrendingUp size={20} />
          </div>
          <div>
            <h4 className="font-semibold text-emerald-900">Savings Rate</h4>
            <p className="text-sm text-emerald-800 mt-1">
              You are currently saving <span className="font-bold">{savingsRate}%</span> of your total income. Great job keeping expenses manageable!
            </p>
          </div>
        </div>
      )}

    </div>
  );
}