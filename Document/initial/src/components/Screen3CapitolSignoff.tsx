import React from 'react';
import {
  Stamp,
  CheckCircle2,
  QrCode,
  ArrowLeft,
  ShieldCheck,
  Building
} from 'lucide-react';

interface SignoffProps {
  onBackToInspection?: () => void;
  onIssueCis?: () => void;
}

export const Screen3CapitolSignoff: React.FC<SignoffProps> = ({
  onBackToInspection,
  onIssueCis
}) => {
  return (
    <div className="p-6 bg-[#F9FAFB] min-h-full flex flex-col items-center justify-center">
      <div className="max-w-3xl w-full bg-white rounded-xl border border-[#E5E7EB] shadow-sm p-8 space-y-6">
        {/* Header Callout */}
        <div className="border-b border-gray-200 pb-4 text-center space-y-1">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Docket CAP-PAS-2026-0849 Has Cleared Technical Examination</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight mt-2">
            Final Statutory Endorsement & Certificate of Inspection and Survey (CIS)
          </h2>
          <p className="text-xs text-gray-500">
            Provincial Assessor statutory approval under RA 7160 Section 202
          </p>
        </div>

        {/* Summary Details */}
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 grid grid-cols-2 gap-3 text-xs">
          <div>
            <span className="text-gray-500 block text-[10px] uppercase font-semibold">Municipality</span>
            <strong className="text-gray-900">Pasacao, Camarines Sur</strong>
          </div>
          <div>
            <span className="text-gray-500 block text-[10px] uppercase font-semibold">Declarant & PIN</span>
            <strong className="text-gray-900">Juan M. Dela Cruz • 024-18-0012-005-22</strong>
          </div>
          <div>
            <span className="text-gray-500 block text-[10px] uppercase font-semibold">Assessed Value</span>
            <strong className="text-gray-900 font-mono">PHP 108,000.00</strong>
          </div>
          <div>
            <span className="text-gray-500 block text-[10px] uppercase font-semibold">Audited By</span>
            <span className="text-gray-800">Engr. R. Villafuerte (Provincial Technical Examiner)</span>
          </div>
        </div>

        {/* CIS Seal Box */}
        <div className="border-2 border-[#111827] rounded-lg p-6 bg-white space-y-4 shadow-2xs">
          <div className="text-center space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
              REPUBLIC OF THE PHILIPPINES • PROVINCIAL ASSESSOR'S OFFICE
            </div>
            <div className="text-xs font-bold text-gray-900">PROVINCE OF CAMARINES SUR • PILI CAPITOL</div>
            <div className="text-lg font-black font-mono text-gray-900 tracking-wider pt-2">
              CIS-CAM-2026-1104
            </div>
          </div>

          <div className="flex items-center justify-between bg-gray-50 p-4 rounded border border-gray-200">
            <div className="text-xs space-y-1">
              <div className="font-bold text-gray-900">Digital CIS Authentication Certificate</div>
              <div className="text-gray-500 text-[11px]">Encrypted Hash: 9f8a02bc411082e99a81</div>
              <div className="text-emerald-700 font-mono text-[10px]">Valid for LGU Pasacao Tax Roll Ingestion</div>
            </div>

            <div className="w-16 h-16 bg-black text-white p-1 rounded flex items-center justify-center font-mono text-[9px] text-center shrink-0">
              [QR CIS SEAL]
            </div>
          </div>

          <label className="flex items-start gap-3 text-xs text-gray-800 cursor-pointer pt-2">
            <input type="checkbox" defaultChecked className="mt-0.5 accent-black rounded w-4 h-4" />
            <span className="leading-snug">
              I hereby certify that the appraisal, assessment, and boundaries for this real property have been examined and statutorily approved for taxation purposes under Provincial Ordinance 2024-08.
            </span>
          </label>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={onBackToInspection}
            className="px-4 py-2 border border-gray-300 text-xs font-semibold text-gray-700 rounded hover:bg-gray-50 flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Inspection Workspace
          </button>

          <button
            onClick={onIssueCis}
            className="px-6 py-3 bg-[#111827] text-white text-xs font-bold rounded-md hover:bg-black transition-all flex items-center gap-2 shadow-md active:scale-99"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Sign, Issue CIS & Auto-Sync with Pasacao Treasury</span>
          </button>
        </div>
      </div>
    </div>
  );
};
