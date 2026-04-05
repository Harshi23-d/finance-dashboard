import { useState } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { Search, Trash2, ArrowUpDown, FilterX, Plus, ReceiptText } from 'lucide-react';
import AddTransactionModal from './AddTransactionModal';

export default function TransactionList() {
  const { transactions, role, deleteTransaction } = useFinanceStore();
  
  // State for search, filter, sort, and modal
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all', 'income', 'expense'
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- PROCESSING LOGIC ---
  let processedTransactions = [...transactions];

  // 1. Apply Search
  if (searchTerm) {
    processedTransactions = processedTransactions.filter(t => 
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // 2. Apply Type Filter
  if (filterType !== 'all') {
    processedTransactions = processedTransactions.filter(t => t.type === filterType);
  }

  // 3. Apply Sorting
  processedTransactions.sort((a, b) => {
    if (sortConfig.key === 'date') {
      return sortConfig.direction === 'asc' 
        ? new Date(a.date) - new Date(b.date) 
        : new Date(b.date) - new Date(a.date);
    }
    if (sortConfig.key === 'amount') {
      return sortConfig.direction === 'asc' ? a.amount - b.amount : b.amount - a.amount;
    }
    return 0;
  });

  const handleSort = (key) => {
    setSortConfig(current => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      
      {/* HEADER: Title & Admin Add Button */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Recent Transactions</h3>
        {role === 'ADMIN' && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            <Plus size={16} /> Add Transaction
          </button>
        )}
      </div>

      {/* TOOLBAR: Search, Filter, Clear */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" placeholder="Search description or category..." 
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select 
          className="border border-gray-200 rounded-lg py-2 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          value={filterType} onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="income">Income Only</option>
          <option value="expense">Expenses Only</option>
        </select>
        {(searchTerm || filterType !== 'all') && (
          <button onClick={() => { setSearchTerm(''); setFilterType('all'); }} className="p-2 text-gray-400 hover:text-gray-600 border border-gray-200 rounded-lg" title="Clear Filters">
            <FilterX size={18} />
          </button>
        )}
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 text-gray-500 text-sm">
              <th className="pb-3 font-medium cursor-pointer hover:text-gray-800 transition-colors" onClick={() => handleSort('date')}>
                <div className="flex items-center gap-1">Date <ArrowUpDown size={14}/></div>
              </th>
              <th className="pb-3 font-medium">Description</th>
              <th className="pb-3 font-medium">Category</th>
              <th className="pb-3 font-medium cursor-pointer hover:text-gray-800 transition-colors" onClick={() => handleSort('amount')}>
                <div className="flex items-center gap-1">Amount <ArrowUpDown size={14}/></div>
              </th>
              {role === 'ADMIN' && <th className="pb-3 font-medium text-right">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {processedTransactions.length === 0 ? (
              // EMPTY STATE ENHANCEMENT
              <tr>
                <td colSpan={role === 'ADMIN' ? 5 : 4} className="text-center py-16 text-gray-500">
                  <div className="flex flex-col items-center justify-center">
                    <ReceiptText size={48} className="text-gray-200 mb-4" />
                    <p className="font-medium text-gray-600">No transactions found</p>
                    <p className="text-sm mt-1">Try adjusting your filters or search term.</p>
                  </div>
                </td>
              </tr>
            ) : (
              processedTransactions.map((t) => (
                <tr key={t.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="py-4 text-sm text-gray-600">{t.date}</td>
                  <td className="py-4 text-sm font-medium text-gray-800">{t.description}</td>
                  <td className="py-4 text-sm">
                    <span className="px-3 py-1 bg-gray-100 rounded-full text-gray-600 text-xs">{t.category}</span>
                  </td>
                  <td className={`py-4 text-sm font-bold ${t.type === 'income' ? 'text-green-600' : 'text-gray-900'}`}>
                    {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                  </td>
                  {role === 'ADMIN' && (
                    <td className="py-4 text-right">
                      <button onClick={() => deleteTransaction(t.id)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Render the Modal (Hidden unless isModalOpen is true) */}
      <AddTransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}