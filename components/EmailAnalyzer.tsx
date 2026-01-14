import React, { useState } from 'react';
import { generateEmailReport } from '../services/geminiService';
import { FileText, Download, Send, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const EmailAnalyzer: React.FC = () => {
  const [input, setInput] = useState('');
  const [instructions, setInstructions] = useState('Summarize key points and action items.');
  const [report, setReport] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const result = await generateEmailReport(input, instructions);
      setReport(result);
    } catch (e) {
      console.error(e);
      setReport('Error generating report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([report], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "report.md";
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="h-full flex flex-col md:flex-row gap-6">
      <div className="flex-1 flex flex-col gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex-1 flex flex-col">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-slate-800">
            <FileText className="w-5 h-5 text-blue-600" />
            Source Content
          </h2>
          <textarea
            className="flex-1 w-full p-4 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
            placeholder="Paste email thread, meeting notes, or CSV data here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <div className="mt-4 flex gap-2">
             <input 
                type="text"
                className="flex-1 p-2 border border-slate-200 rounded-lg text-sm"
                placeholder="Custom instructions (e.g., 'Extract dates and costs')"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
             />
            <button
              onClick={handleAnalyze}
              disabled={loading || !input}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              Generate Report
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-4">
          <h2 className="text-lg font-semibold text-slate-800">Generated Report</h2>
          {report && (
            <button 
              onClick={handleDownload}
              className="text-slate-500 hover:text-blue-600 transition-colors p-2 rounded-full hover:bg-blue-50"
              title="Download Report"
            >
              <Download className="w-5 h-5" />
            </button>
          )}
        </div>
        <div className="flex-1 overflow-y-auto pr-2 markdown-body">
          {report ? (
            <ReactMarkdown>{report}</ReactMarkdown>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400">
              <FileText className="w-12 h-12 mb-2 opacity-20" />
              <p>Report will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmailAnalyzer;