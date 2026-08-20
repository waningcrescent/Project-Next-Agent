import React, { useState, useEffect } from 'react';
import { 
  Header 
} from './components/Header';
import { 
  BrandExplorerModal 
} from './components/BrandExplorerModal';
import { 
  ReportViewerModal 
} from './components/ReportViewerModal';
import { 
  SignalInputForm 
} from './components/SignalInputForm';
import { 
  Stage1View 
} from './components/Stage1View';
import { 
  Stage2View 
} from './components/Stage2View';
import { 
  Stage3View 
} from './components/Stage3View';
import { 
  Stage4View 
} from './components/Stage4View';
import { 
  Stage5View 
} from './components/Stage5View';
import { 
  Stage6View 
} from './components/Stage6View';
import { 
  Stage7View 
} from './components/Stage7View';
import { 
  PRESET_SIGNALS, 
  PresetCase 
} from './data/presetSignals';
import { 
  SignalInput, 
  SignalReport 
} from './types';
import { 
  runSignalEvaluation, 
  finalizeStage5Localization, 
  generateRawMarkdownReport,
  evaluateStage6,
  evaluateStage7,
  rerunEvaluationWithSelectedBrand,
  rerunEvaluationWithSelectedConcept
} from './services/signalEngine';
import { 
  CheckCircle2, 
  Layers, 
  ArrowDown, 
  ChevronRight, 
  FileText, 
  AlertCircle,
  Play,
  RotateCcw,
  Sparkles,
  Award
} from 'lucide-react';

