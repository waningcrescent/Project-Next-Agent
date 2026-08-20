import React from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  Scale, 
  Sparkles, 
  Globe2, 
  FileCheck2,
  FileWarning
} from 'lucide-react';
import { Stage6Compliance, ComplianceLayerCheck, ComplianceCheckStatus } from '../types';

interface Stage6ViewProps {
  stage6: Stage6Compliance;
}

export const Stage6View: React.FC<Stage6ViewProps> = ({ stage6 }) => {
  const getStatusBadge = (status: ComplianceCheckStatus) => {
    switch (status) {
      case 'PASS':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center space-x-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span>PASSED</span>
          </span>
        );
      case 'FAIL':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200 flex items-center space-x-1">
            <AlertTriangle className="w-3 h-3 text-rose-600" />
            <span>FLAGGED</span>
          </span>
        );
      case 'NEEDS_HUMAN_REVIEW':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 flex items-center space-x-1">
            <HelpCircle className="w-3 h-3 text-amber-600" />
            <span>NEEDS HUMAN REVIEW</span>
          </span>
        );
    }
  };

  const renderLayerCard = (layer: ComplianceLayerCheck, icon: React.ReactNode, title: string) => {
    const isClean = layer.status === 'PASS';
    return (
      <div className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 transition-all ${
        isClean ? 'bg-white border-slate-200 shadow-xs' : 'bg-amber-50/40 border-amber-200 shadow-xs'
      }`}>
        <div>
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div className="flex items-center space-x-2">
              {icon}
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                {title}
              </h4>
            </div>
            {getStatusBadge(layer.status)}
          </div>

          <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
            {layer.reasoning}
          </p>

          {/* Flags & Specifics */}
          {layer.flags && layer.flags.length > 0 && (
            <div className="mt-3 space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-amber-800 block">
                Flagged Specifics & Mitigations:
              </span>
              {layer.flags.map((flag, idx) => (
                <div key={idx} className="bg-amber-50 border border-amber-200 p-2.5 rounded-lg text-xs space-y-1">
                  <div className="text-amber-900">
                    <strong className="text-amber-800">Notice:</strong> {flag}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-sm">
            06
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                Stage 6 Evaluation
              </span>
              <span className="text-[10px] text-slate-400">• 4 Independent Non-Aggregated Audits</span>
            </div>
            <h2 className="text-base font-bold text-slate-800 tracking-tight">
              Multi-Layer Compliance & Brand Safety Audit
            </h2>
          </div>
        </div>

        <div>
          <span className="px-3 py-1.5 rounded-xl bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold flex items-center space-x-1.5 shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
            <span>4 Independent Legal/Brand Layers</span>
          </span>
        </div>
      </div>

      {/* 4 Independent Compliance Layer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {renderLayerCard(
          stage6.layer1LegalIP, 
          <Scale className="w-4 h-4 text-indigo-600" />, 
          "1. Legal & Intellectual Property"
        )}

        {renderLayerCard(
          stage6.layer2BrandToneSafety, 
          <Sparkles className="w-4 h-4 text-indigo-600" />, 
          "2. Brand & Tone Safety"
        )}

        {renderLayerCard(
          stage6.layer3CulturalRegional, 
          <Globe2 className="w-4 h-4 text-indigo-600" />, 
          "3. Cultural & Regional Sensitivity"
        )}

        {renderLayerCard(
          stage6.layer4RegulatoryClaims, 
          <FileCheck2 className="w-4 h-4 text-amber-600" />, 
          "4. Regulatory & Claims Substantiation"
        )}
      </div>

      {/* Executive Compliance Notice */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start space-x-3 text-xs text-slate-600">
        <FileWarning className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <strong className="text-slate-800 block font-semibold">
            Unilever Brand Governance Mandate:
          </strong>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            {stage6.overallReasoning || "Per Stage 6 standards, each compliance layer is verified independently. Any claim regarding performance, ingredients, or speed requires local market regulatory substantiation before deployment."}
          </p>
        </div>
      </div>

    </div>
  );
};
