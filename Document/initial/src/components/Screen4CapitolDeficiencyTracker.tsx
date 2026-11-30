import React from 'react';
import {
  AlertCircle,
  Search,
  ArrowRight,
  ExternalLink,
  MessageSquare
} from 'lucide-react';

export const Screen4CapitolDeficiencyTracker: React.FC = () => {
  return (
    <div className="p-6 space-y-5 bg-[#F9FAFB] min-h-full">
      {/* Top Header */}
      <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">
            Flagged Discrepancies & Resolution Tracker
          </h2>
          <p className="text-xs text-gray-500">
            Monitor dossiers returned to component municipalities awaiting re-upload or clarification
          </p>
        </div>

        <div className="relative w-72">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search flagged dockets..."
            className="w-full bg-[#F3F4F6] text-xs rounded-md pl-8 pr-3 py-1.5 border border-transparent focus:border-gray-300 focus:bg-white focus:outline-none transition-all"
          />
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-lg border border-[#E5E7EB] shadow-2xs overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="bg-gray-50 text-gray-500 font-semibold border-b border-gray-200 uppercase tracking-wider text-[10px]">
              <th className="py-3 px-4 whitespace-nowrap">Docket ID</th>
              <th className="py-3 px-4 whitespace-nowrap">LGU</th>
              <th className="py-3 px-4 whitespace-nowrap">Flagged Reason</th>
              <th className="py-3 px-4 whitespace-nowrap">Examiner</th>
              <th className="py-3 px-4 whitespace-nowrap">Flagged Date</th>
              <th className="py-3 px-4 text-center whitespace-nowrap">Status</th>
              <th className="py-3 px-4 text-right whitespace-nowrap">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-sans">
            <tr className="hover:bg-gray-50/80 transition-colors">
              <td className="py-3.5 px-4 font-mono font-bold text-gray-900 whitespace-nowrap">CAP-PAS-2026-0849</td>
              <td className="py-3.5 px-4 whitespace-nowrap">
                <span className="inline-flex items-center justify-center bg-gray-100 text-gray-800 text-[10px] font-semibold px-2 py-0.5 rounded border border-gray-200 whitespace-nowrap">
                  Pasacao
                </span>
              </td>
              <td className="py-3.5 px-4 font-semibold text-red-900 whitespace-nowrap">
                Cadastral boundary tie-line deviates by 1.2m on Lot 4102-A
              </td>
              <td className="py-3.5 px-4 text-gray-700 whitespace-nowrap">Engr. R. Villafuerte</td>
              <td className="py-3.5 px-4 text-gray-500 font-mono text-[11px] whitespace-nowrap">Today, 10:30 AM</td>
              <td className="py-3.5 px-4 text-center whitespace-nowrap">
                <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-red-100 text-red-900 border border-red-300 whitespace-nowrap">
                  Awaiting LGU Re-upload
                </span>
              </td>
              <td className="py-3.5 px-4 text-right whitespace-nowrap">
                <button className="px-3 py-1 bg-white border border-gray-300 text-gray-800 rounded font-semibold hover:bg-gray-50 transition-colors text-[11px] whitespace-nowrap">
                  View Discrepancy Thread
                </button>
              </td>
            </tr>

            <tr className="hover:bg-gray-50/80 transition-colors">
              <td className="py-3.5 px-4 font-mono font-bold text-gray-900 whitespace-nowrap">CAP-CAN-2026-0312</td>
              <td className="py-3.5 px-4 whitespace-nowrap">
                <span className="inline-flex items-center justify-center bg-gray-100 text-gray-800 text-[10px] font-semibold px-2 py-0.5 rounded border border-gray-200 whitespace-nowrap">
                  Canaman
                </span>
              </td>
              <td className="py-3.5 px-4 text-gray-800 whitespace-nowrap">
                Missing BIR eCAR Notarization page
              </td>
              <td className="py-3.5 px-4 text-gray-700 whitespace-nowrap">M. Chavez</td>
              <td className="py-3.5 px-4 text-gray-500 font-mono text-[11px] whitespace-nowrap">Sept 22, 2026</td>
              <td className="py-3.5 px-4 text-center whitespace-nowrap">
                <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-900 border border-emerald-300 whitespace-nowrap">
                  Re-uploaded by LGU (Ready for Re-check)
                </span>
              </td>
              <td className="py-3.5 px-4 text-right whitespace-nowrap">
                <button className="px-3 py-1 bg-[#111827] text-white rounded font-semibold hover:bg-black transition-colors text-[11px] flex items-center gap-1 ml-auto whitespace-nowrap">
                  <span>Re-inspect Now</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
