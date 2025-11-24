import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { Transaction, TransactionType } from '../types';
import { DEFAULT_CATEGORY_COLORS } from '../constants';

interface ChartsProps {
  transactions: Transaction[];
}

export const Charts: React.FC<ChartsProps> = ({ transactions }) => {
  const [chartType, setChartType] = useState<TransactionType>(TransactionType.EXPENSE);

  // 1. Prepare Data by Category based on type
  const targetTransactions = transactions.filter(t => t.type === chartType);
  const categoryData = targetTransactions.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.keys(categoryData).map(category => ({
    name: category,
    value: categoryData[category]
  })).sort((a, b) => b.value - a.value);

  // 2. Prepare Monthly Income vs Expense
  // For simplicity, let's show last 7 days containing data
  const dates = Array.from(new Set(transactions.map(t => t.date))).sort().slice(-7);
  
  const barData = dates.map((date: string) => {
    const dayTrans = transactions.filter(t => t.date === date);
    const income = dayTrans.filter(t => t.type === TransactionType.INCOME).reduce((sum, t) => sum + t.amount, 0);
    const expense = dayTrans.filter(t => t.type === TransactionType.EXPENSE).reduce((sum, t) => sum + t.amount, 0);
    return {
      date: date.substring(5), // Remove Year part for cleaner X-axis
      收入: income,
      支出: expense
    };
  });

  if (transactions.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center bg-white rounded-xl shadow-sm border border-gray-100 text-gray-400">
        數據不足，無法顯示圖表
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Breakdown */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-700">
                {chartType === TransactionType.EXPENSE ? '支出' : '收入'}分佈
            </h3>
            <div className="flex space-x-1 bg-gray-100 p-0.5 rounded-lg">
                <button
                    onClick={() => setChartType(TransactionType.EXPENSE)}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                        chartType === TransactionType.EXPENSE 
                        ? 'bg-white text-red-500 shadow-sm' 
                        : 'text-gray-500'
                    }`}
                >
                    支出
                </button>
                <button
                    onClick={() => setChartType(TransactionType.INCOME)}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                        chartType === TransactionType.INCOME 
                        ? 'bg-white text-green-500 shadow-sm' 
                        : 'text-gray-500'
                    }`}
                >
                    收入
                </button>
            </div>
        </div>

        {pieData.length > 0 ? (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={DEFAULT_CATEGORY_COLORS[entry.name] || '#9CA3AF'} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-32 flex items-center justify-center text-gray-400">
             {chartType === TransactionType.EXPENSE ? '無支出紀錄' : '無收入紀錄'}
          </div>
        )}
      </div>

      {/* Trend */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-700 mb-4">近期收支趨勢</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={barData}
              margin={{ top: 5, right: 5, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
              <XAxis dataKey="date" tick={{fontSize: 12}} stroke="#9CA3AF" />
              <YAxis tick={{fontSize: 12}} stroke="#9CA3AF" />
              <Tooltip 
                cursor={{fill: '#F3F4F6'}}
                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
              />
              <Legend wrapperStyle={{paddingTop: '10px'}} />
              <Bar dataKey="收入" fill="#10B981" radius={[4, 4, 0, 0]} barSize={20} />
              <Bar dataKey="支出" fill="#EF4444" radius={[4, 4, 0, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};