import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { initialTransactions } from '../data/mockData';

export const useFinanceStore = create(
  persist(
    (set) => ({
      // State
      transactions: initialTransactions,
      role: 'VIEWER', // Roles: 'VIEWER' or 'ADMIN'
      searchQuery: '',

      // Actions
      setRole: (newRole) => set({ role: newRole }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      
      addTransaction: (transaction) => set((state) => ({ 
        transactions: [transaction, ...state.transactions] 
      })),
      
      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter((t) => t.id !== id)
      }))
    }),
    {
      name: 'finance-storage', // This saves your data to LocalStorage! (Bonus points for the assignment)
    }
  )
);