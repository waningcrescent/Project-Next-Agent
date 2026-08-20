import React from 'react';
import { 
  Filter, 
  Award, 
  AlertTriangle, 
  CheckCircle, 
  MapPin, 
  Sparkles, 
  Tag, 
  CheckCircle2,
  XCircle,
  HelpCircle,
  TrendingUp,
  Globe
} from 'lucide-react';
import { Stage2Routing, BrandScore } from '../types';

interface Stage2ViewProps {
  stage2: Stage2Routing;
  onSelectBrandRoute?: (brandId: string) => void;
  isLoading?: boolean;
}

export const Stage2View: React.FC<Stage2ViewProps> = ({ 
  stage2, 
  onSelectBrandRoute,
  isLoading = false 
}) => {
  const winner = stage2.pass2.winnerBrand;
  const runnerUp = stage2.pass2.runnerUpBrand;
  const topScore = stage2.pass2.evaluatedBrands.find(b => b.brandId === winner.id) || stage2.pass2.evaluatedBrands[0];
  const runnerScore = runnerUp ? stage2.pass2.evaluatedBrands.find(b => b.brandId === runnerUp.id) : undefined;
  const isConfirmed = Boolean(stage2.pass2.humanConfirmedBrandId);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
      
      {/* Stage Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-sm">
            02
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                Stage 2 Evaluation
              </span>
              <span className="text-[10px] text-slate-400">• Two-Pass Routing</span>
            </div>
            <h2 className="text-base font-bold text-slate-800 tracking-tight">
              Brand Fit, Sentiment & Geo-Weighted Routing
            </h2>
          </div>
        </div>

        {/* Winner Tag */}
        <div className="flex items-center space-x-2">
          {isConfirmed ? (
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center space-x-1.5 shadow-xs">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>Confirmed Route: {winner.name}</span>
            </span>
          ) : (
            <span className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold flex items-center space-x-1.5 shadow-xs">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              <span>Top Brand: {winner.name}</span>
            </span>
          )}
        </div>
      </div>

      {/* PASS 1: Mandatory Category Filtering */}
      <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-indigo-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Pass 1 — Category Filtering (Mandatory)
            </h3>
          </div>
          <span className="text-[11px] text-slate-500">Filtered before brand table</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          
          {/* Selected Categories */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase text-emerald-700 flex items-center space-x-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              <span>Selected Categories (1-3)</span>
            </span>
            <div className="space-y-1.5">
              {stage2.pass1.selectedCategories.map((c, i) => (
                <div key={i} className="p-2.5 rounded-lg bg-emerald-50/80 border border-emerald-200 text-xs">
                  <strong className="text-emerald-900 block font-bold">{c.category}</strong>
                  <p className="text-slate-700 text-[11px] mt-0.5 leading-snug">{c.reason}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Deliberately Excluded Categories */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase text-slate-500 flex items-center space-x-1">
              <XCircle className="w-3 h-3 text-slate-400" />
              <span>Deliberately Excluded Categories</span>
            </span>
            <div className="space-y-1.5">
              {stage2.pass1.excludedCategories.slice(0, 3).map((c, i) => (
                <div key={i} className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs">
                  <strong className="text-slate-600 block font-semibold">{c.category}</strong>
                  <p className="text-slate-500 text-[11px] mt-0.5 leading-snug">{c.reason}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Human Brand Director Routing Confirmation & Conflict Resolution Gate */}
      {stage2.pass2.routingConflict && (
        <div className="p-4 sm:p-5 rounded-xl bg-amber-50/90 border border-amber-300 text-amber-900 space-y-4 shadow-sm">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <strong className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                  ROUTING CONFLICT — Human Confirmation Required
                </strong>
                <span className="text-[10px] bg-amber-200/80 text-amber-900 px-2 py-0.5 rounded font-bold">
                  Δ ≤ 1.0 pt
                </span>
              </div>
              <p className="text-xs text-amber-800 leading-relaxed">
                {stage2.pass2.routingConflictNote || 'Top candidate and runner-up brand scores are within 1.0 pt of each other. Select and confirm the winning brand route below to proceed.'}
              </p>
            </div>
          </div>

          {/* Interactive Selection Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            
            {/* Option 1: Top Candidate */}
            <div className={`p-4 rounded-xl border transition-all ${
              winner.id === topScore?.brandId 
                ? 'bg-white border-indigo-500 ring-2 ring-indigo-500/20 shadow-sm' 
                : 'bg-white/80 border-amber-200'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                  Option A • Candidate #1
                </span>
                <span className="text-sm font-extrabold font-mono text-slate-900">
                  {topScore?.combinedScore.toFixed(2)}/10
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-900">{topScore?.brandName}</h4>
              <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">{topScore?.tonalRationale}</p>
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-500 font-mono">Tonal: {topScore?.tonalFit.toFixed(1)} | Geo: {topScore?.geoFit.toFixed(1)}</span>
                <button
                  type="button"
                  onClick={() => onSelectBrandRoute && topScore && onSelectBrandRoute(topScore.brandId)}
                  disabled={isLoading}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold tracking-wide flex items-center space-x-1 shadow-xs transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Confirm Route: {topScore?.brandName}</span>
                </button>
              </div>
            </div>

            {/* Option 2: Runner-Up */}
            {runnerScore && runnerUp && (
              <div className={`p-4 rounded-xl border transition-all ${
                winner.id === runnerScore.brandId 
                  ? 'bg-white border-indigo-500 ring-2 ring-indigo-500/20 shadow-sm' 
                  : 'bg-white/80 border-amber-200'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded border border-amber-200">
                    Option B • Runner-up #2
                  </span>
                  <span className="text-sm font-extrabold font-mono text-slate-900">
                    {runnerScore.combinedScore.toFixed(2)}/10
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900">{runnerScore.brandName}</h4>
                <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">{runnerScore.tonalRationale}</p>
                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 font-mono">Tonal: {runnerScore.tonalFit.toFixed(1)} | Geo: {runnerScore.geoFit.toFixed(1)}</span>
                  <button
                    type="button"
                    onClick={() => onSelectBrandRoute && onSelectBrandRoute(runnerScore.brandId)}
                    disabled={isLoading}
                    className="px-3 py-1.5 rounded-lg bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold tracking-wide flex items-center space-x-1 shadow-xs transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Confirm Route: {runnerScore.brandName}</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Confirmation Stamp if already confirmed by Human */}
      {isConfirmed && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>
              <strong>Human Confirmation Recorded:</strong> Brand Director confirmed route for <strong className="text-emerald-950 underline">{winner.name}</strong>. Pipeline updated.
            </span>
          </div>
          {stage2.pass2.humanConfirmationTimestamp && (
            <span className="text-[10px] text-emerald-700 font-mono">
              {new Date(stage2.pass2.humanConfirmationTimestamp).toLocaleTimeString()}
            </span>
          )}
        </div>
      )}

      {/* PASS 2: Scored Brands Matrix */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center space-x-2">
            <span>Pass 2 — Brand Evaluation Matrix</span>
            <span className="text-[10px] font-normal text-slate-500 font-mono">
              Score = (Tonal × 0.5) + (Geo × 0.5)
            </span>
          </h3>
          <span className="text-[11px] text-slate-500">
            {stage2.pass2.evaluatedBrands.length} brands evaluated
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3">Brand & Category</th>
                <th className="py-2.5 px-3">Layer A (Tonal 0-10)</th>
                <th className="py-2.5 px-3">Layer B (Geo 0-10)</th>
                <th className="py-2.5 px-3 text-right">Combined Fit</th>
                <th className="py-2.5 px-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {stage2.pass2.evaluatedBrands.map((brand, idx) => {
                const isCurrentWinner = brand.brandId === winner.id;
                return (
                  <tr 
                    key={brand.brandId}
                    className={`hover:bg-slate-50 transition-colors ${
                      isCurrentWinner ? 'bg-indigo-50/50' : ''
                    }`}
                  >
                    <td className="py-3 px-3">
                      <div className="flex items-center space-x-2">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          isCurrentWinner ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {idx + 1}
                        </span>
                        <div>
                          <strong className="text-slate-900 text-xs block font-bold">
                            {brand.brandName}
                          </strong>
                          <span className="text-[10px] text-slate-500 block">
                            {brand.category}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Layer A Tonal */}
                    <td className="py-3 px-3 max-w-xs">
                      <div className="flex items-center space-x-2 mb-1">
                        <div className="w-12 bg-slate-200 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className="bg-indigo-600 h-full rounded-full" 
                            style={{ width: `${brand.tonalFit * 10}%` }}
                          />
                        </div>
                        <span className="font-mono font-bold text-indigo-700">
                          {brand.tonalFit.toFixed(1)}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-600 line-clamp-2 leading-relaxed">
                        {brand.tonalRationale}
                      </p>
                    </td>

                    {/* Layer B Geo */}
                    <td className="py-3 px-3 max-w-xs">
                      <div className="flex items-center space-x-2 mb-1">
                        <div className="w-12 bg-slate-200 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${brand.geoFit >= 7 ? 'bg-emerald-500' : 'bg-amber-500'}`} 
                            style={{ width: `${brand.geoFit * 10}%` }}
                          />
                        </div>
                        <span className="font-mono font-bold text-emerald-700">
                          {brand.geoFit.toFixed(1)}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-600 line-clamp-2 leading-relaxed">
                        {brand.geoRationale}
                      </p>
                      {brand.flagGeoMismatch && (
                        <span className="inline-block mt-1 text-[9px] text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200 font-semibold">
                          ⚠️ Geo Mismatch Flag
                        </span>
                      )}
                    </td>

                    {/* Combined Score */}
                    <td className="py-3 px-3 text-right">
                      <div className="text-sm font-extrabold text-slate-900 font-mono">
                        {brand.combinedScore.toFixed(2)}
                      </div>
                      <span className="text-[9px] text-slate-400 block">
                        (0.5×{brand.tonalFit.toFixed(1)} + 0.5×{brand.geoFit.toFixed(1)})
                      </span>
                    </td>

                    {/* Action Column */}
                    <td className="py-3 px-3 text-center">
                      {isCurrentWinner ? (
                        <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                          <CheckCircle className="w-3 h-3 text-emerald-600" />
                          <span>Active Route</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSelectBrandRoute && onSelectBrandRoute(brand.brandId)}
                          disabled={isLoading}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 border border-slate-200 text-[10px] font-bold text-slate-600 transition-colors cursor-pointer"
                        >
                          Select Route
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Winning Brand Showcase Spotlight */}
      <div className="bg-gradient-to-r from-indigo-50 via-slate-50 to-white p-5 rounded-xl border border-indigo-200 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-600 block">
              Official Recommended Brand Route
            </span>
            {isConfirmed && (
              <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                ✓ Human Confirmed
              </span>
            )}
          </div>
          <h4 className="text-base font-extrabold text-slate-900 flex items-center space-x-2">
            <span>{winner.name}</span>
            <span className="text-xs font-normal text-slate-500">({winner.category})</span>
          </h4>
          <p className="text-xs text-indigo-800 font-medium italic">
            "{winner.tagline}"
          </p>
          <p className="text-xs text-slate-600 max-w-2xl pt-1 leading-relaxed">
            {topScore?.tonalRationale}
          </p>
        </div>

        <div className="text-right flex-shrink-0 space-y-2">
          <div>
            <div className="text-2xl font-black text-slate-900 font-mono">
              {topScore?.combinedScore.toFixed(2)}<span className="text-xs text-slate-400 font-normal">/10</span>
            </div>
            <span className="text-[11px] text-emerald-700 font-bold block">
              Tonal: {topScore?.tonalFit.toFixed(1)} | Geo: {topScore?.geoFit.toFixed(1)}
            </span>
          </div>

          {!isConfirmed && onSelectBrandRoute && (
            <button
              type="button"
              onClick={() => onSelectBrandRoute(winner.id)}
              disabled={isLoading}
              className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold tracking-wide flex items-center space-x-1.5 shadow-xs transition-all active:scale-95 cursor-pointer ml-auto"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Confirm {winner.name} Route</span>
            </button>
          )}
        </div>
      </div>

    </div>
  );
};
