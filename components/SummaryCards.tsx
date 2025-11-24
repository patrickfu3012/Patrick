import React from 'react';
import { Transaction, TransactionType } from '../types';

interface SummaryCardsProps {
  transactions: Transaction[];
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ transactions }) => {
  const income = transactions
    .filter(t => t.type === TransactionType.INCOME)
    .reduce((sum, t) => sum + t.amount, 0);
    
  const expense = transactions
    .filter(t => t.type === TransactionType.EXPENSE)
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="grid grid-cols-3 gap-3 mb-6">
      {/* Balance */}
      <div className="col-span-3 bg-gray-800 text-white rounded-xl p-4 shadow-md flex flex-col justify-center items-center">
        <span className="text-gray-400 text-xs uppercase tracking-wider mb-1">總結餘</span>
        <span className="text-3xl font-bold tracking-tight">${balance.toLocaleString()}</span>
      </div>

      {/* Income */}
      <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mb-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
          </svg>
        </div>
        <span className="text-xs text-gray-500">收入</span>
        <span className="text-sm font-bold text-gray-800 mt-1">${income.toLocaleString()}</span>
      </div>

      {/* Expense */}
      <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
        <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mb-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
          </svg>
        </div>
        <span className="text-xs text-gray-500">支出</span>
        <span className="text-sm font-bold text-gray-800 mt-1">${expense.toLocaleString()}</span>
      </div>

       {/* Count */}
       <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mb-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <span className="text-xs text-gray-500">筆數</span>
        <span className="text-sm font-bold text-gray-800 mt-1">{transactions.length}</span>
      </div>
    </div>
  );
};
