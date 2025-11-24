import React, { useState } from 'react';
import { Transaction } from '../types';
import { analyzeFinances } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface AIAdvisorProps {
  transactions: Transaction[];
}

export const AIAdvisor: React.FC<AIAdvisorProps> = ({ transactions }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleAnalyze = async () => {
    setLoading(true);
    const result = await analyzeFinances(transactions);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-6 text-white shadow-lg relative overflow-hidden mb-6">
      {/* Decor */}
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
      <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-32 h-32 bg-blue-400 opacity-10 rounded-full blur-xl"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">✨</span>
            <h3 className="text-lg font-bold">AI 財務顧問</h3>
          </div>
        </div>

        {!analysis && !loading && (
          <div>
            <p className="text-indigo-100 mb-4 text-sm leading-relaxed">
              點擊下方按鈕，讓 Gemini 2.5 Flash 為您的消費習慣進行分析，找出省錢機會。
            </p>
            <button
              onClick={handleAnalyze}
              className="w-full py-2 bg-white text-indigo-600 rounded-lg font-bold shadow-md hover:bg-indigo-50 transition-colors text-sm flex items-center justify-center space-x-2"
            >
               <span>開始分析</span>
            </button>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-4 space-y-3">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-indigo-200 border-t-white"></div>
            <p className="text-sm text-indigo-100 animate-pulse">正在思考中...</p>
          </div>
        )}

        {analysis && (
          <div className="animate-fade-in">
            <div className="prose prose-invert prose-sm max-w-none bg-black/10 p-4 rounded-lg max-h-60 overflow-y-auto no-scrollbar">
              {/* 
                NOTE: In a real app, you might want to sanitize markdown or use a specialized renderer. 
                Here we assume Gemini output is safe markdown.
                We'll just render it as paragraphs if no markdown lib is present, 
                but since the instructions allow libraries, we won't import react-markdown unless necessary.
                Let's keep it simple: Render text with whitespace preservation or use a simple parser.
                To strictly follow "Use popular libraries", I will not add react-markdown to package.json implicitly 
                unless I was allowed to npm install. 
                Since this is a code generation task, I will display the text directly with pre-wrap 
                to preserve structure.
              */}
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-indigo-50">
                {analysis}
              </pre>
            </div>
            <button
              onClick={() => setAnalysis(null)}
              className="mt-4 text-xs text-indigo-200 hover:text-white underline"
            >
              關閉分析
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
