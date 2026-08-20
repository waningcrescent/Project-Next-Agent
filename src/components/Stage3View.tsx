import React from 'react';
import { Calendar, CheckCircle2, Clock, Globe, ArrowRight, Sparkles, MapPin } from 'lucide-react';
import { Stage3Calendar } from '../types';

interface Stage3ViewProps {
  stage3: Stage3Calendar;
  brandName: string;
}

export const Stage3View: React.FC<Stage3ViewProps> = ({ stage3, brandName }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-sm">
            03
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                Stage 3 Evaluation
              </span>
              <span className="text-[10px] text-slate-400">• Geographic Temporal Alignment</span>
            </div>
            <h2 className="text-base font-bold text-slate-800 tracking-tight">
              Events Calendar Synergy & Standby Creative
            </h2>
          </div>
        </div>

        <div>
          <span className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 border shadow-xs ${
            !stage3.isReactiveOnly
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-slate-100 text-slate-700 border-slate-200'
          }`}>
            <Clock className="w-3.5 h-3.5" />
            <span>{stage3.isReactiveOnly ? 'Reactive-Only' : 'Synergistic Standby Identified'}</span>
          </span>
        </div>
      </div>

      {/* Standby Recommendation Box */}
      <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-100 space-y-2">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-indigo-600" />
          <strong className="text-xs font-bold uppercase tracking-wider text-indigo-900">
            Standby Creative Protocol for {brandName}
          </strong>
        </div>
        <p className="text-xs text-slate-700 leading-relaxed font-medium">
          {stage3.standbyRecommendation}
        </p>
      </div>

      {/* Matched Events or Reactive Finding */}
      {stage3.matchedEvents.length > 0 ? (
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-800 block">
            Matched Regional Events in Brand Strongholds:
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stage3.matchedEvents.map((item, idx) => (
              <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2.5">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      {item.event.country} • {item.event.date}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 mt-0.5">
                      {item.event.title}
                    </h4>
                  </div>
                  <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded border border-indigo-200 font-bold">
                    Verified Geo Match
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.event.description}
                </p>

                <div className="pt-2 border-t border-slate-200/80 space-y-1">
                  <div className="text-[11px] text-indigo-700">
                    <strong>Synergy Rationale:</strong> {item.brandFitRationale}
                  </div>
                  <div className="text-[11px] text-emerald-700">
                    <strong>Recommended Action:</strong> {item.recommendedAction}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-slate-50 text-slate-600 text-xs flex items-center space-x-3 border border-slate-200">
          <Globe className="w-4 h-4 text-slate-400 flex-shrink-0" />
          <span>{stage3.reasoning}</span>
        </div>
      )}

    </div>
  );
};
