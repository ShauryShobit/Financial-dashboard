import React, { useState } from 'react';
import { useFinancial } from '../context/FinancialContext';
import { categories } from '../services/mockData';

/**
 * Format currency
 */
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format date for display
 */
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Sort indicator icon
 */
const SortIcon = ({ column, sortConfig }) => {
  if (sortConfig.key !== column) return <span className="sort-icon">↕</span>;
  return <span className="sort-icon">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>;
};

const Transactions = () => {
  const {
    transactions,
    loading,
    error,
    role,
    filters,
    sortConfig,
    updateFilters,
    updateSort,
    deleteTransaction,
  } = useFinancial();

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  // Handle search input
  const handleSearch = (e) => {
    updateFilters({ search: e.target.value });
  };

  // Handle category filter
  const handleCategoryFilter = (e) => {
    updateFilters({ category: e.target.value });
  };

  // Handle type filter
  const handleTypeFilter = (e) => {
    updateFilters({ type: e.target.value });
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await deleteTransaction(id);
      setShowDeleteConfirm(null);
    } catch (err) {
      console.error('Failed to delete transaction:', err);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="transactions-section">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading transactions...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="transactions-section">
        <div className="error-state">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="transactions-section">
      <div className="section-header">
        <h2>Transactions</h2>
        <div className="filters">
          <input
            type="text"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={handleSearch}
            aria-label="Search transactions"
          />
          <select
            value={filters.category}
            onChange={handleCategoryFilter}
            aria-label="Filter by category"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <select
            value={filters.type}
            onChange={handleTypeFilter}
            aria-label="Filter by type"
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p>No transactions found</p>
          <p>Try adjusting your filters or add a new transaction</p>
        </div>
      ) : (
        <div className="transaction-table">
          <table>
            <thead>
              <tr>
                <th onClick={() => updateSort('date')}>
                  Date <SortIcon column="date" sortConfig={sortConfig} />
                </th>
                <th onClick={() => updateSort('description')}>
                  Description <SortIcon column="description" sortConfig={sortConfig} />
                </th>
                <th onClick={() => updateSort('category')}>
                  Category <SortIcon column="category" sortConfig={sortConfig} />
                </th>
                <th onClick={() => updateSort('type')}>
                  Type <SortIcon column="type" sortConfig={sortConfig} />
                </th>
                <th onClick={() => updateSort('amount')}>
                  Amount <SortIcon column="amount" sortConfig={sortConfig} />
                </th>
                {role === 'admin' && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td>{formatDate(transaction.date)}</td>
                  <td>{transaction.description}</td>
                  <td>{transaction.category}</td>
                  <td>
                    <span className={`transaction-type ${transaction.type}`}>
                      {transaction.type}
                    </span>
                  </td>
                  <td className={transaction.amount >= 0 ? 'positive' : 'negative'}>
                    {formatCurrency(transaction.amount)}
                  </td>
                  {role === 'admin' && (
                    <td>
                      {showDeleteConfirm === transaction.id ? (
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button
                            onClick={() => handleDelete(transaction.id)}
                            style={{
                              padding: '0.25rem 0.5rem',
                              backgroundColor: '#e63946',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                            }}
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => setShowDeleteConfirm(null)}
                            style={{
                              padding: '0.25rem 0.5rem',
                              backgroundColor: '#6c757d',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                            }}
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setShowDeleteConfirm(transaction.id)}
                          style={{
                            padding: '0.25rem 0.5rem',
                            backgroundColor: 'transparent',
                            color: '#e63946',
                            border: '1px solid #e63946',
                            borderRadius: '4px',
                            cursor: 'pointer',
                          }}
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default React.memo(Transactions);