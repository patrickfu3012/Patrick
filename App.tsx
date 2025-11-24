import React, { useState, useEffect } from 'react';
import { Transaction, TransactionType } from './types';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { SummaryCards } from './components/SummaryCards';
import { Charts } from './components/Charts';
import { AIAdvisor } from './components/AIAdvisor';

// Persistence Helper
const STORAGE_KEY = 'smart_ledger_transactions';
const loadTransactions = (): Transaction[] => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
};
const saveTransactions = (transactions: Transaction[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
};

enum View {
  DASHBOARD = 'DASHBOARD',
  LIST = 'LIST',
  SETTINGS = 'SETTINGS'
}

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [formType, setFormType] = useState<TransactionType | null>(null);
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);

  // Load data on mount
  useEffect(() => {
    setTransactions(loadTransactions());
  }, []);

  // Save data on change
  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  const addTransaction = (newTx: Omit<Transaction, 'id'>) => {
    const transaction: Transaction = {
      ...newTx,
      id: Date.now().toString() // Simple ID gen
    };
    setTransactions(prev => [transaction, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    if (window.confirm('確定要刪除這筆紀錄嗎？')) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pb-20 max-w-md mx-auto shadow-2xl relative overflow-hidden">
      
      {/* Header */}
      <header className="bg-white px-6 pt-8 pb-4 sticky top-0 z-20 shadow-sm">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-extrabold text-gray-800 tracking-tight">智匯記帳</h1>
          <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-xs">
             AI
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="px-4 py-6 min-h-[calc(100vh-160px)] overflow-y-auto no-scrollbar">
        
        {currentView === View.DASHBOARD && (
          <div className="animate-fade-in">
             <SummaryCards transactions={transactions} />
             <AIAdvisor transactions={transactions} />
             <Charts transactions={transactions} />
          </div>
        )}

        {currentView === View.LIST && (
          <div className="animate-fade-in">
             <div className="flex justify-between items-end mb-4 px-2">
               <h2 className="text-xl font-bold text-gray-800">交易明細</h2>
               <span className="text-sm text-gray-500">共 {transactions.length} 筆</span>
             </div>
             <TransactionList transactions={transactions} onDelete={deleteTransaction} />
          </div>
        )}

      </main>

      {/* Floating Add Buttons (Split for Income/Expense inputs) */}
      <div className="fixed bottom-24 right-6 flex flex-col items-end space-y-3 z-30">
        {/* Income Button */}
        <div className="flex items-center space-x-2 group">
          <span className="bg-white text-gray-600 px-2 py-1 rounded-md text-xs shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
            記收入
          </span>
          <button
            onClick={() => setFormType(TransactionType.INCOME)}
            className="w-12 h-12 bg-green-500 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-green-600 hover:scale-105 transition-all focus:outline-none ring-4 ring-green-100"
            aria-label="新增收入"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>

        {/* Expense Button */}
        <div className="flex items-center space-x-2 group">
           <span className="bg-white text-gray-600 px-2 py-1 rounded-md text-xs shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
            記支出
          </span>
          <button
            onClick={() => setFormType(TransactionType.EXPENSE)}
            className="w-14 h-14 bg-red-500 text-white rounded-full shadow-xl flex items-center justify-center hover:bg-red-600 hover:scale-105 transition-all focus:outline-none ring-4 ring-red-100"
            aria-label="新增支出"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center z-20">
        <button 
          onClick={() => setCurrentView(View.DASHBOARD)}
          className={`flex flex-col items-center space-y-1 ${currentView === View.DASHBOARD ? 'text-primary' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-[10px] font-medium">總覽</span>
        </button>

        <button 
          onClick={() => setCurrentView(View.LIST)}
          className={`flex flex-col items-center space-y-1 ${currentView === View.LIST ? 'text-primary' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <span className="text-[10px] font-medium">明細</span>
        </button>
        
        <button 
          className="flex flex-col items-center space-y-1 text-gray-300 cursor-not-allowed"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="text-[10px] font-medium">設定</span>
        </button>
      </nav>

      {/* Modals */}
      {formType && (
        <TransactionForm 
          initialType={formType}
          onAddTransaction={addTransaction} 
          onClose={() => setFormType(null)} 
        />
      )}

    </div>
  );
};

export default App;