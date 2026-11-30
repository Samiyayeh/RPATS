import React from 'react';
import {
  Printer,
  Mail,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Building,
  QrCode
} from 'lucide-react';

interface ClearanceProps {
  onReturnToDashboard?: () => void;
}

export const Screen3TreasuryClearance: React.FC<ClearanceProps> = ({ onReturnToDashboard }) => {
  return (
    <div className="p-6 bg-[#F9FAFB] min-h-full flex flex-col items-center justify-center">
      {/* Header Actions */}
      <div className="max-w-3xl w-full flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">
            Electronic Tax Clearance Certificate Generated
          </h2>
          <p className="text-xs text-gray-500">
            Authenticated real property tax clearance issued upon full payment reconciliation
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 border border-gray-300 text-xs font-semibold text-gray-700 rounded hover:bg-gray-50 transition-colors flex items-center gap-1">
            <Mail className="w-3.5 h-3.5" /> Email to Taxpayer
          </button>

          <button className="px-3.5 py-1.5 bg-[#111827] text-white text-xs font-semibold rounded hover:bg-black transition-colors flex items-center gap-1.5 shadow-2xs">
            <Printer className="w-3.5 h-3.5 text-gray-300" /> Print Official Certificate
          </button>

          <button
            onClick={onReturnToDashboard}
            className="px-3 py-1.5 border border-gray-300 text-xs font-semibold text-gray-700 rounded hover:bg-gray-50 transition-colors"
          >
            Return to Treasury Dashboard
          </button>
        </div>
      </div>

      {/* Main Certificate Container */}
      <div className="max-w-3xl w-full bg-white rounded-xl border-2 border-[#111827] shadow-lg p-10 space-y-6">
        {/* Header Block */}
        <div className="text-center space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
            REPUBLIC OF THE PHILIPPINES • PROVINCE OF CAMARINES SUR
          </div>
          <div className="text-xs font-bold text-gray-900">MUNICIPALITY OF PASACAO</div>
          <div className="text-xs font-semibold text-gray-700">OFFICE OF THE MUNICIPAL TREASURER</div>
          <h1 className="text-lg font-black text-gray-900 uppercase tracking-wider pt-3">
            CERTIFICATION OF REAL PROPERTY TAX PAYMENT (TAX CLEARANCE)
          </h1>
        </div>

        {/* Serial & Date Bar */}
        <div className="flex items-center justify-between text-xs border-b border-gray-200 pb-2 font-mono">
          <div>
            <span className="text-gray-500">Clearance Serial No.:</span>{' '}
            <strong className="text-gray-900 font-bold">TC-PAS-2026-0419</strong>
          </div>
          <div>
            <span className="text-gray-500">Date Issued:</span>{' '}
            <strong className="text-gray-900">September 24, 2026</strong> |{' '}
            <span className="text-emerald-700 font-bold">Valid until December 31, 2026</span>
          </div>
        </div>

        {/* Certification Body Text */}
        <div className="space-y-4 text-xs text-justify leading-relaxed font-sans text-gray-800">
          <p>
            <strong>TO WHOM IT MAY CONCERN:</strong> This is to certify that according to the records of this Office, the real property declared in the name of <strong>JUAN M. DELA CRUZ</strong>, covered by Tax Declaration No. <span className="font-mono">TD-2026-024-04912</span>, Property Index Number <span className="font-mono">024-18-0012-005-22</span>, situated at Brgy. Sta. Rosa del Sur, Pasacao, Camarines Sur, with an Assessed Value of <strong>ONE HUNDRED EIGHT THOUSAND PESOS (PHP 108,000.00)</strong>, has been <strong>FULLY PAID</strong> of all Real Property Taxes and Special Education Funds up to and including Tax Year 2026.
          </p>

          <p>
            This certification is issued upon the request of the interested party for the purpose of <strong>TRANSFER OF ASSESSMENT / CONVEYANCE REGISTRATION</strong>.
          </p>
        </div>

        {/* Payment Audit Metadata Box */}
        <div className="bg-[#F9FAFB] border border-gray-200 p-4 rounded-md grid grid-cols-2 gap-3 text-xs">
          <div>
            <span className="text-gray-400 block text-[10px] uppercase font-semibold">Official Receipt No.</span>
            <strong className="text-gray-900 font-mono">OR-2026-993841</strong>
          </div>

          <div>
            <span className="text-gray-400 block text-[10px] uppercase font-semibold">Total Amount Paid</span>
            <strong className="text-gray-900 font-mono">PHP 1,944.00</strong>
          </div>

          <div>
            <span className="text-gray-400 block text-[10px] uppercase font-semibold">Payment Date</span>
            <span className="text-gray-800 font-mono">Sept 24, 2026 - 10:35 AM</span>
          </div>

          <div>
            <span className="text-gray-400 block text-[10px] uppercase font-semibold">Inter-Office Latency</span>
            <span className="text-emerald-700 font-semibold">Turnaround: 2 hrs 20 mins (Zero counter hopping)</span>
          </div>
        </div>

        {/* Bottom Sign-off & Verification Seal */}
        <div className="pt-4 grid grid-cols-2 gap-6 items-end border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 bg-black text-white p-1 rounded flex items-center justify-center font-mono text-[9px] text-center shrink-0">
              [QR TC VERIFY]
            </div>
            <p className="text-[10px] text-gray-500 leading-snug">
              Scan to verify authentic LGU Pasacao Tax Clearance token.
            </p>
          </div>

          <div className="text-right text-xs">
            <div className="border-b border-gray-900 pb-1 font-bold text-gray-900 uppercase">
              HON. MUNICIPAL TREASURER
            </div>
            <div className="text-[10px] text-gray-500 mt-1">
              Municipal Treasurer, Pasacao, Camarines Sur
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
