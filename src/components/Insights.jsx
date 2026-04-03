import React, { useMemo } from 'react';
import { useFinancial } from '../context/FinancialContext';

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
 * Insights component - generates data-driven insights from transactions
 */
const Insights = () => {
  const { allTransactions } = useFinancial();

  // Calculate insights
  const insights = useMemo(() => {
    if (allTransactions.length === 0) {
      return [];
    }

    const generatedInsights = [];

    // 1. Highest spending category
    const categorySpending = {};
    allTransactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        categorySpending[t.category] = (categorySpending[t.category] || 0) + Math.abs(t.amount);
      });

    const highestCategory = Object.entries(categorySpending).sort((a, b) => b[1] - a[1])[0];
    if (highestCategory) {
      generatedInsights.push({
        title: 'Highest Spending Category',
        value: `${highestCategory[0]} (${formatCurrency(highestCategory[1])})`,
      });
    }

    // 2. Month-over-month comparison
    const monthlyExpenses = {};
    allTransactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        const month = t.date.substring(0, 7);
        monthlyExpenses[month] = (monthlyExpenses[month] || 0) + Math.abs(t.amount);
      });

    const months = Object.keys(monthlyExpenses).sort();
    if (months.length >= 2) {
      const lastMonth = months[months.length - 1];
      const prevMonth = months[months.length - 2];
      const change = monthlyExpenses[lastMonth] - monthlyExpenses[prevMonth];
      const changePercent = ((change / monthlyExpenses[prevMonth]) * 100).toFixed(1);

      const lastMonthFormatted = new Date(lastMonth + '-01').toLocaleDateString('en-IN', {
        month: 'short',
        year: 'numeric',
      });
      const prevMonthFormatted = new Date(prevMonth + '-01').toLocaleDateString('en-IN', {
        month: 'short',
        year: 'numeric',
      });

      generatedInsights.push({
        title: 'Month-over-Month Change',
        value: `${change >= 0 ? '+' : ''}${formatCurrency(change)} (${change >= 0 ? '+' : ''}${changePercent}%) from ${prevMonthFormatted} to ${lastMonthFormatted}`,
      });
    }

    // 3. Average transaction size
    const avgTransaction =
      allTransactions.reduce((sum, t) => sum + Math.abs(t.amount), 0) / allTransactions.length;
    generatedInsights.push({
      title: 'Average Transaction',
      value: formatCurrency(avgTransaction),
    });

    // 4. Total transactions count
    generatedInsights.push({
      title: 'Total Transactions',
      value: `${allTransactions.length} (${allTransactions.filter((t) => t.type === 'income').length} income, ${allTransactions.filter((t) => t.type === 'expense').length} expenses)`,
    });

    // 5. Largest single transaction
    const largestTransaction = [...allTransactions].sort(
      (a, b) => Math.abs(b.amount) - Math.abs(a.amount)
    )[0];
    if (largestTransaction) {
      generatedInsights.push({
        title: 'Largest Transaction',
        value: `${largestTransaction.description} (${formatCurrency(largestTransaction.amount)})`,
      });
    }

    // 6. Income to expense ratio
    const totalIncome = allTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = Math.abs(
      allTransactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0)
    );
    if (totalExpenses > 0) {
      const ratio = (totalIncome / totalExpenses).toFixed(2);
      generatedInsights.push({
        title: 'Income to Expense Ratio',
        value: `${ratio}:1`,
      });
    }

    return generatedInsights;
  }, [allTransactions]);

  if (allTransactions.length === 0) {
    return (
      <div className="insights-section">
        <h2>Insights</h2>
        <div className="empty-state">
          <p>No data available for insights</p>
        </div>
      </div>
    );
  }

  return (
    <div className="insights-section">
      <h2>Insights</h2>
      <div className="insights-grid">
        {insights.map((insight, index) => (
          <div key={index} className="insight-card">
            <h4>{insight.title}</h4>
            <p>{insight.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default React.memo(Insights);