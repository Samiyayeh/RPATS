import React, { useState } from 'react';
import {
  Inbox,
  FileSearch,
  Stamp,
  AlertCircle,
  BarChart3,
  Search,
  Building,
  CheckCircle2,
  Clock,
  ArrowRight,
  Filter,
  Check,
  ChevronRight
} from 'lucide-react';

interface Module3Props {
  onSelectDocket?: (docketId: string) => void;
}

export const Screen2CapitolMasterQueue: React.FC<Module3Props> = ({ onSelectDocket }) => {
  const [activeTab, setActiveTab] = useState('Pasacao');
  const [searchQuery, setSearchQuery] = useState('');
  const [prioritizeTransfers, setPrioritizeTransfers] = useState(true);

  const dockets = [
    {
      id: 'CAP-PAS-2026-0849',
      lgu: 'Pasacao',
      pin: '024-18-0012-005-22',
      owner: 'Juan M. Dela Cruz',
      transaction: 'Transfer of Assessment (Lot 4102-B)',
      transmitted: 'Today, 09:15 AM',
      status: 'Under Technical Review',
      badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
      isClickable: true
    },
    {
      id: 'CAP-PAS-2026-0850',
      lgu: 'Pasacao',
      pin: '024-18-0008-011-04',
      owner: 'Caranan Fishing Corp.',
      transaction: 'New Commercial Building',
      transmitted: 'Today, 11:30 AM',
      status: 'Pending Review',
      badgeClass: 'bg-gray-100 text-gray-800 border-gray-300',
      isClickable: false
    },
    {
      id: 'CAP-CAN-2026-0312',
      lgu: 'Canaman',
      pin: '019-04-0002-091-12',
      owner: 'Fausto M. Asido',
      transaction: 'Subdivision Consolidation',
      transmitted: 'Yesterday',
      status: 'Deficiency Flagged',
      badgeClass: 'bg-red-100 text-red-900 border-red-300',
      isClickable: false
    }
  ];

  return (
    <div className="p-6 space-y-5 bg-[#F9FAFB] min-h-full">
      {/* Top Header */}
      <div className="flex items-center justify-between bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs">
        <div>
          <div className="text-[11px] font-mono text-gray-400 mb-0.5">
            Provincial Capitol &gt; Review Queue &gt; All Component LGUs
          </div>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">
            Master Provincial Review Queue
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-72">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Docket ID, PIN, or Declarant..."
              className="w-full bg-[#F3F4F6] text-xs rounded-md pl-8 pr-3 py-1.5 border border-transparent focus:border-gray-300 focus:bg-white focus:outline-none transition-all"
            />
          </div>

          <select className="bg-white border border-gray-300 text-xs font-semibold rounded-md px-3 py-1.5 text-gray-800 focus:outline-none">
            <option>All 35 LGUs / Pasacao Selected</option>
            <option>Pasacao</option>
            <option>Canaman</option>
            <option>Magarao</option>
            <option>San Fernando</option>
          </select>
        </div>
      </div>

      {/* Metrics Overview */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs">
          <div className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider">TOTAL PENDING REVIEWS</div>
          <div className="text-xl font-extrabold text-gray-900 mt-1">14 Dockets</div>
          <p className="text-[11px] text-gray-500 mt-1">Across 35 component LGUs</p>
        </div>

        <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs">
          <div className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider">PASACAO PIPELINE</div>
          <div className="text-xl font-extrabold text-gray-900 mt-1">7 Dockets</div>
          <p className="text-[11px] text-amber-700 font-medium mt-1">Avg. turnaround: 5.4 hours</p>
        </div>

        <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs">
          <div className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider">DEFICIENCIES ACTIVE</div>
          <div className="text-xl font-extrabold text-red-600 mt-1">3 Returned</div>
          <p className="text-[11px] text-red-600 mt-1">Awaiting municipal re-upload</p>
        </div>

        <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs">
          <div className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider">CIS ISSUED THIS MONTH</div>
          <div className="text-xl font-extrabold text-emerald-700 mt-1">142 Clearances</div>
          <p className="text-[11px] text-emerald-600 font-medium mt-1">Zero paper courier trips</p>
        </div>
      </div>

      {/* Filter Tabs & Quick Filter */}
      <div className="bg-white p-3 rounded-lg border border-[#E5E7EB] flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-1">
          {[
            { name: 'All Dockets', count: 14 },
            { name: 'Pasacao', count: 7 },
            { name: 'Canaman', count: 3 },
            { name: 'Magarao', count: 2 },
            { name: 'San Fernando', count: 2 }
          ].map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeTab === tab.name
                  ? 'bg-[#111827] text-white shadow-2xs'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {tab.name} ({tab.count})
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs font-medium text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            checked={prioritizeTransfers}
            onChange={(e) => setPrioritizeTransfers(e.target.checked)}
            className="accent-black rounded"
          />
          <span>Prioritize Transfers of Assessment</span>
        </label>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-lg border border-[#E5E7EB] shadow-2xs overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="bg-gray-50 text-gray-500 font-semibold border-b border-gray-200 uppercase tracking-wider text-[10px]">
              <th className="py-3 px-4 whitespace-nowrap">Docket ID</th>
              <th className="py-3 px-4 whitespace-nowrap">Municipality</th>
              <th className="py-3 px-4 whitespace-nowrap">Property Index No. (PIN)</th>
              <th className="py-3 px-4 whitespace-nowrap">Owner / Declarant</th>
              <th className="py-3 px-4 whitespace-nowrap">Transaction</th>
              <th className="py-3 px-4 whitespace-nowrap">Transmitted</th>
              <th className="py-3 px-4 text-center whitespace-nowrap">Status</th>
              <th className="py-3 px-4 text-right whitespace-nowrap">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-sans">
            {dockets.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50/80 transition-colors">
                <td className="py-3.5 px-4 font-mono font-bold text-gray-900 whitespace-nowrap">{row.id}</td>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <span className="inline-flex items-center justify-center bg-gray-100 border border-gray-200 text-gray-800 text-[10px] font-semibold px-2 py-0.5 rounded whitespace-nowrap">
                    {row.lgu}
                  </span>
                </td>
                <td className="py-3.5 px-4 font-mono text-gray-600 whitespace-nowrap">{row.pin}</td>
                <td className="py-3.5 px-4 font-semibold text-gray-900 whitespace-nowrap">{row.owner}</td>
                <td className="py-3.5 px-4 text-gray-700 whitespace-nowrap">{row.transaction}</td>
                <td className="py-3.5 px-4 text-gray-500 font-mono text-[11px] whitespace-nowrap">{row.transmitted}</td>
                <td className="py-3.5 px-4 text-center whitespace-nowrap">
                  <span className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap ${row.badgeClass}`}>
                    {row.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right whitespace-nowrap">
                  {row.isClickable ? (
                    <button
                      onClick={() => onSelectDocket && onSelectDocket(row.id)}
                      className="px-3 py-1 bg-white border border-gray-300 text-gray-800 rounded font-semibold hover:bg-gray-50 transition-colors text-[11px] flex items-center gap-1.5 ml-auto whitespace-nowrap"
                    >
                      <span>Inspect</span>
                    </button>
                  ) : (
                    <button className="px-3 py-1 bg-white border border-gray-300 text-gray-800 rounded font-semibold hover:bg-gray-50 transition-colors text-[11px] whitespace-nowrap">
                      Inspect
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
