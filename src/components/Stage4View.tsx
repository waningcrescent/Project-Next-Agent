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
  UserCheck,
  RotateCcw,
  SlidersHorizontal,
  Lightbulb,
  CheckCheck
} from 'lucide-react';
import { Stage4Creative, CreativeConceptType } from '../types';

interface Stage4ViewProps {
  stage4: Stage4Creative;
  onSelectTopPick?: (conceptId: number, customNotes?: string) => void;
  isLoading?: boolean;
}

export const Stage4View: React.FC<Stage4ViewProps> = ({ 
  stage4,
  onSelectTopPick,
  isLoading = false
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [showOverridePanel, setShowOverridePanel] = useState<boolean>(false);
  const [customReasoning, setCustomReasoning] = useState<string>('');
  const [pendingConceptId, setPendingConceptId] = useState<number>(stage4.strongestRecommendationId);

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
  const isHumanOverridden = Boolean(stage4.isHumanOverridden || stage4.humanSelectedConceptId);

  const handleSelectConcept = (conceptId: number, notes?: string) => {
    if (onSelectTopPick && !isLoading) {
      onSelectTopPick(conceptId, notes || customReasoning);
      setShowOverridePanel(false);
    }
  };

  const getTypeIcon = (type: CreativeConceptType) => {
    switch (type) {
      case 'Humor': return <Smile className="w-3.5 h-3.5 text-amber-500" />;
      case 'Emotionally Resonant': return <Heart className="w-3.5 h-3.5 text-rose-500" />;
      case 'Visually-Led': return <Eye className="w-3.5 h-3.5 text-blue-500" />;
      case 'Tagline-Forward': return <Tag className="w-3.5 h-3.5 text-purple-500" />;
      case 'Minimal / Understated': return <MinusCircle className="w-3.5 h-3.5 text-slate-500" />;
      default: return <Sparkles className="w-3.5 h-3.5 text-slate-500" />;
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

        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2 text-xs text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200 font-medium italic">
            <Tag className="w-3.5 h-3.5 text-indigo-600" />
            <span>"{stage4.tagline}"</span>
          </div>
        </div>
      </div>

      {/* HUMAN CREATIVE DIRECTOR DECISION & OVERRIDE GATE */}
      <div className="p-4 sm:p-5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-3 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start space-x-3">
            <UserCheck className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-indigo-950">
                  Human Creative Director Decision Gate
                </h3>
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                  isHumanOverridden 
                    ? 'bg-purple-100 text-purple-800 border border-purple-200' 
                    : 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                }`}>
                  {isHumanOverridden ? 'Human Selection Active' : 'AI Evaluator Recommendation'}
                </span>
              </div>
              <p className="text-xs text-indigo-900/80 mt-0.5 font-medium">
                Review the 10 distinct creative archetypes below. You can confirm the AI recommendation or override it with any alternative concept to lead multi-market localization.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => setShowOverridePanel(!showOverridePanel)}
              className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-indigo-50 border border-indigo-300 text-indigo-900 text-xs font-bold flex items-center space-x-1.5 shadow-xs transition-all active:scale-95 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-600" />
              <span>{showOverridePanel ? 'Close Selector' : 'Change Top Pick'}</span>
            </button>
          </div>
        </div>

        {/* Expandable Override Selection Controls */}
        {showOverridePanel && (
          <div className="pt-3 border-t border-indigo-200/80 space-y-3 bg-white/80 p-3.5 rounded-xl border border-indigo-100 mt-2">
            <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wider block">
              Quick Pick Hero Archetype:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {stage4.concepts.map(c => {
                const isSelected = c.id === stage4.strongestRecommendationId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectConcept(c.id)}
                    disabled={isLoading}
                    className={`p-2.5 rounded-xl text-left border text-xs transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs font-bold'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-slate-50 font-medium'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] opacity-80 uppercase tracking-wider">Concept #{c.id}</span>
                      {isSelected && <CheckCheck className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <span className="text-[11px] line-clamp-1 font-semibold">{c.label}</span>
                    <span className={`text-[10px] mt-1 ${isSelected ? 'text-indigo-200' : 'text-slate-500'}`}>
                      {c.type}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Custom Notes input */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-2">
              <input
                type="text"
                value={customReasoning}
                onChange={(e) => setCustomReasoning(e.target.value)}
                placeholder="Optional Creative Director Rationale (e.g. Higher cut-through for Gen-Z humor)..."
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-indigo-500"
              />
              {isHumanOverridden && (
                <button
                  type="button"
                  onClick={() => handleSelectConcept(1, 'Reset to AI Evaluator Default Recommendation')}
                  disabled={isLoading}
                  className="whitespace-nowrap px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to Default</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* STRONGEST RECOMMENDATION HERO CARD */}
      <div className={`border-2 rounded-2xl p-5 sm:p-6 shadow-md relative overflow-hidden space-y-3 transition-all ${
        isHumanOverridden 
          ? 'bg-gradient-to-br from-purple-50/80 via-white to-slate-50 border-purple-500' 
          : 'bg-gradient-to-br from-indigo-50/70 via-white to-slate-50 border-indigo-500'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className={`px-3 py-1 rounded-full text-white font-extrabold text-[11px] uppercase tracking-wider flex items-center space-x-1.5 shadow-sm ${
              isHumanOverridden ? 'bg-purple-700' : 'bg-indigo-600'
            }`}>
              <Star className="w-3.5 h-3.5 fill-white" />
              <span>{isHumanOverridden ? 'Creative Director Designated Hero' : 'Designated Top Recommendation'}</span>
            </span>
            <span className="text-[10px] bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded border border-slate-200">
              Concept #{strongest.id} • {strongest.type}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold">
              {strongest.wordCount} words (≤50 Limit Passed)
            </span>
            <button
              onClick={() => handleCopy(strongest.id, strongest.copy)}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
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

        <div className="pt-2 border-t border-slate-200 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1">
            <span className={`text-[10px] uppercase font-bold tracking-wider block ${
              isHumanOverridden ? 'text-purple-800' : 'text-indigo-700'
            }`}>
              {isHumanOverridden ? 'Creative Director Strategic Rationale:' : 'Evaluator Strategic Rationale:'}
            </span>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              {stage4.strongestReasoning}
            </p>
          </div>

          {onSelectTopPick && (
            <div className="flex-shrink-0">
              <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Active Campaign Hero</span>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Filter Tabs & Concept Grid Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Humor', 'Emotionally Resonant', 'Visually-Led', 'Tagline-Forward', 'Minimal / Understated'].map(type => (
            <button
              key={type}
              onClick={() => setSelectedFilter(type)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all border cursor-pointer ${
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
          Showing {filteredConcepts.length} of 10 concepts • Click "Set as Top Pick" on any card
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
                  ? isHumanOverridden
                    ? 'border-purple-500 shadow-md ring-2 ring-purple-300/60 bg-purple-50/20'
                    : 'border-indigo-500 shadow-md ring-2 ring-indigo-300/60 bg-indigo-50/20'
                  : 'border-slate-200 hover:border-indigo-300 shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-800">
                    {getTypeIcon(c.type)}
                    <span>{c.label}</span>
                    <span className="text-[10px] text-slate-400 font-normal">#{c.id}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                      c.adheresToLimit ? 'text-emerald-700 bg-emerald-50 border border-emerald-200 font-bold' : 'text-rose-700 bg-rose-50'
                    }`}>
                      {c.wordCount}w / 50 max
                    </span>
                    <button
                      onClick={() => handleCopy(c.id, c.copy)}
                      className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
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

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 mt-2">
                {c.taglineUsed ? (
                  <div className="flex items-center space-x-1 text-[10px] text-indigo-700 italic line-clamp-1">
                    <Tag className="w-3 h-3 text-indigo-500 flex-shrink-0" />
                    <span>"{c.taglineUsed}"</span>
                  </div>
                ) : (
                  <span className="text-[10px] text-slate-400 font-medium">{c.type}</span>
                )}

                {/* Human Selection Button on Card */}
                {onSelectTopPick && (
                  <div>
                    {isWinner ? (
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold flex items-center space-x-1 ${
                        isHumanOverridden 
                          ? 'bg-purple-600 text-white shadow-2xs' 
                          : 'bg-indigo-600 text-white shadow-2xs'
                      }`}>
                        <Star className="w-3 h-3 fill-white" />
                        <span>Active Top Pick</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSelectConcept(c.id)}
                        disabled={isLoading}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-700 text-[10px] font-bold border border-slate-200 hover:border-indigo-600 transition-all active:scale-95 cursor-pointer disabled:opacity-50"
                      >
                        Set as Top Pick
                      </button>
                    )}
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
