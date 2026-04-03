/**
 * API Service Layer
 * Simulates API calls with mock data and artificial delay
 * In production, replace with actual API endpoints
 */

import { mockTransactions } from './mockData';

// Simulate network delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Fetch all transactions
 * @returns {Promise<Array>} Array of transaction objects
 */
export const fetchTransactions = async () => {
  await delay(800); // Simulate API latency
  return [...mockTransactions];
};

/**
 * Add a new transaction
 * @param {Object} transaction - Transaction data
 * @returns {Promise<Object>} Created transaction
 */
export const addTransaction = async (transaction) => {
  await delay(500);
  const newTransaction = {
    ...transaction,
    id: Date.now(), // Generate unique ID
    amount: transaction.type === 'expense' ? -Math.abs(transaction.amount) : Math.abs(transaction.amount),
  };
  mockTransactions.push(newTransaction);
  return newTransaction;
};

/**
 * Update an existing transaction
 * @param {number} id - Transaction ID
 * @param {Object} updates - Updated transaction data
 * @returns {Promise<Object>} Updated transaction
 */
export const updateTransaction = async (id, updates) => {
  await delay(500);
  const index = mockTransactions.findIndex((t) => t.id === id);
  if (index === -1) {
    throw new Error('Transaction not found');
  }
  mockTransactions[index] = {
    ...mockTransactions[index],
    ...updates,
    amount: updates.type === 'expense' ? -Math.abs(updates.amount) : Math.abs(updates.amount),
  };
  return mockTransactions[index];
};

/**
 * Delete a transaction
 * @param {number} id - Transaction ID
 * @returns {Promise<boolean>} Success status
 */
export const deleteTransaction = async (id) => {
  await delay(300);
  const index = mockTransactions.findIndex((t) => t.id === id);
  if (index === -1) {
    throw new Error('Transaction not found');
  }
  mockTransactions.splice(index, 1);
  return true;
};