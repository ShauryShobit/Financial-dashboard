import React, { useState } from 'react';
import { FinancialProvider, useFinancial } from './context/FinancialContext';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import Charts from './components/Charts';
import Transactions from './components/Transactions';
import Insights from './components/Insights';
import AddTransactionModal from './components/AddTransactionModal';

/**
 * Dashboard content - wrapped to access context
 */
const DashboardContent = () => {
  const { role } = useFinancial();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="main-content">
      {/* Summary Cards */}
      <SummaryCards />

      {/* Charts Section */}
      <Charts />

      {/* Transactions Section */}
      <div style={{ position: 'relative' }}>
        <Transactions />
        
        {/* Add Transaction Button - Admin Only */}
        {role === 'admin' && (
          <button
            className="add-transaction-btn"
            onClick={() => setIsModalOpen(true)}
            aria-label="Add new transaction"
          >
            <span>+</span> Add Transaction
          </button>
        )}
      </div>

      {/* Insights Section */}
      <Insights />

      {/* Add Transaction Modal */}
      <AddTransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
};

/**
 * Main App Component
 */
function App() {
  return (
    <FinancialProvider>
      <div className="app-container">
        <Header />
        <DashboardContent />
      </div>
    </FinancialProvider>
  );
}

export default App;