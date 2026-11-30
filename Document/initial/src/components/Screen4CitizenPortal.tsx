import React, { useState } from 'react';
import {
  Search,
  CheckCircle2,
  Clock,
  Building2,
  MapPin,
  Shield,
  ArrowRight,
  FileText,
  Building,
  Check,
  Sparkles,
  ExternalLink
} from 'lucide-react';

export const Screen4CitizenPortal: React.FC = () => {
  const [trackingCode, setTrackingCode] = useState('PAS-2026-0849');
  const [searchedCode, setSearchedCode] = useState('PAS-2026-0849');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingCode) return;
    setIsSearching(true);
    setTimeout(() => {
      setSearchedCode(trackingCode);
      setIsSearching(false);
    }, 400);
  };

  return (
    <div className="min-h-full bg-[#F8F9FA] flex flex-col justify-between p-8 text-[#111827]">
      {/* Header Branding */}
      <div className="max-w-4xl mx-auto w-full text-center space-y-2 pt-2">
        <div className="inline-flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-gray-200 shadow-2xs text-xs text-gray-700">
          <Building2 className="w-3.5 h-3.5 text-black" />
          <span>LGU Pasacao Civic-Tech Portal</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
          <span className="text-gray-500 font-mono text-[11px]">RPAT-IOSS Public Engine</span>
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
          Real Property Assessment Tracking Portal
        </h1>
        <p className="text-xs text-gray-500 max-w-lg mx-auto">
          Transparent, inter-office real-time tracking across Municipal Assessor, Provincial Capitol, and Municipal Treasury.
        </p>
      </div>

      {/* Centered Tracking Input Container */}
      <div className="max-w-2xl mx-auto w-full my-6">
        <form onSubmit={handleSearch} className="relative shadow-sm rounded-lg">
          <div className="flex items-center bg-white rounded-lg border border-gray-300 focus-within:border-black focus-within:ring-1 focus-within:ring-black p-1.5 transition-all">
            <Search className="w-5 h-5 text-gray-400 ml-3 shrink-0" />
            <input
              type="text"
              value={trackingCode}
              onChange={(e) => setTrackingCode(e.target.value)}
              placeholder="Enter 8-digit Tracking Code (e.g. PAS-2026-0849)..."
              className="w-full bg-transparent border-0 px-3 py-2 text-sm font-mono font-medium text-gray-900 focus:outline-none placeholder:text-gray-400"
            />
            <button
              type="submit"
              className="bg-[#09090B] text-white hover:bg-black font-semibold text-xs px-5 py-2.5 rounded-md flex items-center gap-2 transition-all shrink-0 active:scale-95"
            >
              {isSearching ? (
                <span>Searching...</span>
              ) : (
                <>
                  <span>Track Application</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </form>

        <div className="flex items-center justify-center gap-4 text-[11px] text-gray-500 mt-2 font-mono">
          <span>Sample Codes:</span>
          <button
            type="button"
            onClick={() => { setTrackingCode('PAS-2026-0849'); setSearchedCode('PAS-2026-0849'); }}
            className="underline hover:text-black"
          >
            PAS-2026-0849 (Active)
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={() => { setTrackingCode('PAS-2026-0112'); setSearchedCode('PAS-2026-0112'); }}
            className="underline hover:text-black"
          >
            PAS-2026-0112 (Completed)
          </button>
        </div>
      </div>

      {/* Result Card Container */}
      <div className="max-w-3xl mx-auto w-full bg-white rounded-xl border border-[#E5E7EB] shadow-sm p-6 space-y-6">
        {/* Top Summary Banner */}
        <div className="flex items-start justify-between border-b border-gray-100 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold bg-gray-100 text-gray-900 px-2.5 py-0.5 rounded border border-gray-200">
                {searchedCode}
              </span>
              <span className="text-xs text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                In Progress • Step 3 of 4
              </span>
            </div>
            <h2 className="text-lg font-bold text-gray-900 pt-1">
              Dionisio V. Villafuerte
            </h2>
            <p className="text-xs text-gray-500">
              Lot 4102-B, Brgy. Poblacion, Pasacao, Camarines Sur (450 sq.m Residential Land)
            </p>
          </div>

          <div className="text-right">
            <div className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-md text-xs font-medium text-gray-700">
              <Clock className="w-3.5 h-3.5 text-amber-600" />
              <span>Estimated Turnaround: <strong>&lt; 24 Hours</strong></span>
            </div>
            <div className="text-[10px] text-gray-400 mt-1 font-mono">Submitted: Today, 08:30 AM</div>
          </div>
        </div>

        {/* Milestone Stepper */}
        <div>
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">
            Inter-Office Workflow Tracking Stepper
          </h3>

          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2.5 before:bottom-2.5 before:w-0.5 before:bg-gray-200">
            {/* Step 1 */}
            <div className="relative flex items-start gap-4">
              <div className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                <Check className="w-3 h-3" />
              </div>
              <div className="flex-1 bg-gray-50 p-3.5 rounded-lg border border-gray-200/80">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-900">1. Document Intake & Verification</span>
                  <span className="text-[10px] font-mono text-gray-500">Jan 12, 2026 • 08:30 AM</span>
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  Conveyance Deed, Tax Clearance, and Transfer Tax receipt encoded at Pasacao Front Desk.
                </p>
                <div className="mt-2 text-[10px] font-semibold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Intake Completed
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative flex items-start gap-4">
              <div className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                <Check className="w-3 h-3" />
              </div>
              <div className="flex-1 bg-gray-50 p-3.5 rounded-lg border border-gray-200/80">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-900">2. Municipal SMV Appraisal Calculation</span>
                  <span className="text-[10px] font-mono text-gray-500">Jan 12, 2026 • 09:15 AM</span>
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  Municipal Assessor calculated Market Value (₱1,710,000.00) and Assessed Value (₱342,000.00). Draft e-TD generated.
                </p>
                <div className="mt-2 text-[10px] font-semibold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Municipal Approval Granted
                </div>
              </div>
            </div>

            {/* Step 3 (Active Step) */}
            <div className="relative flex items-start gap-4">
              <div className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px] font-bold ring-4 ring-amber-100 shadow-xs">
                3
              </div>
              <div className="flex-1 bg-amber-50/60 p-3.5 rounded-lg border border-amber-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-950 flex items-center gap-2">
                    3. Provincial Capitol Endorsement & Review
                    <span className="w-2 h-2 bg-amber-500 rounded-full animate-ping"></span>
                  </span>
                  <span className="text-[10px] font-mono text-amber-800">Under Review (Pili Capitol)</span>
                </div>
                <p className="text-xs text-amber-900 mt-1">
                  Provincial Assessor Examiner in Pili reviewing Cadastral Boundary conformity and SMV Schedule compliance for CIS issuance.
                </p>
                <div className="mt-2 text-[10px] font-semibold text-amber-800 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-600" /> Review in progress by Examiner P. Alcantara
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative flex items-start gap-4">
              <div className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-[10px] font-bold">
                4
              </div>
              <div className="flex-1 bg-gray-50/50 p-3.5 rounded-lg border border-gray-200 opacity-60">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-700">4. Treasury Billing & Instant Tax Clearance</span>
                  <span className="text-[10px] font-mono text-gray-400">Pending Step 3</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Upon Capitol CIS seal, Municipal Treasury will release final Tax Clearance and Official Receipt.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Info Box */}
        <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
          <div className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-gray-400" />
            <span>Encrypted Civic-Tech Ledger • LGU Camarines Sur</span>
          </div>
          <button className="text-black font-semibold hover:underline flex items-center gap-1">
            Need Assessor Assistance? <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-[11px] text-gray-400 pt-4">
        RPAT-IOSS © 2026 Local Government Unit of Pasacao, Camarines Sur • Powered by Inter-Office Sync Engine
      </footer>
    </div>
  );
};
