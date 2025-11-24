import React, { useState } from 'react';
import { Transaction, TransactionType, Category } from '../types';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../constants';

interface TransactionFormProps {
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  onClose: () => void;
  initialType?: TransactionType;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({ 
  onAddTransaction, 
  onClose,
  initialType = TransactionType.EXPENSE
}) => {
  const [type, setType] = useState<TransactionType>(initialType);
  const [amount, setAmount] = useState<string>('');
  const [category, setCategory] = useState<string>(
    initialType === TransactionType.EXPENSE ? EXPENSE_CATEGORIES[0] : INCOME_CATEGORIES[0]
  );
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isNaN(Number(amount))) return;

    onAddTransaction({
      amount: parseFloat(amount),
      type,
      category,
      date,
      note
    });
    onClose();
  };

  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    // Reset category to first available for the new type
    if (newType === TransactionType.EXPENSE) {
      setCategory(EXPENSE_CATEGORIES[0]);
    } else {
      setCategory(INCOME_CATEGORIES[0]);
    }
  };

  const categories = type === TransactionType.EXPENSE ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
  const isExpense = type === TransactionType.EXPENSE;
  
  // Theme colors based on type
  const primaryColorClass = isExpense ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600';
  const ringColorClass = isExpense ? 'focus:ring-red-500' : 'focus:ring-green-500';
  const textColorClass = isExpense ? 'text-red-500' : 'text-green-500';
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-fade-in">
        <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800">
            {isExpense ? '新增支出' : '新增收入'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
          {/* Type Toggle */}
          <div className="flex bg-gray-100 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => handleTypeChange(TransactionType.EXPENSE)}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
                type === TransactionType.EXPENSE 
                  ? 'bg-white text-red-500 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              支出
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange(TransactionType.INCOME)}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
                type === TransactionType.INCOME 
                  ? 'bg-white text-green-500 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              收入
            </button>
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {isExpense ? '金額' : '金額'}
            </label>
            <div className="relative">
              <span className={`absolute left-3 top-2 ${textColorClass} text-lg font-bold`}>$</span>
              <input
                type="number"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className={`w-full pl-8 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 ${ringColorClass} focus:border-transparent outline-none text-2xl font-bold text-gray-800 placeholder-gray-300`}
                placeholder="0"
                autoFocus
                required
              />
            </div>
          </div>

          {/* Item Name (Formerly Note) - Moved Up */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">項目名稱</label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 ${ringColorClass} focus:border-transparent outline-none`}
              placeholder={isExpense ? "例如：午餐、計程車費..." : "例如：薪水、獎金..."}
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">分類</label>
            <div className="grid grid-cols-4 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`py-2 px-1 text-xs rounded-lg border transition-colors ${
                    category === cat 
                      ? `border-transparent ${isExpense ? 'bg-red-50 text-red-600 ring-1 ring-red-500' : 'bg-green-50 text-green-600 ring-1 ring-green-500'} font-bold` 
                      : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">日期</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 ${ringColorClass} focus:border-transparent outline-none`}
              required
            />
          </div>

          <button
            type="submit"
            className={`w-full py-3.5 ${primaryColorClass} text-white rounded-xl font-bold shadow-lg transition-transform active:scale-[0.98] mt-2`}
          >
            {isExpense ? '儲存支出' : '儲存收入'}
          </button>

        </form>
      </div>
    </div>
  );
};