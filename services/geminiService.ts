import { GoogleGenAI } from "@google/genai";
import { Transaction, TransactionType } from '../types';

// Initialize Gemini Client
// Note: In a real production app, backend proxy is recommended to hide API key.
// For this demo, we use the environment variable directly as requested.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeFinances = async (transactions: Transaction[]): Promise<string> => {
  try {
    if (transactions.length === 0) {
      return "目前沒有交易紀錄，請先新增幾筆資料後再進行分析。";
    }

    // Prepare data summary for the model to reduce token usage
    const recentTransactions = transactions.slice(0, 50); // Analyze last 50 transactions
    const totalIncome = transactions
      .filter(t => t.type === TransactionType.INCOME)
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = transactions
      .filter(t => t.type === TransactionType.EXPENSE)
      .reduce((sum, t) => sum + t.amount, 0);

    const dataSummary = JSON.stringify({
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
      recentTransactions: recentTransactions.map(t => ({
        date: t.date,
        type: t.type,
        category: t.category,
        amount: t.amount,
        note: t.note
      }))
    });

    const prompt = `
      你是一位專業且友善的財務顧問。請根據以下的 JSON 格式交易數據（這是使用者的近期帳務），用繁體中文提供簡短的財務分析與建議。
      
      數據：
      ${dataSummary}

      請包含以下幾點：
      1. 收支概況點評。
      2. 主要支出類別分析。
      3. 一個具體的省錢或理財建議。
      
      請使用 Markdown 格式，語氣輕鬆但專業。
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "無法生成分析結果，請稍後再試。";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "AI 分析暫時無法使用，請檢查網路連線或 API 金鑰設定。";
  }
};
