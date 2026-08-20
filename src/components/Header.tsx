import React from 'react';
import { 
  Sparkles, 
  Database, 
  FileText, 
  Layers, 
  RefreshCw, 
  Compass,
  CheckCircle2
} from 'lucide-react';
import { PRESET_SIGNALS, PresetCase } from '../data/presetSignals';
import { SignalReport } from '../types';

interface HeaderProps {
  onOpenBrandExplorer: () => void;
  onOpenReportModal: () => void;
  onSelectPreset: (preset: PresetCase) => void;
  onReset: () => void;
  currentReport: SignalReport | null;
  isLoading: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenBrandExplorer,
  onOpenReportModal,
  onSelectPreset,
  onReset,
  currentReport,
  isLoading
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Title */}
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center shadow-xs">
              <span className="text-white font-bold text-xs tracking-wider">NX</span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-slate-800 leading-none">
                  PROJECT NEXT <span className="text-slate-400 font-normal">| Signal-to-Shelf</span>
                </h1>
                <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 hidden sm:inline-block">
                  v4.2.0-STABLE
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Unilever Autonomous Evaluator & Brand-Country Ecosystem
              </p>
            </div>
          </div>

          {/* Action Tools */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Preset Selector Dropdown */}
            <div className="relative group">
              <button 
                id="preset-dropdown-btn"
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors"
                title="Load a curated signal case study"
              >
                <Compass className="w-3.5 h-3.5 text-indigo-600" />
                <span className="hidden md:inline">Test Scenarios</span>
                <span className="md:hidden">Presets</span>
              </button>
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 p-2 hidden group-hover:block z-50">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1.5 border-b border-slate-100">
                  Curated Unilever Trend Scenarios
                </div>
                <div className="max-h-96 overflow-y-auto space-y-1 py-1">
                  {PRESET_SIGNALS.map(preset => (
                    <button
                      key={preset.id}
                      onClick={() => onSelectPreset(preset)}
                      className="w-full text-left p-2.5 rounded-lg hover:bg-slate-50 text-xs transition-colors flex flex-col space-y-1 group/item"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-800 group-hover/item:text-indigo-600">
                          {preset.name}
                        </span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                          preset.badgeColor === 'emerald' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          preset.badgeColor === 'rose' ? 'bg-rose-50 text-rose-700 border border-rose-200' :
                          preset.badgeColor === 'amber' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                          preset.badgeColor === 'purple' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                          'bg-indigo-50 text-indigo-700 border border-indigo-200'
                        }`}>
                          {preset.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1">
                        {preset.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Reference Data Explorer */}
            <button
              id="brand-explorer-btn"
              onClick={onOpenBrandExplorer}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors"
              title="View Unilever reference brand-country map"
            >
              <Database className="w-3.5 h-3.5 text-indigo-600" />
              <span className="hidden sm:inline">Brand Map</span>
              <span className="sm:hidden">Brands</span>
            </button>

            {/* View Full Structured Report */}
            {currentReport && (
              <button
                id="view-report-modal-btn"
                onClick={onOpenReportModal}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-xs font-semibold text-indigo-700 transition-colors shadow-xs"
                title="View full structured 7-stage report"
              >
                <FileText className="w-3.5 h-3.5 text-indigo-600" />
                <span className="hidden sm:inline">7-Stage Report</span>
                <span className="sm:hidden">Report</span>
              </button>
            )}

            {/* New / Reset */}
            <button
              id="reset-signal-btn"
              onClick={onReset}
              disabled={isLoading}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 transition-colors"
              title="Reset to New Signal Input"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-indigo-600' : ''}`} />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
