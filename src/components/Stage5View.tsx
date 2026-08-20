import React, { useState, useEffect } from 'react';
import { 
  Globe, 
  UserCheck, 
  HelpCircle, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  MessageSquare,
  AlertCircle,
  FileCheck,
  Languages
} from 'lucide-react';
import { Stage5Localization } from '../types';

interface Stage5ViewProps {
  stage5: Stage5Localization;
  brandName?: string;
  category?: string;
  onFinalizeLocalization: (answers: Record<string, string>) => void;
  onProceedToStage6?: () => void;
  isLoading?: boolean;
}

export const Stage5View: React.FC<Stage5ViewProps> = ({
  stage5,
  brandName = '',
  category = '',
  onFinalizeLocalization,
  onProceedToStage6,
  isLoading = false
}) => {
  // Initialize answers state with existing or empty answers for each candidate market
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    stage5.candidateMarkets.forEach(m => {
      init[m.market] = stage5.humanAnswersProvided?.[m.market] || '';
    });
    return init;
  });

  // Re-sync answers when stage5 or brand changes
  useEffect(() => {
    const init: Record<string, string> = {};
    stage5.candidateMarkets.forEach(m => {
      init[m.market] = stage5.humanAnswersProvided?.[m.market] || '';
    });
    setAnswers(init);
  }, [stage5]);

  const handleAnswerChange = (market: string, val: string) => {
    setAnswers(prev => ({ ...prev, [market]: val }));
  };

  const getSuggestedAnswers = (): Record<string, string> => {
    const suggested: Record<string, string> = {};
    const brandLower = brandName.toLowerCase();
    const isHomeCare = category.toLowerCase().includes('home') || brandLower.includes('surf') || brandLower.includes('omo') || brandLower.includes('rin');
    const isDeo = brandLower.includes('rexona') || brandLower.includes('degree') || brandLower.includes('sure') || brandLower.includes('axe');

    stage5.candidateMarkets.forEach(m => {
      const marketLower = m.market.toLowerCase();
      if (isHomeCare) {
        if (marketLower.includes('india')) {
          suggested[m.market] = 'Prioritize quick-commerce 10-min delivery bundles (Blinkit/Zepto) with Hinglish Daag Acche Hain parenting play messaging.';
        } else if (marketLower.includes('uk') || marketLower.includes('united kingdom')) {
          suggested[m.market] = 'Focus on weekend sports muddy kit wash-out and cold-water enzyme cycle performance; feature supermarket availability.';
        } else if (marketLower.includes('brazil')) {
          suggested[m.market] = 'Highlight weekend football and running grimes removal with OMO heavy-duty wash cycle in major supermarkets.';
        } else if (marketLower.includes('australia')) {
          suggested[m.market] = 'Emphasize grassroots rugby and weekend sports red dirt removal; tag local grocery chains.';
        } else {
          suggested[m.market] = 'Focus on tough stain removal in one wash across national grocery retail channels.';
        }
      } else if (isDeo) {
        if (marketLower.includes('india')) {
          suggested[m.market] = 'Highlight 72-hour commuter heat and crowded transit protection with 10-minute quick-commerce delivery.';
        } else if (marketLower.includes('spain') || marketLower.includes('europe')) {
          suggested[m.market] = 'Align with summer festival lifestyle and nonstop dance motion-activated defense.';
        } else if (marketLower.includes('us') || marketLower.includes('united states')) {
          suggested[m.market] = 'Tag active fitness creators and emphasize thermal sweat breakthrough defense with link in bio.';
        } else {
          suggested[m.market] = 'Emphasize high-temperature motion defense and reliable freshness.';
        }
      } else {
        // Skincare / Beauty / Others
        if (marketLower.includes('india')) {
          suggested[m.market] = 'Prioritize quick-commerce 10-min delivery banners (Blinkit/Zepto) ahead of the festive wedding rush; use vibrant Hinglish tone with zero-mess messaging.';
        } else if (marketLower.includes('uk') || marketLower.includes('united kingdom')) {
          suggested[m.market] = 'Focus on autumn drizzle barrier defense; feature Boots in-store/online availability and self-deprecating weather humor.';
        } else if (marketLower.includes('us') || marketLower.includes('united states')) {
          suggested[m.market] = 'Highlight clinical dermatologist barrier repair (+140% hydration) with direct TikTok shop link in bio.';
        } else if (marketLower.includes('brazil')) {
          suggested[m.market] = 'Emphasize post-beach/sports barrier recovery and Droga Raia retail availability.';
        } else {
          suggested[m.market] = 'Proceed with national e-commerce channels and standard seasonal skincare positioning.';
        }
      }
    });
    return suggested;
  };

  const handlePreFillSuggestedAnswers = () => {
    const suggested = getSuggestedAnswers();
    setAnswers(suggested);
  };

  const handleQuickInstantConfirmAll = () => {
    const suggested = getSuggestedAnswers();
    setAnswers(suggested);
    onFinalizeLocalization(suggested);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFinalizeLocalization(answers);
  };

  const isFinalized = stage5.humanCheckpointStatus === 'HUMAN_INPUT_PROVIDED' && Boolean(stage5.finalizedLocalizedCopies && stage5.finalizedLocalizedCopies.length > 0);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-sm">
            05
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                Stage 5 Evaluation
              </span>
              <span className="text-[10px] text-amber-600 font-bold">• Human-In-The-Loop Protocol</span>
            </div>
            <h2 className="text-base font-bold text-slate-800 tracking-tight">
              Candidate Markets & Localization Briefs ({brandName || 'Brand Route'})
            </h2>
          </div>
        </div>

        <div>
          <span className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 border shadow-xs ${
            isFinalized 
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-amber-50 text-amber-800 border-amber-200'
          }`}>
            <UserCheck className="w-3.5 h-3.5" />
            <span>{isFinalized ? 'Localized Copy Confirmed' : 'Awaiting Human Directives'}</span>
          </span>
        </div>
      </div>

      {/* Mandatory Checkpoint Request Banner & Human In The Loop Action Bar */}
      <div className="p-4 sm:p-5 rounded-xl bg-amber-50/90 border border-amber-300 space-y-3 shadow-xs">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <strong className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                  Human-in-the-Loop Protocol Directive Checkpoint
                </strong>
                <span className="text-[10px] bg-amber-200 text-amber-900 px-2 py-0.5 rounded font-bold">
                  Mandatory Gate
                </span>
              </div>
              <p className="text-xs text-amber-800 leading-relaxed font-medium">
                "{stage5.humanInputPrompt}"
              </p>
            </div>
          </div>
        </div>

        {/* Action Controls Bar */}
        <div className="pt-2 border-t border-amber-200/80 flex flex-wrap items-center justify-between gap-3">
          <span className="text-[11px] text-amber-900 font-semibold">
            {isFinalized ? 'Directives confirmed & incorporated across candidate markets.' : 'Provide local brand manager directives below or use 1-click confirmation:'}
          </span>
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handlePreFillSuggestedAnswers}
              disabled={isLoading}
              className="px-3 py-1.5 rounded-lg bg-white hover:bg-amber-100/80 border border-amber-300 text-amber-900 text-xs font-bold transition-all active:scale-95 cursor-pointer disabled:opacity-50"
            >
              Auto-Fill Cultural Directives
            </button>
            <button
              type="button"
              onClick={handleQuickInstantConfirmAll}
              disabled={isLoading}
              className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold tracking-wide flex items-center space-x-1.5 shadow-xs transition-all active:scale-95 cursor-pointer disabled:opacity-50"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{isFinalized ? 'Re-Confirm All Directives' : 'Approve & Confirm All Markets'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Candidate Markets & Localization Briefs */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center space-x-2">
            <Globe className="w-4 h-4 text-indigo-600" />
            <span>Ranked Candidate Markets for Adaptation ({stage5.candidateMarkets.length})</span>
          </h3>
        </div>

        <div className="space-y-4">
          {stage5.candidateMarkets.map((brief) => (
            <div 
              key={brief.market}
              className="bg-slate-50 p-4 sm:p-5 rounded-xl border border-slate-200 space-y-3 shadow-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200">
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">
                    {brief.rank}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900">
                    Market: {brief.market}
                  </h4>
                </div>
                <span className="text-[11px] text-slate-600 bg-white px-2.5 py-1 rounded-lg border border-slate-200 font-medium">
                  {brief.rationale}
                </span>
              </div>

              {/* Brief details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="bg-white p-3 rounded-lg border border-slate-200">
                  <strong className="text-slate-500 text-[10px] uppercase block mb-1 font-bold">Cultural Context:</strong>
                  <p className="text-slate-700 text-[11px] leading-relaxed">{brief.culturalContext}</p>
                </div>
                <div className="bg-white p-3 rounded-lg border border-slate-200">
                  <strong className="text-slate-500 text-[10px] uppercase block mb-1 font-bold">Language & Dialect Notes:</strong>
                  <p className="text-slate-700 text-[11px] leading-relaxed">{brief.languageDialectNotes}</p>
                </div>
                <div className="bg-white p-3 rounded-lg border border-slate-200">
                  <strong className="text-slate-500 text-[10px] uppercase block mb-1 font-bold">Known Sensitivities:</strong>
                  <p className="text-slate-700 text-[11px] leading-relaxed">{brief.knownSensitivities}</p>
                </div>
              </div>

              {/* Open Questions for Local Brand Manager */}
              <div className="bg-indigo-50/70 p-3.5 rounded-lg border border-indigo-200 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-900 flex items-center space-x-1.5">
                  <HelpCircle className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Open Questions for Local Brand Manager ({brief.market}):</span>
                </span>
                <ul className="list-disc list-inside text-xs text-slate-700 space-y-1 pl-1">
                  {brief.openQuestions.map((q, qIdx) => (
                    <li key={qIdx} className="leading-relaxed">{q}</li>
                  ))}
                </ul>

                {/* Response Input */}
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[10px] uppercase font-bold text-slate-700 block">
                      Your Response / Local Directives for {brief.market}:
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        const s = getSuggestedAnswers();
                        if (s[brief.market]) handleAnswerChange(brief.market, s[brief.market]);
                      }}
                      className="text-[10px] text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer underline"
                    >
                      Fill Default Directive
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    placeholder={`e.g. Focus on quick commerce delivery before festival; keep tone vibrant in ${brief.market}...`}
                    value={answers[brief.market] || ''}
                    onChange={(e) => handleAnswerChange(brief.market, e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-colors"
                  />
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Generate / Confirm Localized Copy Action */}
        <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <span className="text-xs text-slate-600 font-medium">
            Ready to generate & certify market copy with human-in-the-loop attributions:
          </span>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold tracking-wider uppercase flex items-center space-x-2 shadow-sm transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              <Languages className="w-4 h-4" />
              <span>{isFinalized ? 'Update & Re-Confirm Localized Copy' : 'Submit Directives & Confirm Localization'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* FINALIZED LOCALIZED COPIES (RENDERED AFTER HUMAN INPUT) */}
      {isFinalized && stage5.finalizedLocalizedCopies && (
        <div className="pt-4 border-t border-slate-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Final Localized Copy per Market (Incorporating Brand Directives)
              </h3>
            </div>
            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-lg border border-emerald-200">
              ✓ Protocol Satisfied
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stage5.finalizedLocalizedCopies.map((finalCopy, idx) => (
              <div 
                key={idx}
                className="bg-white p-4 rounded-xl border border-emerald-300 space-y-2.5 shadow-xs"
              >
                <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-900 flex items-center space-x-1.5">
                    <Globe className="w-3.5 h-3.5 text-indigo-600" />
                    <span>{finalCopy.market}</span>
                  </span>
                  <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold">
                    Localized & Attributed
                  </span>
                </div>

                <p className="text-xs font-semibold text-slate-900 bg-slate-50 p-3 rounded-lg border border-slate-200 leading-relaxed">
                  "{finalCopy.localizedCopy}"
                </p>

                <div className="text-[11px] text-indigo-900 bg-indigo-50/70 p-2.5 rounded border border-indigo-100">
                  <strong className="text-indigo-700 text-[10px] uppercase block font-bold">Human Directive Attribution:</strong>
                  <span>{finalCopy.humanInputAttribution}</span>
                </div>

                <div className="text-[11px] text-slate-600">
                  <strong className="text-slate-500 uppercase text-[9px] block font-bold">Cultural Adaptation Rationale:</strong>
                  <span>{finalCopy.culturalRationale}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Proceed to Stage 6 CTA */}
          {onProceedToStage6 && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4">
              <div className="flex items-center space-x-2 text-xs text-emerald-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>
                  <strong>Stage 5 Complete:</strong> Localized copies generated and attributed. Ready for 4-layer compliance audit.
                </span>
              </div>
              <button
                type="button"
                onClick={onProceedToStage6}
                className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center space-x-1.5 shadow-xs transition-all active:scale-95 cursor-pointer ml-auto sm:ml-0"
              >
                <span>Proceed to Stage 6 Audit</span>
                <Sparkles className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
