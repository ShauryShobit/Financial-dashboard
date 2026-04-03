import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { fetchTransactions, addTransaction, updateTransaction, deleteTransaction } from '../services/api';

// Create context
const FinancialContext = createContext();

// Custom hook to use the context
export const useFinancial = () => {
  const context = useContext(FinancialContext);
  if (!context) {
    throw new Error('useFinancial must be used within a FinancialProvider');
  }
  return context;
};

// Provider component
export const FinancialProvider = ({ children }) => {
  // State management
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [role, setRole] = useState(() => localStorage.getItem('userRole') || 'viewer');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  
  // Filter state
  const [filters, setFilters] = useState({
    search: '',
    category: 'All',
    type: 'all',
  });

  // Sort state
  const [sortConfig, setSortConfig] = useState({
    key: 'date',
    direction: 'desc',
  });

  // Load transactions on mount
  useEffect(() => {
    const loadTransactions = async () => {
      try {
        setLoading(true);
        const data = await fetchTransactions();
        setTransactions(data);
        setError(null);
      } catch (err) {
        setError('Failed to load transactions. Please try again.');
        console.error('Error loading transactions:', err);
      } finally {
        setLoading(false);
      }
    };
    loadTransactions();
  }, []);

  // Persist role to localStorage
  useEffect(() => {
    localStorage.setItem('userRole', role);
  }, [role]);

  // Persist theme to localStorage and apply to document
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Toggle theme
  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  // Change role
  const changeRole = useCallback((newRole) => {
    setRole(newRole);
  }, []);

  // Add transaction (admin only)
  const handleAddTransaction = useCallback(async (transaction) => {
    if (role !== 'admin') {
      throw new Error('Only admins can add transactions');
    }
    try {
      const newTransaction = await addTransaction(transaction);
      setTransactions((prev) => [...prev, newTransaction]);
      return newTransaction;
    } catch (err) {
      setError('Failed to add transaction');
      throw err;
    }
  }, [role]);

  // Update transaction (admin only)
  const handleUpdateTransaction = useCallback(async (id, updates) => {
    if (role !== 'admin') {
      throw new Error('Only admins can update transactions');
    }
    try {
      const updatedTransaction = await updateTransaction(id, updates);
      setTransactions((prev) =>
        prev.map((t) => (t.id === id ? updatedTransaction : t))
      );
      return updatedTransaction;
    } catch (err) {
      setError('Failed to update transaction');
      throw err;
    }
  }, [role]);

  // Delete transaction (admin only)
  const handleDeleteTransaction = useCallback(async (id) => {
    if (role !== 'admin') {
      throw new Error('Only admins can delete transactions');
    }
    try {
      await deleteTransaction(id);
      setTransactions((prev) => prev.filter((t) => t.id !== id));
      return true;
    } catch (err) {
      setError('Failed to delete transaction');
      throw err;
    }
  }, [role]);

  // Update filters
  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  // Update sort configuration
  const updateSort = useCallback((key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  }, []);

  // Filtered and sorted transactions
  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // Apply search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(searchLower) ||
          t.category.toLowerCase().includes(searchLower)
      );
    }

    // Apply category filter
    if (filters.category && filters.category !== 'All') {
      result = result.filter((t) => t.category === filters.category);
    }

    // Apply type filter
    if (filters.type && filters.type !== 'all') {
      result = result.filter((t) => t.type === filters.type);
    }

    // Apply sorting
    result.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];

      // Handle date comparison
      if (sortConfig.key === 'date') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      }

      // Handle string comparison
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [transactions, filters, sortConfig]);

  // Financial summary calculations
  const summary = useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = Math.abs(
      transactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0)
    );

    return {
      totalBalance: totalIncome - totalExpenses,
      totalIncome,
      totalExpenses,
      savingsRate: totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0,
    };
  }, [transactions]);

  // Context value
  const value = useMemo(
    () => ({
      transactions: filteredTransactions,
      allTransactions: transactions,
      loading,
      error,
      role,
      theme,
      filters,
      sortConfig,
      summary,
      toggleTheme,
      changeRole,
      addTransaction: handleAddTransaction,
      updateTransaction: handleUpdateTransaction,
      deleteTransaction: handleDeleteTransaction,
      updateFilters,
      updateSort,
    }),
    [
      filteredTransactions,
      transactions,
      loading,
      error,
      role,
      theme,
      filters,
      sortConfig,
      summary,
      toggleTheme,
      changeRole,
      handleAddTransaction,
      handleUpdateTransaction,
      handleDeleteTransaction,
      updateFilters,
      updateSort,
    ]
  );

  return (
    <FinancialContext.Provider value={value}>
      {children}
    </FinancialContext.Provider>
  );
};