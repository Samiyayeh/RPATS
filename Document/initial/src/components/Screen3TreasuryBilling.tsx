import React, { useState } from 'react';
import {
  Printer,
  ArrowRight,
  Info,
  CheckCircle2,
  Calendar,
  DollarSign
} from 'lucide-react';

interface BillingCalculatorProps {
  onProceedToCashier?: () => void;
}

export const Screen3TreasuryBilling: React.FC<BillingCalculatorProps> = ({ onProceedToCashier }) => {
  const [fullSettlement, setFullSettlement] = useState(true);

  return (
    <div className="p-6 space-y-5 bg-[#F9FAFB] min-h-full">
      {/* Top Header */}
      <div className="flex items-center justify-between bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs">
        <div>
          <div className="text-[11px] font-mono text-gray-400 mb-0.5">
            Treasury &gt; Billing Calculator &gt; Docket #PAS-2026-0849
          </div>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">
            Tax Billing &amp; Dues Calculator
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button className="px-3 py-2 border border-gray-300 text-xs font-semibold text-gray-700 rounded hover:bg-gray-50 transition-colors flex items-center gap-1.5">
            <Printer className="w-3.5 h-3.5" />
            Print Assessment Notice
          </button>

          <button
            onClick={onProceedToCashier}
            className="px-4 py-2 bg-[#111827] text-white text-xs font-semibold rounded hover:bg-black transition-all flex items-center gap-1.5 shadow-2xs"
          >
            <span>Proceed to Cashier Payment</span>
            <ArrowRight className="w-3.5 h-3.5 text-gray-300" />
          </button>
        </div>
      </div>

      {/* Taxpayer & Property Profile Card */}
      <div className="bg-white rounded-lg border border-[#E5E7EB] shadow-2xs p-5">
        <div className="grid grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-gray-400 block text-[10px] uppercase font-semibold">Taxpayer Name</span>
            <strong className="text-gray-900 text-sm block mt-0.5">Juan M. Dela Cruz</strong>
            <span className="text-gray-500 text-[11px]">Contact: 0917-555-8912</span>
          </div>

          <div>
            <span className="text-gray-400 block text-[10px] uppercase font-semibold">Property PIN &amp; Location</span>
            <span className="font-mono text-gray-900 font-bold block mt-0.5">024-18-0012-005-22</span>
            <span className="text-gray-500 text-[11px]">Brgy. Sta. Rosa del Sur, Pasacao</span>
          </div>

          <div>
            <span className="text-gray-400 block text-[10px] uppercase font-semibold">Classification &amp; Area</span>
            <strong className="text-gray-900 block mt-0.5">Residential 1 (R-1)</strong>
            <span className="text-gray-500 text-[11px]">Land Area: 450.00 sqm</span>
          </div>

          <div>
            <span className="text-gray-400 block text-[10px] uppercase font-semibold">Valuation Summary</span>
            <span className="text-gray-700 block mt-0.5">Market Val: PHP 540,000.00</span>
            <span className="font-mono font-bold text-gray-900">Assessed Val: PHP 108,000.00 (20%)</span>
          </div>
        </div>
      </div>

      {/* Itemized Annual Real Property Tax Computation Table */}
      <div className="bg-white rounded-lg border border-[#E5E7EB] shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-[#FAFBFD]">
          <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
            Itemized Annual Real Property Tax Computation (CY 2026)
          </h3>
        </div>

        <table className="w-full text-xs text-left">
          <thead>
            <tr className="bg-gray-50 text-gray-500 font-semibold border-b border-gray-200 uppercase tracking-wider text-[10px]">
              <th className="py-3 px-4">Tax Component</th>
              <th className="py-3 px-4">Statutory Rate</th>
              <th className="py-3 px-4 text-right">Basis (Assessed Value)</th>
              <th className="py-3 px-4 text-right">Gross Annual Due</th>
              <th className="py-3 px-4 text-right">Applicable Incentive / Penalty</th>
              <th className="py-3 px-4 text-right">Net Due</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-sans">
            <tr>
              <td className="py-3.5 px-4 font-bold text-gray-900">Basic Real Property Tax</td>
              <td className="py-3.5 px-4 text-gray-600">1.00% (RA 7160)</td>
              <td className="py-3.5 px-4 text-right font-mono text-gray-700">PHP 108,000.00</td>
              <td className="py-3.5 px-4 text-right font-mono text-gray-900">PHP 1,080.00</td>
              <td className="py-3.5 px-4 text-right font-mono text-emerald-700 font-medium">
                -10% Prompt Discount (-PHP 108.00)
              </td>
              <td className="py-3.5 px-4 text-right font-mono font-bold text-gray-900">PHP 972.00</td>
            </tr>

            <tr>
              <td className="py-3.5 px-4 font-bold text-gray-900">Special Education Fund (SEF)</td>
              <td className="py-3.5 px-4 text-gray-600">1.00% (Sec. 235)</td>
              <td className="py-3.5 px-4 text-right font-mono text-gray-700">PHP 108,000.00</td>
              <td className="py-3.5 px-4 text-right font-mono text-gray-900">PHP 1,080.00</td>
              <td className="py-3.5 px-4 text-right font-mono text-emerald-700 font-medium">
                -10% Prompt Discount (-PHP 108.00)
              </td>
              <td className="py-3.5 px-4 text-right font-mono font-bold text-gray-900">PHP 972.00</td>
            </tr>

            <tr className="bg-gray-50 font-bold text-gray-900">
              <td colSpan={3} className="py-3.5 px-4 text-right uppercase text-[10px]">
                TOTAL REAL PROPERTY TAX DUE (TAX YEAR 2026):
              </td>
              <td className="py-3.5 px-4 text-right font-mono">PHP 2,160.00</td>
              <td className="py-3.5 px-4 text-right font-mono text-emerald-700">-PHP 216.00</td>
              <td className="py-3.5 px-4 text-right font-mono text-base text-gray-900">PHP 1,944.00</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Automated Statutory Rule Explainer */}
      <div className="p-4 bg-[#F3F4F6] rounded-md flex items-start gap-3 text-xs text-gray-800">
        <Info className="w-5 h-5 text-gray-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Statutory Rule Applied:</strong> 10% Prompt Payment Discount automatically applied in accordance with Pasacao Municipal Revenue Code (Payment made in Q1). No prior-year delinquencies detected from 1949–2025 archival audit.
        </p>
      </div>

      {/* Quarterly Installment Breakdown */}
      <div className="bg-white rounded-lg border border-[#E5E7EB] shadow-2xs p-5 space-y-3">
        <div className="flex items-center justify-between border-b border-gray-100 pb-2">
          <span className="text-xs font-bold text-gray-900 uppercase tracking-wider">
            Quarterly Installment Breakdown
          </span>

          <label className="flex items-center gap-2 text-xs font-semibold text-gray-800 cursor-pointer">
            <input
              type="checkbox"
              checked={fullSettlement}
              onChange={(e) => setFullSettlement(e.target.checked)}
              className="accent-black rounded"
            />
            <span>Full Annual Settlement (Recommended for Clearance)</span>
          </label>
        </div>

        <div className="grid grid-cols-4 gap-3 text-center text-xs font-mono">
          <div className="p-3 bg-gray-50 border border-gray-200 rounded">
            <div className="text-[10px] text-gray-500 font-sans uppercase font-bold">Q1 (Due Mar 31)</div>
            <div className="font-bold text-gray-900 mt-1">PHP 486.00</div>
            <span className="text-[9px] font-sans text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded mt-1 inline-block">
              Current
            </span>
          </div>

          <div className="p-3 bg-gray-50 border border-gray-200 rounded">
            <div className="text-[10px] text-gray-500 font-sans uppercase font-bold">Q2 (Due Jun 30)</div>
            <div className="font-bold text-gray-900 mt-1">PHP 486.00</div>
          </div>

          <div className="p-3 bg-gray-50 border border-gray-200 rounded">
            <div className="text-[10px] text-gray-500 font-sans uppercase font-bold">Q3 (Due Sep 30)</div>
            <div className="font-bold text-gray-900 mt-1">PHP 486.00</div>
          </div>

          <div className="p-3 bg-gray-50 border border-gray-200 rounded">
            <div className="text-[10px] text-gray-500 font-sans uppercase font-bold">Q4 (Due Dec 31)</div>
            <div className="font-bold text-gray-900 mt-1">PHP 486.00</div>
          </div>
        </div>
      </div>
    </div>
  );
};
