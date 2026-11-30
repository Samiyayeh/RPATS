import React, { useState } from 'react';
import {
  CreditCard,
  CheckCircle2,
  Receipt,
  ArrowRight,
  ShieldCheck,
  Building
} from 'lucide-react';

interface CashierProps {
  onValidatePayment?: () => void;
}

export const Screen3TreasuryCashier: React.FC<CashierProps> = ({ onValidatePayment }) => {
  const [payorName, setPayorName] = useState('Juan M. Dela Cruz');
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'LandBank' | 'Check'>('Cash');
  const [tenderedAmount, setTenderedAmount] = useState(2000);
  const netDue = 1944.0;
  const changeDue = tenderedAmount - netDue;

  return (
    <div className="p-6 space-y-5 bg-[#F9FAFB] min-h-full">
      {/* Top Header */}
      <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs">
        <h2 className="text-lg font-bold text-gray-900 tracking-tight">
          Cashier Payment Window #3 | Real Property Tax Collection
        </h2>
        <p className="text-xs text-gray-500">
          Record official payment, validate ledger balance, and issue clearance
        </p>
      </div>

      {/* Two-Column Cashier Layout */}
      <div className="grid grid-cols-12 gap-5 items-start">
        {/* Left Column: Payment Intake Form (col-span-7) */}
        <div className="col-span-7 bg-white rounded-lg border border-[#E5E7EB] shadow-2xs p-6 space-y-5">
          {/* Section 1: Settlement Particulars */}
          <div className="space-y-3 border-b border-gray-100 pb-4">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              1. Settlement Particulars
            </h3>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Payor Name
              </label>
              <input
                type="text"
                value={payorName}
                onChange={(e) => setPayorName(e.target.value)}
                className="w-full bg-[#F9FAFB] border border-gray-300 rounded p-2 text-xs font-semibold text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Settlement Scope
              </label>
              <div className="p-3 bg-gray-50 border border-gray-200 rounded text-xs font-semibold text-gray-900 flex items-center justify-between">
                <span>(•) Full Year 2026 Assessment</span>
                <span className="font-mono font-bold">PHP 1,944.00</span>
              </div>
            </div>
          </div>

          {/* Section 2: Payment Instrument */}
          <div className="space-y-3 border-b border-gray-100 pb-4">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              2. Payment Instrument &amp; Tender
            </h3>

            <div className="flex items-center gap-2 text-xs">
              {(['Cash', 'LandBank', 'Check'] as const).map((method) => (
                <button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`px-3 py-1.5 font-semibold rounded border transition-all ${
                    paymentMethod === method
                      ? 'bg-black text-white border-black shadow-2xs'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {method === 'Cash' && '• Cash'}
                  {method === 'LandBank' && 'LandBank Link.Biz / e-LGU'}
                  {method === 'Check' && 'Manager\'s Check'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
              <div className="p-3 bg-gray-50 border border-gray-200 rounded">
                <span className="text-[10px] text-gray-500 uppercase font-semibold block">Net Amount Due</span>
                <strong className="text-lg font-bold font-mono text-gray-900 block mt-0.5">
                  PHP 1,944.00
                </strong>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-semibold text-gray-500 mb-1">
                  Amount Tendered (PHP)
                </label>
                <input
                  type="number"
                  value={tenderedAmount}
                  onChange={(e) => setTenderedAmount(Number(e.target.value))}
                  className="w-full bg-white border border-gray-300 rounded p-2 text-lg font-mono font-bold text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>
            </div>

            <div className="p-3 bg-[#111827] text-white rounded flex items-center justify-between font-mono">
              <span className="text-xs font-sans text-gray-300 font-semibold uppercase">Change Due:</span>
              <strong className="text-xl text-white font-extrabold">
                PHP {changeDue.toFixed(2)}
              </strong>
            </div>
          </div>

          {/* Section 3: Official Receipt Sequencing */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-gray-700">Electronic OR Serial:</span>
              <span className="font-mono font-bold text-gray-900 bg-gray-100 px-2 py-0.5 rounded border border-gray-200">
                OR-2026-993841 (Valid Series)
              </span>
            </div>
            <div className="text-[10px] text-gray-500 font-mono">
              Allocation: General Fund (PHP 972.00) + Special Education Fund (PHP 972.00)
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={onValidatePayment}
            className="w-full py-3 bg-[#111827] text-white text-xs font-bold rounded-md hover:bg-black transition-all flex items-center justify-center gap-2 shadow-md active:scale-99"
          >
            <Receipt className="w-4 h-4 text-emerald-400" />
            <span>Validate Payment, Issue OR #993841 &amp; Generate Electronic Tax Clearance</span>
          </button>
        </div>

        {/* Right Column: Real-Time Payment Ledger Summary (col-span-5) */}
        <div className="col-span-5 bg-white rounded-lg border border-[#E5E7EB] shadow-2xs p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Payment Ledger Summary
            </h3>
            <span className="bg-emerald-100 text-emerald-900 border border-emerald-300 text-[10px] font-semibold px-2 py-0.5 rounded">
              READY FOR SETTLEMENT
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2 text-emerald-800 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Assessor e-TD verified &amp; synchronized (TD-2026-024-04912)</span>
            </div>

            <div className="flex items-center gap-2 text-emerald-800 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Provincial Capitol CIS clearance attached (CIS-CAM-2026-1104)</span>
            </div>

            <div className="flex items-center gap-2 text-emerald-800 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Zero prior year encumbrances or court litigation</span>
            </div>
          </div>

          {/* Live Receipt Preview Box */}
          <div className="border border-dashed border-gray-300 bg-[#F9FAFB] rounded p-4 text-xs font-mono space-y-3">
            <div className="text-center border-b border-gray-200 pb-2 font-sans">
              <div className="font-bold text-gray-900 text-xs">MUNICIPALITY OF PASACAO</div>
              <div className="text-[10px] text-gray-500">OFFICIAL RECEIPT • REAL PROPERTY TAX</div>
            </div>

            <div className="space-y-1 text-[11px]">
              <div>Date: Sept 24, 2026 - 10:35 AM</div>
              <div>Received from: <strong className="font-sans font-bold">{payorName}</strong></div>
              <div>Sum of: One Thousand Nine Hundred Forty-Four Pesos Only</div>
            </div>

            <div className="pt-3 border-t border-gray-200 text-right font-sans text-[10px]">
              <div className="font-bold text-gray-900">Maria L. Santos</div>
              <div className="text-gray-500">Revenue Collector / Cashier</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
