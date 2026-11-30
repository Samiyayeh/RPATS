import React, { useState } from 'react';
import {
  Search,
  CheckCircle2,
  Clock,
  ArrowRight,
  RefreshCw,
  Building,
  Calendar,
  Layers,
  FileCheck,
  CreditCard,
  AlertOctagon,
  BarChart2,
  LayoutGrid,
  Calculator
} from 'lucide-react';

interface Module2Props {
  onSelectSyncRow?: () => void;
}

export const Screen3TreasuryDashboard: React.FC<Module2Props> = ({ onSelectSyncRow }) => {
  const [pinLookup, setPinLookup] = useState('');
  const [taxYear, setTaxYear] = useState('2026');

  return (
    <div className="p-6 space-y-5 bg-[#F9FAFB] min-h-full">
      {/* Top Header */}
      <div className="flex items-center justify-between bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs">
        <div>
          <div className="text-[11px] font-mono text-gray-400 mb-0.5">
            Municipal Treasury &gt; Dashboard &amp; Live Assessment Stream
          </div>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">
            Treasury Dashboard &amp; Real-Time Sync Feed
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative w-80">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search Taxpayer Name, PIN, or OR Number..."
              className="w-full bg-[#F3F4F6] text-xs rounded-md pl-8 pr-3 py-1.5 border border-transparent focus:border-gray-300 focus:bg-white focus:outline-none transition-all"
            />
          </div>

          <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-md font-medium">
            <Calendar className="w-3.5 h-3.5 text-gray-400" />
            <span>Thursday, Sept 24, 2026</span>
          </div>
        </div>
      </div>

      {/* Real-Time Sync Notification Banner */}
      <div className="bg-white border border-[#E5E7EB] rounded-lg p-3.5 shadow-2xs flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
            REAL-TIME ASSESSOR BRIDGE
          </span>
          <p className="text-xs text-gray-800">
            <strong>1 new approved Tax Declaration</strong> synchronized from Capitol approval 6 minutes ago (PIN <span className="font-mono text-gray-900 font-bold">024-18-0012-005-22</span>). Ready for immediate billing calculation.
          </p>
        </div>

        <button
          onClick={onSelectSyncRow}
          className="text-xs font-semibold text-black hover:underline flex items-center gap-1 shrink-0 ml-4"
        >
          <span>Calculate Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Metrics Overview */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs">
          <div className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider">TODAY'S RPT COLLECTIONS</div>
          <div className="text-xl font-extrabold text-gray-900 mt-1">PHP 184,520.00</div>
          <p className="text-[11px] text-gray-500 mt-1">48 Transactions processed</p>
        </div>

        <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs">
          <div className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider">NEW ASSESSOR ROLLS SYNCED</div>
          <div className="text-xl font-extrabold text-gray-900 mt-1">12 Properties</div>
          <p className="text-[11px] text-emerald-600 font-medium mt-1">Zero manual roll encoding</p>
        </div>

        <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs">
          <div className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider">DISCOUNTS GRANTED (Q1)</div>
          <div className="text-xl font-extrabold text-gray-900 mt-1">PHP 18,452.00</div>
          <p className="text-[11px] text-gray-500 mt-1">10% prompt payment incentive</p>
        </div>

        <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs">
          <div className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider">TAX CLEARANCES RELEASED</div>
          <div className="text-xl font-extrabold text-emerald-700 mt-1">41 Issued</div>
          <p className="text-[11px] text-emerald-600 font-medium mt-1">Average release: 3 minutes</p>
        </div>
      </div>

      {/* Main Content Layout (Left Table 820px, Right Quick Lookup 340px) */}
      <div className="grid grid-cols-12 gap-5 items-start">
        {/* Left Section: Live Incoming Assessment Queue Table (col-span-8) */}
        <div className="col-span-8 bg-white rounded-lg border border-[#E5E7EB] shadow-2xs overflow-x-auto">
          <div className="p-4 border-b border-gray-200 bg-[#FAFBFD] flex items-center justify-between">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider whitespace-nowrap">
              Live Incoming Assessment Synchronization Queue
            </h3>
            <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 inline-flex items-center gap-1 whitespace-nowrap shrink-0">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> Bridge Active
            </span>
          </div>

          <table className="w-full text-xs text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 font-semibold border-b border-gray-200 uppercase tracking-wider text-[10px]">
                <th className="py-3 px-3.5 whitespace-nowrap">Sync Time</th>
                <th className="py-3 px-3.5 whitespace-nowrap">Property Index No.</th>
                <th className="py-3 px-3.5 whitespace-nowrap">Owner Name</th>
                <th className="py-3 px-3.5 whitespace-nowrap">Classification</th>
                <th className="py-3 px-3.5 text-right whitespace-nowrap">Assessed Value</th>
                <th className="py-3 px-3.5 text-center whitespace-nowrap">Roll Source</th>
                <th className="py-3 px-3.5 text-right whitespace-nowrap">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-sans">
              <tr className="hover:bg-gray-50/80 transition-colors bg-amber-50/30">
                <td className="py-3.5 px-3.5 text-gray-500 font-mono text-[11px] whitespace-nowrap">10:28 AM (6m ago)</td>
                <td className="py-3.5 px-3.5 font-mono font-bold text-gray-900 whitespace-nowrap">024-18-0012-005-22</td>
                <td className="py-3.5 px-3.5 font-semibold text-gray-900 whitespace-nowrap">Juan M. Dela Cruz</td>
                <td className="py-3.5 px-3.5 text-gray-700 whitespace-nowrap">Residential 1 (450 sqm)</td>
                <td className="py-3.5 px-3.5 text-right font-mono font-bold text-gray-900 whitespace-nowrap">PHP 108,000.00</td>
                <td className="py-3.5 px-3.5 text-center whitespace-nowrap">
                  <span className="inline-flex items-center justify-center whitespace-nowrap bg-emerald-100 text-emerald-900 border border-emerald-300 text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
                    Capitol CIS Approved
                  </span>
                </td>
                <td className="py-3.5 px-3.5 text-right whitespace-nowrap">
                  <button
                    onClick={onSelectSyncRow}
                    className="px-3 py-1 bg-white border border-gray-300 text-gray-800 rounded font-semibold hover:bg-gray-50 transition-colors text-[11px] whitespace-nowrap"
                  >
                    View Ledger
                  </button>
                </td>
              </tr>

              <tr className="hover:bg-gray-50/80 transition-colors">
                <td className="py-3.5 px-3.5 text-gray-500 font-mono text-[11px] whitespace-nowrap">09:45 AM</td>
                <td className="py-3.5 px-3.5 font-mono text-gray-700 whitespace-nowrap">024-18-0003-014-08</td>
                <td className="py-3.5 px-3.5 font-semibold text-gray-900 whitespace-nowrap">Salvador B. Ramos</td>
                <td className="py-3.5 px-3.5 text-gray-700 whitespace-nowrap">Commercial 1</td>
                <td className="py-3.5 px-3.5 text-right font-mono text-gray-900 whitespace-nowrap">PHP 840,000.00</td>
                <td className="py-3.5 px-3.5 text-center whitespace-nowrap">
                  <span className="inline-flex items-center justify-center whitespace-nowrap bg-gray-100 text-gray-800 border border-gray-200 text-[10px] font-medium px-2.5 py-0.5 rounded">
                    Assessor Roll
                  </span>
                </td>
                <td className="py-3.5 px-3.5 text-right whitespace-nowrap">
                  <button className="px-3 py-1 bg-white border border-gray-300 text-gray-800 rounded font-semibold hover:bg-gray-50 transition-colors text-[11px] whitespace-nowrap">
                    View Ledger
                  </button>
                </td>
              </tr>

              <tr className="hover:bg-gray-50/80 transition-colors">
                <td className="py-3.5 px-3.5 text-gray-500 font-mono text-[11px] whitespace-nowrap">08:15 AM</td>
                <td className="py-3.5 px-3.5 font-mono text-gray-700 whitespace-nowrap">024-18-0009-002-15</td>
                <td className="py-3.5 px-3.5 font-semibold text-gray-900 whitespace-nowrap">Beatriz A. Gomez</td>
                <td className="py-3.5 px-3.5 text-gray-700 whitespace-nowrap">Agricultural</td>
                <td className="py-3.5 px-3.5 text-right font-mono text-gray-900 whitespace-nowrap">PHP 92,000.00</td>
                <td className="py-3.5 px-3.5 text-center whitespace-nowrap">
                  <span className="inline-flex items-center justify-center whitespace-nowrap bg-gray-100 text-gray-800 border border-gray-200 text-[10px] font-medium px-2.5 py-0.5 rounded">
                    Assessor Roll
                  </span>
                </td>
                <td className="py-3.5 px-3.5 text-right whitespace-nowrap">
                  <button className="px-3 py-1 bg-white border border-gray-300 text-gray-800 rounded font-semibold hover:bg-gray-50 transition-colors text-[11px] whitespace-nowrap">
                    View Ledger
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Right Section: Direct Parcel Ledger Lookup Card (col-span-4) */}
        <div className="col-span-4 bg-white rounded-lg border border-[#E5E7EB] shadow-2xs p-5 space-y-4">
          <div className="border-b border-gray-100 pb-2">
            <h3 className="text-sm font-bold text-gray-900">Direct Parcel Ledger Lookup</h3>
            <p className="text-[11px] text-gray-500">Query municipal tax rolls instantly</p>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Enter PIN or Old TD No.
              </label>
              <input
                type="text"
                value={pinLookup}
                onChange={(e) => setPinLookup(e.target.value)}
                placeholder="e.g. 024-18-0012-005-22"
                className="w-full bg-[#F9FAFB] border border-gray-300 rounded p-2 text-xs font-mono text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Tax Year
              </label>
              <input
                type="text"
                value={taxYear}
                onChange={(e) => setTaxYear(e.target.value)}
                className="w-full bg-[#F9FAFB] border border-gray-300 rounded p-2 text-xs font-mono text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
              />
            </div>

            <button className="w-full py-2 bg-white border border-gray-300 text-gray-900 font-semibold text-xs rounded hover:bg-gray-50 transition-colors shadow-2xs">
              Fetch Assessment Ledger
            </button>
          </div>

          <div className="p-3 bg-gray-50 border border-gray-200 rounded text-[11px] text-gray-600 leading-relaxed">
            <strong>Note:</strong> Real-time synchronization eliminates the need to cross-check physical books in the Assessor's office.
          </div>
        </div>
      </div>
    </div>
  );
};
