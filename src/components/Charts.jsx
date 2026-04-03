import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useFinancial } from '../context/FinancialContext';

// Color palette for charts
const COLORS = ['#4361ee', '#2ec4b6', '#e63946', '#f4a261', '#6366f1', '#34d399', '#f87171', '#fbbf24'];

/**
 * Format currency for tooltips
 */
const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(value);
};

/**
 * Balance Trend Chart - Time-based visualization
 */
const BalanceTrendChart = React.memo(({ data }) => {
  return (
    <div className="chart-container">
      <h3>Balance Trend Over Time</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
          <XAxis dataKey="month" stroke="var(--text-secondary)" />
          <YAxis stroke="var(--text-secondary)" tickFormatter={formatCurrency} />
          <Tooltip formatter={(value) => formatCurrency(value)} />
          <Legend />
          <Line
            type="monotone"
            dataKey="income"
            stroke="#2ec4b6"
            strokeWidth={2}
            name="Income"
            dot={{ fill: '#2ec4b6' }}
          />
          <Line
            type="monotone"
            dataKey="expenses"
            stroke="#e63946"
            strokeWidth={2}
            name="Expenses"
            dot={{ fill: '#e63946' }}
          />
          <Line
            type="monotone"
            dataKey="balance"
            stroke="#4361ee"
            strokeWidth={2}
            name="Net Balance"
            dot={{ fill: '#4361ee' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
});

/**
 * Spending by Category Chart - Categorical visualization
 */
const CategoryChart = React.memo(({ data }) => {
  return (
    <div className="chart-container">
      <h3>Spending by Category</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
          <XAxis dataKey="category" stroke="var(--text-secondary)" />
          <YAxis stroke="var(--text-secondary)" tickFormatter={formatCurrency} />
          <Tooltip formatter={(value) => formatCurrency(value)} />
          <Bar dataKey="amount" fill="#4361ee" name="Amount" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
});

/**
 * Expense Distribution Pie Chart
 */
const ExpenseDistributionChart = React.memo(({ data }) => {
  return (
    <div className="chart-container">
      <h3>Expense Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ category, percent }) => `${category}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => formatCurrency(value)} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
});

/**
 * Main Charts component that prepares data from transactions
 */
const Charts = () => {
  const { allTransactions } = useFinancial();

  // Prepare balance trend data (monthly)
  const balanceTrendData = useMemo(() => {
    const monthlyData = {};

    allTransactions.forEach((t) => {
      const month = t.date.substring(0, 7); // YYYY-MM
      if (!monthlyData[month]) {
        monthlyData[month] = { month, income: 0, expenses: 0, balance: 0 };
      }
      if (t.type === 'income') {
        monthlyData[month].income += t.amount;
      } else {
        monthlyData[month].expenses += Math.abs(t.amount);
      }
    });

    // Calculate running balance and format
    let runningBalance = 0;
    return Object.values(monthlyData)
      .sort((a, b) => a.month.localeCompare(b.month))
      .map((item) => {
        runningBalance += item.income - item.expenses;
        return {
          ...item,
          balance: runningBalance,
          month: new Date(item.month + '-01').toLocaleDateString('en-IN', {
            month: 'short',
            year: 'numeric',
          }),
        };
      });
  }, [allTransactions]);

  // Prepare category spending data
  const categoryData = useMemo(() => {
    const categoryMap = {};

    allTransactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        if (!categoryMap[t.category]) {
          categoryMap[t.category] = { category: t.category, amount: 0 };
        }
        categoryMap[t.category].amount += Math.abs(t.amount);
      });

    return Object.values(categoryMap).sort((a, b) => b.amount - a.amount);
  }, [allTransactions]);

  // Prepare expense distribution data for pie chart
  const distributionData = useMemo(() => {
    return categoryData.map((item) => ({
      category: item.category,
      value: item.amount,
    }));
  }, [categoryData]);

  return (
    <div className="charts-section">
      <BalanceTrendChart data={balanceTrendData} />
      <CategoryChart data={categoryData} />
      <ExpenseDistributionChart data={distributionData} />
    </div>
  );
};

export default Charts;