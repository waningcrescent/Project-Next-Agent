import React, { useState } from 'react';
import Markdown from 'react-markdown';
import { X, Copy, Check, FileText, Download, Eye, Code2 } from 'lucide-react';
import { SignalReport } from '../types';

interface ReportViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: SignalReport | null;
}

export const ReportViewerModal: React.FC<ReportViewerModalProps> = ({
  isOpen,
  onClose,
  report
}) => {
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<'formatted' | 'raw'>('formatted');

  if (!isOpen || !report) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(report.rawMarkdownReport);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([report.rawMarkdownReport], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = `Unilever_ProjectNEXT_Report_${report.input.trendTitle.replace(/\s+/g, '_')}.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center border border-indigo-200 shadow-xs flex-shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-800 tracking-tight">
                Project NEXT — Full 7-Stage Structured Report
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Structured evaluative assessment with bolded metrics, italicized rationales, and stage checkpoints
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 self-end sm:self-auto">
            {/* View Mode Toggle */}
            <div className="flex bg-slate-200/80 p-0.5 rounded-lg border border-slate-200 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setViewMode('formatted')}
                className={`px-2.5 py-1 rounded-md flex items-center space-x-1.5 transition-all cursor-pointer ${
                  viewMode === 'formatted'
                    ? 'bg-white text-indigo-700 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Formatted View</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('raw')}
                className={`px-2.5 py-1 rounded-md flex items-center space-x-1.5 transition-all cursor-pointer ${
                  viewMode === 'raw'
                    ? 'bg-white text-indigo-700 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Raw Markdown</span>
              </button>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 shadow-xs transition-colors cursor-pointer"
              title="Copy Markdown to Clipboard"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-xs font-semibold text-white shadow-xs transition-colors cursor-pointer"
              title="Download as .md file"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Download .md</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 bg-white select-text">
          {viewMode === 'formatted' ? (
            <div className="markdown-body prose max-w-none text-slate-800 space-y-4">
              <Markdown
                components={{
                  h1: ({ children }) => (
                    <h1 className="text-xl sm:text-2xl font-black text-slate-900 pb-3 border-b-2 border-slate-200 tracking-tight">
                      {children}
                    </h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-base sm:text-lg font-extrabold text-indigo-900 mt-6 pt-2 pb-1.5 border-b border-indigo-100 flex items-center space-x-2 tracking-tight">
                      <span>{children}</span>
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-sm font-bold text-slate-900 mt-4 mb-2 tracking-wide uppercase">
                      {children}
                    </h3>
                  ),
                  h4: ({ children }) => (
                    <h4 className="text-xs font-bold text-slate-800 mt-3 mb-1.5 tracking-wide">
                      {children}
                    </h4>
                  ),
                  p: ({ children }) => (
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed my-2">
                      {children}
                    </p>
                  ),
                  strong: ({ children }) => (
                    <strong className="font-bold text-slate-900 bg-slate-100/70 px-1 py-0.5 rounded text-inherit">
                      {children}
                    </strong>
                  ),
                  em: ({ children }) => (
                    <em className="italic text-slate-700 font-normal">
                      {children}
                    </em>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-indigo-500 bg-indigo-50/60 p-3.5 sm:p-4 rounded-r-xl my-3 text-xs sm:text-sm text-indigo-950 font-medium leading-relaxed italic shadow-xs">
                      {children}
                    </blockquote>
                  ),
                  ul: ({ children }) => (
                    <ul className="list-disc list-outside ml-5 space-y-1.5 text-xs sm:text-sm text-slate-700 my-2">
                      {children}
                    </ul>
                  ),
                  li: ({ children }) => (
                    <li className="leading-relaxed">
                      {children}
                    </li>
                  ),
                  hr: () => (
                    <hr className="my-6 border-slate-200" />
                  ),
                  code: ({ children }) => (
                    <code className="bg-slate-100 text-indigo-700 px-1.5 py-0.5 rounded text-xs font-mono border border-slate-200">
                      {children}
                    </code>
                  )
                }}
              >
                {report.rawMarkdownReport}
              </Markdown>
            </div>
          ) : (
            <div className="font-mono text-xs text-slate-800 bg-slate-50 p-5 rounded-xl border border-slate-200 whitespace-pre-wrap leading-relaxed">
              {report.rawMarkdownReport}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Signal: <strong className="text-slate-800 font-semibold">{report.input.trendTitle}</strong></span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 font-semibold transition-colors cursor-pointer border border-slate-200 shadow-xs"
          >
            Close Report
          </button>
        </div>

      </div>
    </div>
  );
};

