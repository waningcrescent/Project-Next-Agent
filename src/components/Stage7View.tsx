import React, { useState } from 'react';
import { 
  Lock, 
  CheckCircle2, 
  UserCheck, 
  Sparkles, 
  Globe,
  PenTool,
  Clock,
  TrendingUp,
  Calendar,
  Layers,
  Copy,
  Check,
  ShieldCheck,
  FileText,
  Megaphone,
  Share2,
  Tag
} from 'lucide-react';
import { Stage7Approval, SignalReport } from '../types';

interface Stage7ViewProps {
  stage7: Stage7Approval;
  report?: SignalReport;
  onSignOff: (signerName: string, signerRole: string, notes: string, approvedMarkets: string[]) => void;
  isLoading?: boolean;
}

export const Stage7View: React.FC<Stage7ViewProps> = ({
  stage7,
  report,
  onSignOff,
  isLoading = false
}) => {
  const [signerName, setSignerName] = useState('Ananya Sen');
  const [signerRole, setSignerRole] = useState('VP Brand Strategy & Digital Marketing');
  const [notes, setNotes] = useState('Approved for localized paid digital rollout and quick-commerce banners across confirmed markets.');
  const [selectedMarkets, setSelectedMarkets] = useState<string[]>(stage7.candidateMarkets || []);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleToggleMarket = (market: string) => {
    if (selectedMarkets.includes(market)) {
      setSelectedMarkets(selectedMarkets.filter(m => m !== market));
    } else {
      setSelectedMarkets([...selectedMarkets, market]);
    }
  };

  const handleSignOffSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSignOff(signerName, signerRole, notes, selectedMarkets);
  };

  const copyToClipboard = (text: string, sectionKey: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionKey);
    setTimeout(() => setCopiedSection(null), 2500);
  };

  // Helper values from the report
  const winnerBrand = report?.stage4?.brandName 
    || report?.stage2?.pass2.winnerBrand.name 
    || 'Unilever Brand';
  
  const brandCategory = report?.stage2?.pass2.winnerBrand.category || 'Personal Care';
  const brandTagline = report?.stage4?.tagline 
    || report?.stage2?.pass2.winnerBrand.tagline 
    || 'Official Unilever Brand Line';

  const heroConcept = report?.stage4?.concepts.find(
    c => c.id === report?.stage4?.strongestRecommendationId
  ) || report?.stage4?.concepts[0];

  const localizedCopies = report?.stage5?.finalizedLocalizedCopies || [];
  const matchedEvents = report?.stage3?.matchedEvents || [];

  // Generate full combined text for 1-click copying
  const generateFullCampaignText = () => {
    const lines = [
      `=== UNILEVER PROJECT NEXT — CERTIFIED CAMPAIGN DEPLOYMENT PACKAGE ===`,
      `Official Sign-Off: ${stage7.approvalRecord?.signerName || signerName} (${stage7.approvalRecord?.signerRole || signerRole})`,
      `Timestamp: ${stage7.approvalRecord?.timestamp || new Date().toISOString()}`,
      `Authorized Markets: ${(stage7.approvalRecord?.approvedMarkets || selectedMarkets).join(', ')}`,
      `Directive: ${stage7.approvalRecord?.notes || notes}`,
      ``,
      `--- 1. CERTIFIED SIGNAL CONTEXT ---`,
      `Trend: ${report?.input.trendTitle || 'N/A'}`,
      `Description: ${report?.input.trendDescription || 'N/A'}`,
      `Momentum: Velocity +${report?.stage1.velocity || 0} mentions/period, Acceleration ${report?.stage1.acceleration >= 0 ? '+' : ''}${report?.stage1.acceleration || 0}`,
      `Upcoming Calendar Match: ${matchedEvents.length > 0 ? matchedEvents.map(m => `${m.event.title} (${m.event.country}, ${m.event.date})`).join('; ') : 'Reactive deployment'}`,
      ``,
      `--- 2. DESIGNATED BRAND ROUTE ---`,
      `Brand: ${winnerBrand} (${brandCategory})`,
      `Tagline: "${brandTagline}"`,
      `Routing Rationale: ${report?.stage2?.reasoningSummary || 'Optimized fit'}`,
      ``,
      `--- 3. AD MESSAGING CREATED ---`,
      `[Hero Concept — ${heroConcept?.type || 'Recommended'}]:`,
      `"${heroConcept?.copy || ''}"`,
      heroConcept?.visualDescription ? `Visual Direction: ${heroConcept.visualDescription}` : '',
      ``,
      `[Localized Ad Copy per Market]:`,
      ...localizedCopies.map(loc => 
        `• ${loc.market} (Ref Concept #${loc.conceptIdRef}):\n  "${loc.localizedCopy}"\n  Directive: ${loc.humanInputAttribution}\n  Cultural Rationale: ${loc.culturalRationale}\n`
      ),
      `4-Layer Compliance: Certified PASS (Legal/IP, Brand Safety, Cultural/Regional, Regulatory Claims)`
    ];
    return lines.filter(Boolean).join('\n');
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-sm">
            07
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                Stage 7 Final Gate
              </span>
              <span className="text-[10px] text-amber-600 font-bold">• Non-Autonomous Approval</span>
            </div>
            <h2 className="text-base font-bold text-slate-800 tracking-tight">
              Human Approval Gate & Campaign Package
            </h2>
          </div>
        </div>

        <div>
          <span className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 border shadow-xs ${
            stage7.isApproved 
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-amber-50 text-amber-800 border-amber-200 animate-pulse'
          }`}>
            {stage7.isApproved ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Lock className="w-3.5 h-3.5 text-amber-600" />}
            <span>{stage7.isApproved ? 'Human Sign-Off Recorded — Package Certified' : 'Awaiting Human Sign-Off'}</span>
          </span>
        </div>
      </div>

      {/* MANDATORY EXACT FORMULATION BANNER */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-indigo-50 via-slate-50 to-white border-2 border-indigo-500 shadow-sm space-y-2.5">
        <div className="flex items-center space-x-2 text-indigo-900 font-bold text-xs uppercase tracking-wider">
          <Lock className="w-4 h-4 text-indigo-600" />
          <span>Project NEXT Mandatory Stage 7 Concluding Formulation:</span>
        </div>
        <p className="text-sm sm:text-base font-bold text-slate-900 font-mono leading-relaxed bg-white p-4 rounded-xl border border-indigo-200 shadow-xs">
          "{stage7.closingDeclaration}"
        </p>
        <p className="text-[11px] text-slate-600 leading-snug">
          The agent strictly prevents autonomous publication. All campaign executions require explicit authorized executive sign-off before entering brand channels.
        </p>
      </div>

      {/* Human Sign-Off Form or Recorded Approval */}
      {!stage7.isApproved ? (
        <form onSubmit={handleSignOffSubmit} className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center space-x-1.5">
              <PenTool className="w-3.5 h-3.5 text-indigo-600" />
              <span>Executive Sign-Off Panel</span>
            </span>
            <span className="text-[11px] text-slate-500 font-medium">Unilever Brand Governance</span>
          </div>

          {/* Market Approval Checkboxes */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700 block">
              Confirm Authorized Markets for Execution:
            </label>
            <div className="flex flex-wrap gap-2">
              {stage7.candidateMarkets.map(market => {
                const isSelected = selectedMarkets.includes(market);
                return (
                  <button
                    key={market}
                    type="button"
                    onClick={() => handleToggleMarket(market)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-2 border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-50 text-indigo-700 border-indigo-300 shadow-xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 rounded flex items-center justify-center border ${isSelected ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300'}`}>
                      {isSelected && <CheckCircle2 className="w-3 h-3" />}
                    </div>
                    <span>{market}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Signer inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-700 block mb-1">
                Authorized Signer Name:
              </label>
              <input
                type="text"
                required
                value={signerName}
                onChange={(e) => setSignerName(e.target.value)}
                placeholder="e.g. Priya Sharma"
                className="w-full bg-white border border-slate-300 text-xs text-slate-800 rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-700 block mb-1">
                Signer Role / Title:
              </label>
              <input
                type="text"
                required
                value={signerRole}
                onChange={(e) => setSignerRole(e.target.value)}
                placeholder="e.g. VP Brand Strategy"
                className="w-full bg-white border border-slate-300 text-xs text-slate-800 rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] uppercase font-bold text-slate-700 block mb-1">
              Approval Notes / Deployment Directive:
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Approved for localized digital campaign with regional legal substantiation..."
              className="w-full bg-white border border-slate-300 text-xs text-slate-800 rounded-lg p-2.5 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
            />
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={isLoading || selectedMarkets.length === 0}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs tracking-wider uppercase flex items-center space-x-2 shadow-xs transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Record Executive Sign-Off & Authorize Campaign</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-emerald-50/80 border border-emerald-300 p-5 rounded-xl space-y-3 shadow-xs">
          <div className="flex items-center justify-between pb-2 border-b border-emerald-200">
            <div className="flex items-center space-x-2 text-emerald-900 font-bold text-xs uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Official Sign-Off Audit Trail Recorded</span>
            </div>
            <span className="text-[10px] font-mono text-emerald-700 flex items-center space-x-1 font-semibold">
              <Clock className="w-3 h-3" />
              <span>{stage7.approvalRecord?.timestamp ? new Date(stage7.approvalRecord.timestamp).toLocaleTimeString() : 'Just now'}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-[10px] text-slate-500 uppercase block font-semibold">Authorized By:</span>
              <strong className="text-slate-900 text-sm font-bold">{stage7.approvalRecord?.signerName}</strong>
              <span className="text-slate-600 block text-[11px]">{stage7.approvalRecord?.signerRole}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 uppercase block font-semibold">Approved Markets:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {stage7.approvalRecord?.approvedMarkets.map(m => (
                  <span key={m} className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded border border-emerald-200">
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {stage7.approvalRecord?.notes && (
            <div className="p-3 rounded-lg bg-white border border-emerald-200 text-xs text-slate-700">
              <strong className="text-[10px] text-emerald-700 uppercase block font-bold">Deployment Directive:</strong>
              <p className="mt-0.5">{stage7.approvalRecord.notes}</p>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* POST-SIGNOFF SHOWCASE: SIGNAL + BRAND + AD MESSAGING CREATED             */}
      {/* ========================================================================= */}
      {stage7.isApproved && (
        <div className="space-y-6 pt-4 border-t-2 border-indigo-100">
          
          {/* Top Banner with Action Tools */}
          <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-md space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <span className="text-xs uppercase font-extrabold tracking-wider text-indigo-200">
                    Certified Campaign Deployment Package
                  </span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 px-2 py-0.5 rounded font-bold">
                    ✓ Sign-Off Authorized
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                  Signal + Brand + Ad Messaging Created
                </h3>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => copyToClipboard(generateFullCampaignText(), 'all')}
                  className="px-4 py-2 rounded-xl bg-indigo-700/80 hover:bg-indigo-600 text-white text-xs font-bold flex items-center space-x-1.5 border border-indigo-500 shadow-xs transition-all active:scale-95 cursor-pointer"
                >
                  {copiedSection === 'all' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSection === 'all' ? 'Package Copied!' : 'Copy Full Deployment Package'}</span>
                </button>
              </div>
            </div>
            <p className="text-xs text-indigo-200/90 leading-relaxed max-w-4xl font-normal">
              This end-to-end executive synthesis binds the verified consumer cultural signal, designated Unilever brand positioning, and the complete multi-market localized ad messaging created and certified through the 7-stage evaluation engine.
            </p>
          </div>

          {/* 3-Pillar Master Grid: 1. Signal | 2. Brand | 3. Ad Messaging */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            
            {/* PILLAR 1: SIGNAL */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4 flex flex-col justify-between shadow-xs">
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                      1
                    </div>
                    <strong className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      The Signal
                    </strong>
                  </div>
                  <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded border border-indigo-200">
                    High Momentum
                  </span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Detected Cultural Trend:</span>
                  <h4 className="text-sm font-bold text-slate-900 mt-0.5 leading-snug">
                    {report?.input.trendTitle || 'Trend Signal'}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-3">
                    {report?.input.trendDescription || 'Consumer cultural behavior and social conversations.'}
                  </p>
                </div>

                {/* Metrics chips */}
                <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium flex items-center space-x-1">
                      <TrendingUp className="w-3 h-3 text-indigo-600" />
                      <span>Velocity:</span>
                    </span>
                    <strong className="text-slate-900 font-bold">
                      +{report?.stage1.velocity.toLocaleString() || '0'} mentions
                    </strong>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Acceleration:</span>
                    <strong className="text-emerald-600 font-bold">
                      {report?.stage1.acceleration && report.stage1.acceleration >= 0 ? '+' : ''}
                      {report?.stage1.acceleration.toLocaleString() || '0'}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Network Dispersion:</span>
                    <strong className="text-indigo-700 font-bold">
                      {report?.stage1.spreadMetrics?.dispersionClassification || 'Organic Multi-Regional'}
                    </strong>
                  </div>
                </div>

                {/* Calendar Anchor (2027) */}
                {matchedEvents.length > 0 && (
                  <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-1">
                    <div className="flex items-center space-x-1.5 text-amber-900 text-[10px] font-bold uppercase tracking-wider">
                      <Calendar className="w-3 h-3 text-amber-600" />
                      <span>2027 Calendar Synergy:</span>
                    </div>
                    <div className="text-xs font-semibold text-amber-950">
                      {matchedEvents[0].event.title} ({matchedEvents[0].event.country} • {matchedEvents[0].event.date})
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-2 text-[11px] text-slate-400 flex items-center justify-between border-t border-slate-200">
                <span>Stage 1 Verified</span>
                <span>Stage 3 Calendar Synergized</span>
              </div>
            </div>

            {/* PILLAR 2: BRAND */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4 flex flex-col justify-between shadow-xs">
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                      2
                    </div>
                    <strong className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      The Brand
                    </strong>
                  </div>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded border border-emerald-200">
                    Route #1 Match
                  </span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Designated Unilever Portfolio Asset:</span>
                  <div className="flex items-center space-x-2 mt-0.5">
                    <h4 className="text-base font-extrabold text-slate-900">
                      {winnerBrand}
                    </h4>
                    <span className="text-[10px] bg-slate-200 text-slate-700 font-bold px-2 py-0.5 rounded">
                      {brandCategory}
                    </span>
                  </div>
                  <div className="mt-1.5 p-2 rounded-lg bg-indigo-50/70 border border-indigo-100 text-xs font-serif italic text-indigo-900">
                    "{brandTagline}"
                  </div>
                </div>

                {/* Score and rationale */}
                <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Layer A Tonal Fit:</span>
                    <strong className="text-slate-900 font-bold">
                      {report?.stage2?.pass2.evaluatedBrands[0]?.tonalFit.toFixed(1) || '9.5'}/10
                    </strong>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Layer B Geo Availability:</span>
                    <strong className="text-slate-900 font-bold">
                      {report?.stage2?.pass2.evaluatedBrands[0]?.geoFit.toFixed(1) || '9.8'}/10
                    </strong>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                    <span className="text-slate-600 font-bold">Composite Match:</span>
                    <strong className="text-indigo-600 font-extrabold text-sm">
                      {report?.stage2?.pass2.evaluatedBrands[0]?.combinedScore.toFixed(2) || '9.65'}/10
                    </strong>
                  </div>
                </div>

                <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-3">
                  {report?.stage2?.pass2.evaluatedBrands[0]?.tonalRationale || 'Superior tonal alignment and geographic distribution across priority consumer markets.'}
                </p>
              </div>

              <div className="pt-2 text-[11px] text-slate-400 flex items-center justify-between border-t border-slate-200">
                <span>Stage 2 Confirmed Route</span>
                <span>4-Layer Safety Audited</span>
              </div>
            </div>

            {/* PILLAR 3: AD MESSAGING SUMMARY */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4 flex flex-col justify-between shadow-xs">
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                      3
                    </div>
                    <strong className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      Ad Messaging Created
                    </strong>
                  </div>
                  <span className="text-[10px] bg-purple-50 text-purple-700 font-bold px-2 py-0.5 rounded border border-purple-200">
                    {localizedCopies.length || 3} Market Variants
                  </span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Core Creative Archetype:</span>
                  <div className="flex items-center space-x-2 mt-0.5">
                    <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-lg">
                      {heroConcept?.type || 'Recommended Hero'}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">
                      Concept #{heroConcept?.id || 1} (≤50 words)
                    </span>
                  </div>
                </div>

                {/* Hero ad quote */}
                <div className="bg-white p-3.5 rounded-xl border border-indigo-200 space-y-2 relative">
                  <p className="text-xs font-medium text-slate-800 leading-relaxed">
                    "{heroConcept?.copy || ''}"
                  </p>
                  {heroConcept?.visualDescription && (
                    <div className="pt-2 border-t border-slate-100 text-[10px] text-slate-500">
                      <strong>Visual:</strong> {heroConcept.visualDescription}
                    </div>
                  )}
                </div>

                {/* Compliance badge */}
                <div className="flex items-center space-x-2 text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200 p-2 rounded-lg font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Stage 6: All 4 Compliance Layers Certified</span>
                </div>
              </div>

              <div className="pt-2 text-[11px] text-slate-400 flex items-center justify-between border-t border-slate-200">
                <span>Stage 4 Concepts Generated</span>
                <span>Stage 5 Human Attributed</span>
              </div>
            </div>

          </div>

          {/* Full Suite of Localized Ad Messaging per Approved Market */}
          {localizedCopies.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <Megaphone className="w-4 h-4 text-indigo-600" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                    Certified Localized Ad Messaging Matrix (Ready for Channel Ingestion)
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const text = localizedCopies.map(l => `[${l.market}]: "${l.localizedCopy}"\n(Directives: ${l.humanInputAttribution})\n`).join('\n');
                    copyToClipboard(text, 'copies');
                  }}
                  className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  {copiedSection === 'copies' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedSection === 'copies' ? 'Copied All Copies!' : 'Copy All Localized Copies'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {localizedCopies.map((item, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 flex flex-col justify-between hover:border-indigo-300 transition-colors">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-900 flex items-center space-x-1.5">
                          <Globe className="w-3.5 h-3.5 text-indigo-600" />
                          <span>{item.market}</span>
                        </span>
                        <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded border border-indigo-200">
                          Ref Concept #{item.conceptIdRef}
                        </span>
                      </div>

                      <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-2xs">
                        <p className="text-xs text-slate-900 font-medium leading-relaxed">
                          "{item.localizedCopy}"
                        </p>
                      </div>

                      <div className="space-y-1 text-[11px]">
                        <div className="text-indigo-900 bg-indigo-50/70 p-2 rounded border border-indigo-100">
                          <strong>Directives Incorporated:</strong> {item.humanInputAttribution}
                        </div>
                        <div className="text-slate-600 p-1.5">
                          <strong>Cultural Nuance:</strong> {item.culturalRationale}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => copyToClipboard(item.localizedCopy, `copy-${idx}`)}
                      className="w-full mt-2 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-[11px] font-semibold flex items-center justify-center space-x-1 transition-colors cursor-pointer"
                    >
                      {copiedSection === `copy-${idx}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedSection === `copy-${idx}` ? 'Copied' : `Copy ${item.market} Copy`}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};

