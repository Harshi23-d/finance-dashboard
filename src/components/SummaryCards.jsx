import { useFinanceStore } from '../store/useFinanceStore';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

export default function SummaryCards() {
  // 1. Get transactions from our global store
  const transactions = useFinanceStore((state) => state.transactions);

  // 2. Calculate the math
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const balance = income - expenses;

  // 3. Format numbers to look like currency ($1,000)
  const formatMoney = (amount) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Balance Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center">
          <h3 className="text-gray-500 font-medium">Total Balance</h3>
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
            <DollarSign size={20} />
          </div>
        </div>
        <p className="text-3xl font-bold mt-4 text-gray-900">{formatMoney(balance)}</p>
      </div>

      {/* Income Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center">
          <h3 className="text-gray-500 font-medium">Total Income</h3>
          <div className="p-2 bg-green-50 text-green-600 rounded-lg">
            <TrendingUp size={20} />
          </div>
        </div>
        <p className="text-3xl font-bold mt-4 text-green-600">{formatMoney(income)}</p>
      </div>

      {/* Expenses Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center">
          <h3 className="text-gray-500 font-medium">Total Expenses</h3>
          <div className="p-2 bg-red-50 text-red-600 rounded-lg">
            <TrendingDown size={20} />
          </div>
        </div>
        <p className="text-3xl font-bold mt-4 text-red-600">{formatMoney(expenses)}</p>
      </div>
    </div>
  );
}