import React, { useState } from 'react';
import { analyzeComplexData } from '../services/geminiService';
import { BrainCircuit, Sparkles, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const DataArchitect: React.FC = () => {
  const [dataContext, setDataContext] = useState('');
  const [query, setQuery] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);

  const handleThink = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setAnalysis(''); // Clear previous
    try {
      const result = await analyzeComplexData(dataContext, query);
      setAnalysis(result);
    } catch (e) {
      console.error(e);
      setAnalysis('An error occurred during the reasoning process.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col gap-6">
      <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-6 rounded-xl shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <BrainCircuit className="w-6 h-6 text-teal-400" />
          <h2 className="text-xl font-bold">Deep Logic Architect</h2>
        </div>
        <p className="text-slate-300 text-sm mb-6">
          Powered by Gemini 3.0 Pro (Thinking Mode). Capable of complex schema design, algorithmic reasoning, and deep data classification.
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">Data Context (Optional)</label>
            <textarea
              value={dataContext}
              onChange={(e) => setDataContext(e.target.value)}
              placeholder="Paste raw JSON, SQL DDL, or unstructured data definitions here..."
              className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-sm font-mono focus:ring-2 focus:ring-teal-500 outline-none text-slate-200 h-24 resize-none"
            />
          </div>
          
          <div className="relative">
             <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">Complex Query</label>
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Describe the complex problem, e.g., 'Design a normalized SQL schema for a hospital management system handling text and numeric reports'..."
              className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-sm focus:ring-2 focus:ring-teal-500 outline-none text-slate-200 h-24 resize-none"
            />
            <button
              onClick={handleThink}
              disabled={loading || !query}
              className="absolute bottom-3 right-3 bg-teal-500 hover:bg-teal-400 text-slate-900 font-bold py-1.5 px-4 rounded-md text-sm flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Thinking...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Reason & Solve
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Output Area */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 p-8 overflow-y-auto">
        {loading ? (
           <div className="flex flex-col items-center justify-center h-full text-slate-400 animate-pulse">
             <BrainCircuit className="w-16 h-16 mb-4 text-indigo-100" />
             <p className="text-lg font-medium text-indigo-900">Analyzing Logic Paths...</p>
             <p className="text-sm">This may take longer than standard requests due to deep thinking budget.</p>
           </div>
        ) : analysis ? (
          <div className="markdown-body">
            <ReactMarkdown>{analysis}</ReactMarkdown>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-400">
            <p>Enter a query above to start the deep reasoning engine.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataArchitect;