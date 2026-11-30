import React, { useState } from 'react';
import {
  FileSearch,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Maximize2,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Check
} from 'lucide-react';

interface Screen2InspectionProps {
  onForwardToSignoff?: () => void;
  onOpenFlagModal?: () => void;
}

export const Screen2CapitolInspection: React.FC<Screen2InspectionProps> = ({
  onForwardToSignoff,
  onOpenFlagModal
}) => {
  const [activeDocTab, setActiveDocTab] = useState<'survey' | 'deed' | 'ecar' | 'faas'>('survey');
  const [smvCheck, setSmvCheck] = useState(true);
  const [boundaryCheck, setBoundaryCheck] = useState(true);
  const [taxClearanceCheck, setTaxClearanceCheck] = useState(true);
  const [birEcarCheck, setBirEcarCheck] = useState(true);
  const [watermark, setWatermark] = useState(true);
  const [noteText, setNoteText] = useState(
    'All survey bearings conform with Provincial Survey standards. Ready for final statutory endorsement.'
  );

  return (
    <div className="p-6 space-y-4 bg-[#F9FAFB] min-h-full">
      {/* Top Docket Banner */}
      <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-gray-900 tracking-tight font-mono">
              Inspection Docket #CAP-PAS-2026-0849
            </h2>
          </div>
          <p className="text-xs text-gray-500 mt-0.5">
            Pasacao Recommending Endorsement | Declarant: <strong className="text-gray-900">Juan M. Dela Cruz</strong>
          </p>
          <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-semibold px-2 py-0.5 rounded-full inline-block mt-1">
            Under Technical Review
          </span>
        </div>

        {/* Stepper Progress */}
        <div className="hidden lg:flex items-center gap-2 text-xs font-mono">
          <span className="text-emerald-700 font-semibold flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            ✓ Pasacao Endorsed
          </span>
          <span className="text-gray-300">→</span>
          <span className="text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
            ★ Capitol Audit
          </span>
          <span className="text-gray-300">→</span>
          <span className="text-gray-400">Provincial Sign-Off</span>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenFlagModal}
            className="px-3 py-1.5 border border-red-200 text-red-700 bg-red-50 hover:bg-red-100 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
            Flag Discrepancy
          </button>

          <button
            onClick={onForwardToSignoff}
            className="px-4 py-1.5 bg-[#111827] hover:bg-black text-white text-xs font-semibold rounded-md flex items-center gap-1.5 transition-all shadow-2xs"
          >
            <span>Forward to Provincial Assessor for Sign-Off</span>
            <ArrowRight className="w-3.5 h-3.5 text-gray-300" />
          </button>
        </div>
      </div>

      {/* Two-Column Workspace */}
      <div className="grid grid-cols-12 gap-5 items-start">
        {/* Left Column - Multi-Tab Document Viewer (col-span-7) */}
        <div className="col-span-7 bg-white rounded-lg border border-[#E5E7EB] shadow-2xs flex flex-col overflow-hidden">
          {/* Top Tab Nav */}
          <div className="bg-[#FAFBFD] border-b border-[#E5E7EB] px-4 py-2 flex items-center justify-between">
            <div className="flex items-center gap-1 text-xs">
              {[
                { id: 'survey', label: 'Cadastral Survey Plan' },
                { id: 'deed', label: 'Deed of Absolute Sale' },
                { id: 'ecar', label: 'BIR eCAR & Transfer Tax' },
                { id: 'faas', label: 'Municipal FAAS' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveDocTab(tab.id as any)}
                  className={`px-3 py-1.5 font-semibold rounded-md transition-colors ${
                    activeDocTab === tab.id
                      ? 'bg-white text-gray-900 border border-gray-200 shadow-2xs'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs">
              <label className="flex items-center gap-1 text-[10px] text-gray-500 cursor-pointer">
                <input
                  type="checkbox"
                  checked={watermark}
                  onChange={(e) => setWatermark(e.target.checked)}
                  className="accent-black rounded"
                />
                <span>Watermark</span>
              </label>
            </div>
          </div>

          {/* Document Canvas */}
          <div className="bg-slate-900 p-6 h-[480px] relative overflow-hidden flex flex-col items-center justify-center text-white">
            {watermark && (
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-10 font-bold text-5xl rotate-[-30deg] tracking-widest text-white select-none">
                CAPITOL AUDIT COPY
              </div>
            )}

            {activeDocTab === 'survey' && (
              <div className="w-full h-full border border-slate-700 bg-slate-950/80 rounded p-4 relative flex flex-col justify-between font-mono text-xs">
                <div className="flex justify-between items-start text-slate-300">
                  <div>
                    <div className="font-bold text-emerald-400">LOT 4102-B, CAD. 544-D</div>
                    <div className="text-[10px] text-slate-400">Sta. Rosa del Sur, Pasacao, Camarines Sur</div>
                  </div>
                  <div className="text-right text-[10px] text-slate-400">
                    <div>Tie Line: BLLM No. 1</div>
                    <div>Scale: 1:500m</div>
                  </div>
                </div>

                {/* Plot Blueprint Visual */}
                <div className="my-auto self-center w-64 h-48 border-2 border-emerald-400 bg-emerald-950/30 rounded flex flex-col items-center justify-center p-3 relative shadow-[0_0_20px_rgba(16,185,129,0.15)]">
                  <div className="absolute -top-3 bg-slate-900 text-emerald-300 px-2 py-0.5 rounded text-[9px]">
                    N 45° 12' E, 15.00m
                  </div>
                  <div className="text-center space-y-1">
                    <span className="font-bold text-sm text-emerald-200">AREA: 450.00 SQ.M</span>
                    <p className="text-[10px] text-slate-300">Boundary Verified • No Overlap</p>
                  </div>
                </div>

                <div className="flex justify-between items-end text-[10px] text-slate-400 pt-2 border-t border-slate-800">
                  <span>Geodetic Engr: M. R. Salcedo (Reg #00481)</span>
                  <span>Approved: DENR Region V LMS</span>
                </div>
              </div>
            )}

            {activeDocTab !== 'survey' && (
              <div className="bg-white text-gray-900 p-8 rounded shadow-md max-w-md w-full font-serif text-xs space-y-3">
                <div className="text-center font-sans font-bold border-b pb-2 text-sm">
                  PROVINCIAL TECHNICAL AUDIT COPY
                </div>
                <p className="text-justify text-[11px] leading-relaxed">
                  Verified attachment: {activeDocTab.toUpperCase()} document verified against Provincial Treasury clearance records.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Provincial Examiner Audit Checklist (col-span-5) */}
        <div className="col-span-5 bg-white rounded-lg border border-[#E5E7EB] shadow-2xs p-5 space-y-4">
          <div className="border-b border-gray-200 pb-2">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Provincial Statutory Verification Checklist
            </h3>
            <p className="text-[11px] text-gray-500">RA 7160 Statutory Appraisal Audit</p>
          </div>

          <div className="space-y-3">
            {/* Checklist Item 1 */}
            <label className="flex items-start gap-3 p-3 rounded-md border border-gray-200 bg-white hover:bg-gray-50 cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={smvCheck}
                onChange={(e) => setSmvCheck(e.target.checked)}
                className="mt-0.5 accent-black rounded w-4 h-4"
              />
              <div className="text-xs">
                <div className="font-bold text-gray-900">1. Schedule of Base Market Values (SMV) Compliance</div>
                <p className="text-gray-500 text-[11px] mt-0.5">
                  Verified Pasacao R-1 Unit Value @ PHP 1,200.00/sqm = PHP 540,000.00 Base Value.
                </p>
              </div>
            </label>

            {/* Checklist Item 2 */}
            <label className="flex items-start gap-3 p-3 rounded-md border border-gray-200 bg-white hover:bg-gray-50 cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={boundaryCheck}
                onChange={(e) => setBoundaryCheck(e.target.checked)}
                className="mt-0.5 accent-black rounded w-4 h-4"
              />
              <div className="text-xs">
                <div className="font-bold text-gray-900">2. Cadastral Boundary & Non-Overlap Check</div>
                <p className="text-gray-500 text-[11px] mt-0.5">
                  Cross-checked against provincial cadastral index; no overlap with Lot 4102-A.
                </p>
              </div>
            </label>

            {/* Checklist Item 3 */}
            <label className="flex items-start gap-3 p-3 rounded-md border border-gray-200 bg-white hover:bg-gray-50 cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={taxClearanceCheck}
                onChange={(e) => setTaxClearanceCheck(e.target.checked)}
                className="mt-0.5 accent-black rounded w-4 h-4"
              />
              <div className="text-xs">
                <div className="font-bold text-gray-900">3. Tax Clearance & Prior Lien Verification</div>
                <p className="text-gray-500 text-[11px] mt-0.5">
                  Pasacao Treasury OR #7849102 verified. Zero arrears.
                </p>
              </div>
            </label>

            {/* Checklist Item 4 */}
            <label className="flex items-start gap-3 p-3 rounded-md border border-gray-200 bg-white hover:bg-gray-50 cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={birEcarCheck}
                onChange={(e) => setBirEcarCheck(e.target.checked)}
                className="mt-0.5 accent-black rounded w-4 h-4"
              />
              <div className="text-xs">
                <div className="font-bold text-gray-900">4. Documentary Stamp & BIR eCAR Completeness</div>
                <p className="text-gray-500 text-[11px] mt-0.5">
                  eCAR No. 2026-00088921 verified with BIR RDO 65.
                </p>
              </div>
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Examiner Internal Audit Notes
            </label>
            <textarea
              rows={3}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded p-2.5 text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-black placeholder:text-gray-400"
            />
          </div>

          <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-500 font-mono">
            <span>Audited by: Engr. R. Villafuerte</span>
            <span>Sept 24, 2026, 10:22 AM</span>
          </div>
        </div>
      </div>
    </div>
  );
};
