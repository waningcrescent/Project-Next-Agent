import React, { useState } from 'react';
import { 
  Sparkles, 
  Smile, 
  Heart, 
  Eye, 
  Tag, 
  MinusCircle, 
  CheckCircle2, 
  Star, 
  Copy, 
  Check,
  AlertCircle
} from 'lucide-react';
import { Stage4Creative, CreativeConceptType } from '../types';

interface Stage4ViewProps {
  stage4: Stage4Creative;
}

export const Stage4View: React.FC<Stage4ViewProps> = ({ stage4 }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handleCopy = (id: number, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredConcepts = stage4.concepts.filter(c => {
    if (selectedFilter === 'All') return true;
    return c.type === selectedFilter;
  });

  const strongest = stage4.concepts.find(c => c.id === stage4.strongestRecommendationId) || stage4.concepts[0];

  const getTypeIcon = (type: CreativeConceptType) => {
    switch (type) {
      case 'Humor': return <Smile className="w-3.5 h-3.5 text-amber-400" />;
      case 'Emotionally Resonant': return <Heart className="w-3.5 h-3.5 text-rose-400" />;
      case 'Visually-Led': return <Eye className="w-3.5 h-3.5 text-blue-400" />;
      case 'Tagline-Forward': return <Tag className="w-3.5 h-3.5 text-purple-400" />;
      case 'Minimal / Understated': return <MinusCircle className="w-3.5 h-3.5 text-slate-400" />;
      default: return <Sparkles className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-sm">
            04
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                Stage 4 Evaluation
              </span>
              <span className="text-[10px] text-slate-400">• 10 Distinct Concepts (≤ 50 Words)</span>
            </div>
            <h2 className="text-base font-bold text-slate-800 tracking-tight">
              Creative Social Concepts for {stage4.brandName}
            </h2>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200 font-medium italic">
          <Tag className="w-3.5 h-3.5 text-indigo-600" />
          <span>"{stage4.tagline}"</span>
        </div>
      </div>

      {/* STRONGEST RECOMMENDATION HERO CARD */}
      <div className="bg-gradient-to-br from-indigo-50/70 via-white to-slate-50 border-2 border-indigo-500 rounded-2xl p-5 sm:p-6 shadow-md relative overflow-hidden space-y-3">
        <div className="flex items-center justify-between">
          <span className="px-3 py-1 rounded-full bg-indigo-600 text-white font-extrabold text-[11px] uppercase tracking-wider flex items-center space-x-1.5 shadow-sm">
            <Star className="w-3.5 h-3.5 fill-white" />
            <span>Single Strongest Recommendation</span>
          </span>
          <div className="flex items-center space-x-2">
            <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold">
              {strongest.wordCount} words (≤50 Limit Passed)
            </span>
            <button
              onClick={() => handleCopy(strongest.id, strongest.copy)}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
              title="Copy Copy Text"
            >
              {copiedId === strongest.id ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-slate-900 mb-1.5 flex items-center space-x-2">
            <span>{strongest.label}</span>
          </h3>
          <p className="text-base text-slate-800 font-semibold leading-relaxed bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
            "{strongest.copy}"
          </p>
        </div>

        {strongest.visualDescription && (
          <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-200">
            <strong className="text-slate-500 text-[10px] uppercase block font-bold">Visual / Storyboard Concept:</strong>
            <p className="text-[11px] text-slate-700 mt-0.5">{strongest.visualDescription}</p>
          </div>
        )}

        <div className="pt-2 border-t border-slate-200">
          <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-700 block mb-1">
            Evaluator Strategic Rationale:
          </span>
          <p className="text-xs text-slate-700 leading-relaxed">
            {stage4.strongestReasoning}
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Humor', 'Emotionally Resonant', 'Visually-Led', 'Tagline-Forward', 'Minimal / Understated'].map(type => (
            <button
              key={type}
              onClick={() => setSelectedFilter(type)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all border ${
                selectedFilter === type
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <span className="text-[11px] text-slate-500 font-mono">
          Showing {filteredConcepts.length} of 10 concepts
        </span>
      </div>

      {/* 10 Concepts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredConcepts.map(c => {
          const isWinner = c.id === stage4.strongestRecommendationId;
          return (
            <div
              key={c.id}
              className={`bg-white p-4 rounded-xl border flex flex-col justify-between transition-all ${
                isWinner
                  ? 'border-indigo-500 shadow-sm ring-1 ring-indigo-300'
                  : 'border-slate-200 hover:border-slate-300 shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-800">
                    {getTypeIcon(c.type)}
                    <span>{c.label}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                      c.adheresToLimit ? 'text-emerald-700 bg-emerald-50 border border-emerald-200 font-bold' : 'text-rose-700 bg-rose-50'
                    }`}>
                      {c.wordCount}w / 50 max
                    </span>
                    <button
                      onClick={() => handleCopy(c.id, c.copy)}
                      className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-700"
                      title="Copy"
                    >
                      {copiedId === c.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-800 leading-relaxed font-medium mb-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
                  "{c.copy}"
                </p>

                {c.visualDescription && (
                  <div className="text-[11px] text-slate-600 bg-slate-50/70 p-2 rounded border border-slate-200 mb-2">
                    <strong className="text-slate-400 uppercase text-[9px] block font-bold">Visual Concept:</strong>
                    <span>{c.visualDescription}</span>
                  </div>
                )}
              </div>

              {c.taglineUsed && (
                <div className="pt-2 border-t border-slate-100 flex items-center space-x-1 text-[10px] text-indigo-700 italic">
                  <Tag className="w-3 h-3 text-indigo-500 flex-shrink-0" />
                  <span className="line-clamp-1">Tagline: "{c.taglineUsed}"</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
