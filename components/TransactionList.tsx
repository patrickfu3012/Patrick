import React, { useState } from 'react';
import { Transaction, TransactionType } from '../types';
import { DEFAULT_CATEGORY_COLORS } from '../constants';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete }) => {
  const [filter, setFilter] = useState<'ALL' | TransactionType>('ALL');

  const filteredTransactions = transactions.filter(t => {
    if (filter === 'ALL') return true;
    return t.type === filter;
  });

  // Calculate totals
  const totalAmount = filteredTransactions.reduce((sum, t) => {
    if (filter === 'ALL') {
      return sum + (t.type === TransactionType.INCOME ? t.amount : -t.amount);
    }
    return sum + t.amount;
  }, 0);

  // Group transactions by date
  const groupedTransactions = filteredTransactions.reduce((groups, transaction) => {
    const date = transaction.date;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(transaction);
    return groups;
  }, {} as Record<string, Transaction[]>);

  // Sort dates descending
  const sortedDates = Object.keys(groupedTransactions).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

  return (
    <div className="space-y-4 pb-24">
      {/* Filter Tabs */}
      {transactions.length > 0 && (
        <div className="flex bg-gray-200 p-1 rounded-lg mx-1 mb-2">
          <button
            onClick={() => setFilter('ALL')}
            className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${
              filter === 'ALL' 
                ? 'bg-white text-gray-800 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            全部
          </button>
          <button
            onClick={() => setFilter(TransactionType.INCOME)}
            className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${
              filter === TransactionType.INCOME 
                ? 'bg-white text-green-600 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            收入
          </button>
          <button
            onClick={() => setFilter(TransactionType.EXPENSE)}
            className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${
              filter === TransactionType.EXPENSE 
                ? 'bg-white text-red-600 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            支出
          </button>
        </div>
      )}

      {/* Total Summary Block */}
      {transactions.length > 0 && (
        <div className="mx-1 mb-2 bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex justify-between items-center">
           <div className="text-sm text-gray-500 font-medium">
             {filter === 'ALL' ? '總結餘' : (filter === TransactionType.INCOME ? '總收入' : '總支出')}
           </div>
           <div className={`text-2xl font-bold ${
             filter === TransactionType.EXPENSE ? 'text-red-500' : 
             filter === TransactionType.INCOME ? 'text-green-500' : 
             totalAmount >= 0 ? 'text-gray-800' : 'text-red-500'
           }`}>
             {filter === TransactionType.EXPENSE ? '-' : (totalAmount > 0 && filter !== 'ALL' ? '+' : '')}
             ${Math.abs(totalAmount).toLocaleString()}
           </div>
        </div>
      )}

      {filteredTransactions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <p>{transactions.length === 0 ? "暫無交易紀錄，點擊「+」新增" : "沒有符合篩選條件的紀錄"}</p>
        </div>
      ) : (
        sortedDates.map(date => {
          const dailyGroup = groupedTransactions[date];
          const dailyIncome = dailyGroup.filter(t => t.type === TransactionType.INCOME).reduce((sum, t) => sum + t.amount, 0);
          const dailyExpense = dailyGroup.filter(t => t.type === TransactionType.EXPENSE).reduce((sum, t) => sum + t.amount, 0);
          
          return (
          <div key={date} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
            <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex justify-between items-center">
               <span className="text-sm font-medium text-gray-500">{date}</span>
               <div className="text-xs font-bold">
                 {filter === 'ALL' ? (
                    <div className="flex space-x-3">
                        {dailyIncome > 0 && <span className="text-green-600">+{dailyIncome.toLocaleString()}</span>}
                        {dailyExpense > 0 && <span className="text-red-500">-{dailyExpense.toLocaleString()}</span>}
                    </div>
                 ) : (
                     <span className={filter === TransactionType.INCOME ? 'text-green-600' : 'text-red-500'}>
                        {filter === TransactionType.INCOME ? '+' : '-'}${Math.abs(filter === TransactionType.INCOME ? dailyIncome : dailyExpense).toLocaleString()}
                     </span>
                 )}
               </div>
            </div>
            <ul>
              {groupedTransactions[date].map(t => (
                <li key={t.id} className="group flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b last:border-b-0 border-gray-100 relative">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-sm flex-shrink-0"
                      style={{ backgroundColor: DEFAULT_CATEGORY_COLORS[t.category] || '#9CA3AF' }}
                    >
                      {t.category.substring(0, 1)}
                    </div>
                    <div className="flex flex-col">
                      {/* Display Note as main text if exists, otherwise Category */}
                      <p className="font-medium text-gray-800 leading-tight">{t.note || t.category}</p>
                      {/* Display Category as sub text if Note exists */}
                      {t.note && <p className="text-xs text-gray-400 mt-0.5">{t.category}</p>}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`font-bold ${t.type === TransactionType.INCOME ? 'text-green-500' : 'text-gray-900'}`}>
                      {t.type === TransactionType.INCOME ? '+' : '-'}${t.amount.toLocaleString()}
                    </span>
                    <button 
                      onClick={() => onDelete(t.id)}
                      className="text-gray-300 hover:text-red-500 transition-colors p-1"
                      title="刪除"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })
      )}
    </div>
  );
};