export function App() {
  const [currentSignal, setCurrentSignal] = useState<SignalInput>(PRESET_SIGNALS[0].signal);
  const [currentReport, setCurrentReport] = useState<SignalReport | null>(null);
  const [activeStageTab, setActiveStageTab] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isBrandExplorerOpen, setIsBrandExplorerOpen] = useState<boolean>(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState<boolean>(false);
  const [activePresetId, setActivePresetId] = useState<string>(PRESET_SIGNALS[0].id);

  // Run evaluation automatically on first mount for the first preset
  useEffect(() => {
    handleRunEvaluation(PRESET_SIGNALS[0].signal);
  }, []);

  const handleRunEvaluation = async (signal: SignalInput) => {
    setIsLoading(true);
    setCurrentSignal(signal);

    try {
      // Attempt full-stack server API call first
      const response = await fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signal)
      });

      if (response.ok) {
        const report: SignalReport = await response.json();
        setCurrentReport(report);
        // Default to stage 1 or stage 4 if generated
        setActiveStageTab(report.stage4 ? 4 : 1);
      } else {
        // Fallback to local synchronous engine execution
        const report = runSignalEvaluation(signal);
        setCurrentReport(report);
        setActiveStageTab(report.stage4 ? 4 : 1);
      }
    } catch (err) {
      console.warn('Falling back to local client-side 7-stage engine execution:', err);
      const report = runSignalEvaluation(signal);
      setCurrentReport(report);
      setActiveStageTab(report.stage4 ? 4 : 1);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectPreset = (preset: PresetCase) => {
    setActivePresetId(preset.id);
    setCurrentSignal(preset.signal);
    handleRunEvaluation(preset.signal);
  };

  const handleReset = () => {
    const emptySignal: SignalInput = {
      trendTitle: '',
      trendDescription: '',
      timeSeries: [100, 300, 900, 2400],
      timeUnit: 'Weeks',
      geoBreakdown: [{ country: 'India', sharePercent: 60 }, { country: 'UK', sharePercent: 40 }],
      spreadDiversity: 'organic_broad',
      spreadNotes: '',
      upcomingEvents: []
    };
    setCurrentSignal(emptySignal);
    setCurrentReport(null);
    setActivePresetId('');
    setActiveStageTab(1);
  };

  const handleSelectBrandRoute = async (brandId: string) => {
    if (!currentReport || !currentReport.stage2) return;
    setIsLoading(true);

    try {
      const response = await fetch('/api/confirm-brand-route', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ report: currentReport, brandId })
      });

      if (response.ok) {
        const updatedReport: SignalReport = await response.json();
        setCurrentReport(updatedReport);
      } else {
        const updatedReport = rerunEvaluationWithSelectedBrand(currentReport, brandId);
        setCurrentReport(updatedReport);
      }
    } catch (err) {
      console.warn('Using client rerun fallback:', err);
      const updatedReport = rerunEvaluationWithSelectedBrand(currentReport, brandId);
      setCurrentReport(updatedReport);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectConceptRoute = async (conceptId: number, customNotes?: string) => {
    if (!currentReport || !currentReport.stage4) return;
    setIsLoading(true);

    try {
      const response = await fetch('/api/select-concept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ report: currentReport, conceptId, notes: customNotes })
      });

      if (response.ok) {
        const updatedReport: SignalReport = await response.json();
        setCurrentReport(updatedReport);
      } else {
        const updatedReport = rerunEvaluationWithSelectedConcept(currentReport, conceptId, customNotes);
        setCurrentReport(updatedReport);
      }
    } catch (err) {
      console.warn('Using client concept rerun fallback:', err);
      const updatedReport = rerunEvaluationWithSelectedConcept(currentReport, conceptId, customNotes);
      setCurrentReport(updatedReport);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinalizeLocalization = async (answers: Record<string, string>) => {
    if (!currentReport || !currentReport.stage5 || !currentReport.stage4) return;
    setIsLoading(true);

    try {
      const response = await fetch('/api/localize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ report: currentReport, answers })
      });

      if (response.ok) {
        const updatedReport: SignalReport = await response.json();
        setCurrentReport(updatedReport);
        setActiveStageTab(5);
      } else {
        // Client fallback
        const updatedStage5 = finalizeStage5Localization(currentReport.stage5, answers, currentReport.stage4);
        const updatedStage6 = evaluateStage6(currentReport.input, currentReport.stage2!, currentReport.stage4, updatedStage5);
        const updatedStage7 = evaluateStage7(updatedStage5);

        const updatedReport: SignalReport = {
          ...currentReport,
          stage5: updatedStage5,
          stage6: updatedStage6,
          stage7: updatedStage7,
          executionStatus: 'COMPLETED',
          rawMarkdownReport: generateRawMarkdownReport(
            currentReport.input,
            currentReport.stage1,
            currentReport.stage2,
            currentReport.stage3,
            currentReport.stage4,
            updatedStage5,
            updatedStage6,
            updatedStage7
          )
        };
        setCurrentReport(updatedReport);
        setActiveStageTab(5);
      }
    } catch (err) {
      console.error('Localization error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOff = async (
    signerName: string, 
    signerRole: string, 
    notes: string, 
    approvedMarkets: string[]
  ) => {
    if (!currentReport || !currentReport.stage7) return;
    setIsLoading(true);

    try {
      const response = await fetch('/api/sign-off', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          report: currentReport,
          signerName,
          signerRole,
          notes,
          approvedMarkets
        })
      });

      if (response.ok) {
        const updatedReport: SignalReport = await response.json();
        setCurrentReport(updatedReport);
      } else {
        const stage7 = {
          ...currentReport.stage7,
          isApproved: true,
          approvalRecord: {
            signerName,
            signerRole,
            notes,
            timestamp: new Date().toISOString(),
            approvedMarkets
          }
        };

        const updatedReport: SignalReport = {
          ...currentReport,
          stage7,
          rawMarkdownReport: generateRawMarkdownReport(
            currentReport.input,
            currentReport.stage1,
            currentReport.stage2,
            currentReport.stage3,
            currentReport.stage4,
            currentReport.stage5,
            currentReport.stage6,
            stage7
          )
        };
        setCurrentReport(updatedReport);
      }
    } catch (err) {
      console.error('Sign-off error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const stages = [
    { num: 1, name: 'Momentum', available: Boolean(currentReport?.stage1) },
    { num: 2, name: 'Brand & Geo Fit', available: Boolean(currentReport?.stage2) },
    { num: 3, name: 'Calendar Synergy', available: Boolean(currentReport?.stage3) },
    { num: 4, name: 'Creative (10x)', available: Boolean(currentReport?.stage4) },
    { num: 5, name: 'Localization Briefs', available: Boolean(currentReport?.stage5) },
    { num: 6, name: '4-Layer Compliance', available: Boolean(currentReport?.stage6) },
    { num: 7, name: 'Human Sign-Off Gate', available: Boolean(currentReport?.stage7) }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-600 selection:text-white antialiased">
      
      {/* Header Bar */}
      <Header
        onOpenBrandExplorer={() => setIsBrandExplorerOpen(true)}
        onOpenReportModal={() => setIsReportModalOpen(true)}
        onSelectPreset={handleSelectPreset}
        onReset={handleReset}
        currentReport={currentReport}
        isLoading={isLoading}
      />

      {/* Main Workspace Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        
        {/* Quick Presets Strip */}
        <div className="flex flex-wrap items-center gap-2 pb-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-1 flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Preset Cases:</span>
          </span>
          {PRESET_SIGNALS.map(preset => (
            <button
              key={preset.id}
              onClick={() => handleSelectPreset(preset)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center space-x-1.5 border shadow-xs ${
                activePresetId === preset.id
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-100'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
              }`}
            >
              <span>{preset.name}</span>
            </button>
          ))}
        </div>

        {/* Signal Input & Evaluation Configuration Form */}
        <SignalInputForm
          initialSignal={currentSignal}
          onSubmit={handleRunEvaluation}
          isLoading={isLoading}
        />

        {/* 7-Stage Pipeline Visual Stepper / Tab Bar */}
        {currentReport && (
          <div className="space-y-6 pt-2">
            
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
                    <Layers className="w-4 h-4 text-indigo-600" />
                    <span>7 Sequential Evaluative Stages</span>
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-xs text-slate-500">
                    Target Brand: <strong className="text-slate-800 font-bold">{currentReport.stage4?.brandName || currentReport.stage2?.pass2.winnerBrand.name || 'Evaluating...'}</strong>
                  </span>
                </div>
                
                {/* Routing Conflict Alert or Stage Notice Pill */}
                {currentReport.stage2?.pass2.routingConflict && (
                  <div className="px-3 py-1 bg-amber-50 border border-amber-200 rounded-lg flex items-center space-x-1.5 text-xs font-bold text-amber-800 uppercase tracking-tight">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                    <span>Stage 2: ROUTING CONFLICT DETECTED</span>
                  </div>
                )}
              </div>

              {/* Stage Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {stages.map(st => {
                  const isActive = activeStageTab === st.num;
                  return (
                    <button
                      key={st.num}
                      disabled={!st.available}
                      onClick={() => setActiveStageTab(st.num)}
                      className={`p-2.5 rounded-xl text-left transition-all border flex flex-col justify-between ${
                        isActive
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-100 ring-2 ring-indigo-200'
                          : st.available
                          ? 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                          : 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed opacity-50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] uppercase font-bold mb-1">
                        <div className="flex items-center space-x-1">
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                            isActive ? 'bg-white text-indigo-600' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {st.num}
                          </span>
                          <span className={isActive ? 'text-indigo-100 font-semibold' : 'text-slate-400 font-semibold'}>
                            Stage
                          </span>
                        </div>
                        {st.available && <CheckCircle2 className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-emerald-500'}`} />}
                      </div>
                      <span className={`text-xs font-bold line-clamp-1 ${isActive ? 'text-white' : 'text-slate-800'}`}>
                        {st.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Render Selected Stage View */}
            <div className="transition-all">
              {activeStageTab === 1 && currentReport.stage1 && (
                <Stage1View 
                  stage1={currentReport.stage1} 
                  timeUnit={currentReport.input.timeUnit} 
                />
              )}

              {activeStageTab === 2 && currentReport.stage2 && (
                <Stage2View 
                  stage2={currentReport.stage2} 
                  onSelectBrandRoute={handleSelectBrandRoute}
                  isLoading={isLoading}
                />
              )}

              {activeStageTab === 3 && currentReport.stage3 && (
                <Stage3View 
                  stage3={currentReport.stage3} 
                  brandName={currentReport.stage4?.brandName || currentReport.stage2?.pass2.winnerBrand.name || 'Unilever Brand'} 
                />
              )}

              {activeStageTab === 4 && currentReport.stage4 && (
                <Stage4View 
                  stage4={currentReport.stage4} 
                  onSelectTopPick={handleSelectConceptRoute}
                  isLoading={isLoading}
                />
              )}

              {activeStageTab === 5 && currentReport.stage5 && (
                <Stage5View 
                  stage5={currentReport.stage5} 
                  brandName={currentReport.stage4?.brandName || currentReport.stage2?.pass2.winnerBrand.name}
                  category={currentReport.stage2?.pass2.winnerBrand.category}
                  onFinalizeLocalization={handleFinalizeLocalization}
                  onProceedToStage6={() => setActiveStageTab(6)}
                  isLoading={isLoading}
                />
              )}

              {activeStageTab === 6 && currentReport.stage6 && (
                <Stage6View 
                  stage6={currentReport.stage6} 
                />
              )}

              {activeStageTab === 7 && currentReport.stage7 && (
                <Stage7View 
                  stage7={currentReport.stage7} 
                  report={currentReport}
                  onSignOff={handleSignOff}
                  isLoading={isLoading}
                />
              )}
            </div>

            {/* Quick Next/Prev Stage Navigation */}
            <div className="flex items-center justify-between pt-2">
              <button
                disabled={activeStageTab <= 1}
                onClick={() => setActiveStageTab(prev => Math.max(1, prev - 1))}
                className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors shadow-xs"
              >
                ← Previous Stage
              </button>

              <button
                onClick={() => setIsReportModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-xs font-semibold text-indigo-700 flex items-center space-x-1.5 transition-colors shadow-xs"
              >
                <FileText className="w-3.5 h-3.5 text-indigo-600" />
                <span>View Full 7-Stage Markdown Report</span>
              </button>

              <button
                disabled={activeStageTab >= stages.filter(s => s.available).length}
                onClick={() => setActiveStageTab(prev => Math.min(stages.filter(s => s.available).length, prev + 1))}
                className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors shadow-xs"
              >
                Next Stage →
              </button>
            </div>

          </div>
        )}

      </main>

      {/* Brand-Country Reference Explorer Modal */}
      <BrandExplorerModal
        isOpen={isBrandExplorerOpen}
        onClose={() => setIsBrandExplorerOpen(false)}
      />

      {/* Full 7-Stage Markdown Report Viewer Modal */}
      <ReportViewerModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        report={currentReport}
      />

      {/* Footer */}
      <footer className="w-full bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-medium text-slate-600">Unilever Project NEXT • Signal-to-Shelf Evaluator Agent</span>
          <span>7 Sequential Audited Stages • Human-in-the-Loop Governance</span>
        </div>
      </footer>

    </div>
  );
}

export default App;
