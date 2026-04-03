import React from 'react';
import { useFinancial } from '../context/FinancialContext';

/**
 * Format currency with proper formatting
 */
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const SummaryCards = () => {
  const { summary } = useFinancial();

  const cards = [
    {
      label: 'Total Balance',
      value: summary.totalBalance,
      className: summary.totalBalance >= 0 ? 'positive' : 'negative',
      type: '',
    },
    {
      label: 'Total Income',
      value: summary.totalIncome,
      className: 'positive',
      type: 'income',
    },
    {
      label: 'Total Expenses',
      value: summary.totalExpenses,
      className: 'negative',
      type: 'expense',
    },
    {
      label: 'Savings Rate',
      value: `${summary.savingsRate.toFixed(1)}%`,
      className: summary.savingsRate >= 0 ? 'positive' : 'negative',
      type: 'savings',
    },
  ];

  return (
    <div className="summary-cards">
      {cards.map((card) => (
        <div key={card.label} className={`summary-card ${card.type}`}>
          <p className="card-label">{card.label}</p>
          <p className={`card-value ${card.className}`}>{card.value}</p>
        </div>
      ))}
    </div>
  );
};

export default React.memo(SummaryCards);