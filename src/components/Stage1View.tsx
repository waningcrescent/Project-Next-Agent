import React from 'react';
import { 
  TrendingUp, 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  ArrowRight,
  Info,
  Layers,
  Zap,
  Network,
  Share2,
  PieChart,
  ShieldCheck,
  Globe2
} from 'lucide-react';
import { Stage1Momentum } from '../types';
import { TimeSeriesChart } from './TimeSeriesChart';

interface Stage1ViewProps {
  stage1: Stage1Momentum;
  timeUnit?: string;
}

export const Stage1View: React.FC<Stage1ViewProps> = ({ stage1, timeUnit = 'Periods' }) => {
  const isHigh = stage1.momentumLevel === 'HIGH';
  const isModerate = stage1.momentumLevel === 'MODERATE';
  const isLow = stage1.momentumLevel === 'LOW';
  const metrics = stage1.spreadMetrics;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-sm">
            01
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                Stage 1 Evaluation
              </span>
              <span className="text-[10px] text-slate-400">• Sequential Gate</span>
            </div>
            <h2 className="text-base font-bold text-slate-800 tracking-tight">
              Momentum Scoring, Velocity & Spread Diversity Assessment
            </h2>
          </div>
        </div>

        {/* Momentum Status Badge */}
        <div className="flex items-center space-x-2">
          <span className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 border shadow-xs ${
            isHigh ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
            isModerate ? 'bg-amber-50 text-amber-800 border-amber-200' :
            'bg-rose-50 text-rose-700 border-rose-200'
          }`}>
            {stage1.proceedsToStage2 ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <XCircle className="w-3.5 h-3.5 text-rose-600" />}
            <span>Momentum: {stage1.momentumLevel}</span>
          </span>
        </div>
      </div>

      {/* Formula Mathematical Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Latest Volume */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-bold uppercase tracking-wider text-slate-500 text-[10px]">Latest Window Volume</span>
            <Activity className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {stage1.latestValue.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Previous window: {stage1.previousValue.toLocaleString()} mentions
          </div>
        </div>

        {/* Velocity Card */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-bold uppercase tracking-wider text-slate-500 text-[10px]">Velocity (v)</span>
            <span className="text-[10px] font-mono text-slate-400">v = latest - prev</span>
          </div>
          <div className={`text-2xl font-extrabold tracking-tight ${stage1.velocity >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            {stage1.velocity >= 0 ? '+' : ''}{stage1.velocity.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Previous period velocity: +{stage1.previousVelocity.toLocaleString()}
          </div>
        </div>

        {/* Acceleration Card */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-bold uppercase tracking-wider text-slate-500 text-[10px]">Acceleration (a)</span>
            <span className="text-[10px] font-mono text-slate-400">a = v_latest - v_prev</span>
          </div>
          <div className={`text-2xl font-extrabold tracking-tight ${stage1.acceleration >= 0 ? 'text-indigo-600' : 'text-rose-600'}`}>
            {stage1.acceleration >= 0 ? '+' : ''}{stage1.acceleration.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Trend across points: <strong className={stage1.acceleration > 0 ? 'text-emerald-600 font-bold' : 'text-amber-700 font-bold'}>{stage1.acceleration > 0 ? 'Clearly Accelerating' : 'Decelerating / Flat'}</strong>
          </div>
        </div>

      </div>

      {/* Time Series Graph */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] uppercase font-bold tracking-wider text-slate-600 flex items-center space-x-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-indigo-600" />
            <span>Volume Acceleration Trajectory ({stage1.timeSeries.length} Data Windows)</span>
          </span>
          <span className="text-[10px] font-mono text-slate-500">Unit: {timeUnit}</span>
        </div>
        <TimeSeriesChart data={stage1.timeSeries} timeUnit={timeUnit} height={150} />
      </div>

      {/* Deep Spread Diversity & Network Dispersion Assessment */}
      <div className="space-y-4 bg-slate-50 p-4 sm:p-5 rounded-xl border border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
          <div className="flex items-center space-x-2">
            <Network className="w-4 h-4 text-indigo-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Spread Diversity & Creator Network Dispersion Model
            </h3>
          </div>
          {metrics && (
            <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wide border ${
              metrics.organicConfidenceLevel === 'HIGH' 
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : metrics.organicConfidenceLevel === 'MODERATE'
                ? 'bg-amber-50 text-amber-800 border-amber-200'
                : 'bg-rose-50 text-rose-700 border-rose-200'
            }`}>
              <ShieldCheck className="w-3 h-3 inline mr-1" />
              {metrics.organicConfidenceLevel} Organic Confidence
            </span>
          )}
        </div>

        {metrics ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            
            {/* Diversity Index Gauge & Summary */}
            <div className="lg:col-span-5 bg-white p-4 rounded-xl border border-slate-200 space-y-3 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block mb-1">
                  Composite Diversity Index
                </span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-black text-slate-900 font-mono">
                    {metrics.diversityIndex}
                  </span>
                  <span className="text-xs font-bold text-slate-400">/ 100</span>
                  <span className="text-xs font-bold text-indigo-700 ml-auto">
                    {metrics.dispersionClassification}
                  </span>
                </div>
                
                {/* Progress bar */}
                <div className="w-full bg-slate-100 rounded-full h-2 mt-2 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all ${
                      metrics.diversityIndex >= 70 ? 'bg-emerald-500' :
                      metrics.diversityIndex >= 45 ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${metrics.diversityIndex}%` }}
                  />
                </div>
              </div>

              {/* Mathematical Indicators */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="text-[9px] uppercase font-bold text-slate-400 block">Creator Clusters</span>
                  <strong className="text-slate-800 font-extrabold">{metrics.clusterCount} Nodes</strong>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="text-[9px] uppercase font-bold text-slate-400 block">Shannon Entropy (H)</span>
                  <strong className="text-slate-800 font-extrabold font-mono">{metrics.entropyScore}</strong>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="text-[9px] uppercase font-bold text-slate-400 block">Geo Concentration HHI</span>
                  <strong className="text-slate-800 font-extrabold font-mono">{metrics.geoConcentrationHHI}</strong>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="text-[9px] uppercase font-bold text-slate-400 block">Dominant Platform</span>
                  <strong className="text-slate-800 font-extrabold">{metrics.dominantSharePercent}%</strong>
                </div>
              </div>
            </div>

            {/* Platform & Community Distribution */}
            <div className="lg:col-span-7 bg-white p-4 rounded-xl border border-slate-200 space-y-3">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">
                Channel & Community Distribution
              </span>

              <div className="space-y-2">
                {metrics.channelBreakdown.map((ch, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">{ch.channel}</span>
                      <div className="space-x-2 font-mono text-[11px]">
                        <span className="text-slate-500">~{ch.volumeEstimate.toLocaleString()} mentions</span>
                        <strong className="text-indigo-700">{ch.sharePercent}%</strong>
                      </div>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div 
                        className="bg-indigo-600 h-full rounded-full" 
                        style={{ width: `${ch.sharePercent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Spread Analysis text */}
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-[11px] text-slate-600 leading-relaxed pt-2">
                <strong className="text-slate-700 font-bold block mb-0.5">Dispersion Analysis:</strong>
                {metrics.spreadAnalysis}
              </div>
            </div>

          </div>
        ) : (
          <p className="text-xs text-slate-700 leading-relaxed font-medium">
            {stage1.spreadDiversity}
          </p>
        )}

        {/* Missing Geo Flag Check */}
        {stage1.missingGeoFlag && (
          <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start space-x-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="block text-[11px] font-bold text-amber-900">Geographic Data Gap Notice:</strong>
              <p className="text-[11px] text-amber-800 leading-snug">{stage1.missingGeoFlag}</p>
            </div>
          </div>
        )}
      </div>

      {/* Stage 1 Logical Reasoning Box */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
        <span className="text-[11px] uppercase font-bold tracking-wider text-slate-600 block mb-1.5 flex items-center space-x-1.5">
          <Info className="w-3.5 h-3.5 text-indigo-600" />
          <span>Stage 1 Evaluator Reasoning</span>
        </span>
        <p className="text-xs text-slate-700 leading-relaxed">
          {stage1.reasoning}
        </p>
      </div>

      {/* Gate Outcome Callout */}
      {!stage1.proceedsToStage2 ? (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <XCircle className="w-5 h-5 text-rose-600" />
            <div>
              <h4 className="text-xs font-bold text-rose-900">
                Below Momentum Threshold — Does Not Proceed
              </h4>
              <p className="text-[11px] text-rose-700">
                Per Unilever Project NEXT rules, evaluation strictly stops at Stage 1 for decelerating or low-volume signals.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between text-xs font-medium">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Passed Stage 1 Momentum Threshold. Proceeding to Stage 2 Brand Fit & Geo Routing.</span>
          </div>
          <ArrowRight className="w-4 h-4 text-emerald-600" />
        </div>
      )}

    </div>
  );
};

