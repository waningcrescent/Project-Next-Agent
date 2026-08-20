import React, { useState } from 'react';
import { 
  Lock, 
  CheckCircle2, 
  UserCheck, 
  ShieldAlert, 
  Send, 
  Sparkles, 
  Globe,
  PenTool,
  Clock
} from 'lucide-react';
import { Stage7Approval } from '../types';

interface Stage7ViewProps {
  stage7: Stage7Approval;
  onSignOff: (signerName: string, signerRole: string, notes: string, approvedMarkets: string[]) => void;
  isLoading?: boolean;
}

export const Stage7View: React.FC<Stage7ViewProps> = ({
  stage7,
  onSignOff,
  isLoading = false
}) => {
  const [signerName, setSignerName] = useState('Ananya Sen');
  const [signerRole, setSignerRole] = useState('VP Brand Strategy & Digital Marketing');
  const [notes, setNotes] = useState('Approved for localized paid digital rollout and quick-commerce banners.');
  const [selectedMarkets, setSelectedMarkets] = useState<string[]>(stage7.candidateMarkets || []);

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
              Human Approval Gate & Final Sign-Off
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
            <span>{stage7.isApproved ? 'Human Sign-Off Recorded' : 'Awaiting Human Sign-Off'}</span>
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
              <span>Record Executive Sign-Off</span>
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
              <strong className="text-[10px] text-emerald-700 uppercase block font-bold">Directive:</strong>
              <p className="mt-0.5">{stage7.approvalRecord.notes}</p>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
