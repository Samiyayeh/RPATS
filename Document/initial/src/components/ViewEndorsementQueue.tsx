import React, { useState } from 'react';
import {
  Send,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileText,
  ExternalLink,
  ChevronRight,
  RefreshCw,
  Building,
  ShieldCheck
} from 'lucide-react';

export const ViewEndorsementQueue: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'Needs Signature' | 'At Capitol' | 'Flagged' | 'Approved'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const dockets = [
    {
      id: 'PAS-2026-0849',
      pin: '024-18-0012-005-22',
      owner: 'Juan M. Dela Cruz',
      class: 'Residential 1 (450 sqm)',
      value: 'PHP 108,000.00',
      status: 'At Capitol',
      statusLabel: 'In Review at Capitol (Pili)',
      badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
      elapsed: '4 hrs ago',
      action: 'Track Docket'
    },
    {
      id: 'PAS-2026-0847',
      pin: '024-18-0004-019-10',
      owner: 'Elena S. Villafuerte',
      class: 'Agricultural (2.4 ha)',
      value: 'PHP 284,000.00',
      status: 'Flagged',
      statusLabel: 'Deficiency: Survey Discrepancy',
      badgeClass: 'bg-red-100 text-red-900 border-red-300',
      elapsed: '1 day ago',
      action: 'Resolve Notes'
    },
    {
      id: 'PAS-2026-0842',
      pin: '024-18-0001-088-02',
      owner: 'Sta. Rosa Commercial Corp.',
      class: 'Commercial 2 (1,200 sqm)',
      value: 'PHP 1,450,000.00',
      status: 'Approved',
      statusLabel: 'CIS Approved & Synced',
      badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      elapsed: '2 days ago',
      action: 'View e-TD'
    },
    {
      id: 'PAS-2026-0850',
      pin: '024-18-0002-011-05',
      owner: 'Rodrigo V. Alcantara',
      class: 'Residential 2 (320 sqm)',
      value: 'PHP 68,000.00',
      status: 'Needs Signature',
      statusLabel: 'Pending Local Head Sign',
      badgeClass: 'bg-slate-100 text-slate-900 border-slate-300',
      elapsed: '30 mins ago',
      action: 'Sign Docket'
    }
  ];

  const filteredDockets = dockets.filter((d) => {
    if (activeTab !== 'All' && d.status !== activeTab) return false;
    if (
      searchQuery &&
      !d.id.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !d.pin.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !d.owner.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="p-6 space-y-5 bg-[#F8F9FA] min-h-full">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-4 bg-white p-4 rounded-lg shadow-xs">
        <div>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">
            Provincial Endorsement & Capitol Queue
          </h2>
          <p className="text-xs text-gray-500">
            Monitor dockets transmitted between Pasacao Assessor and the Provincial Capitol in Pili
          </p>
        </div>

        <button className="bg-[#111827] hover:bg-black text-white px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-2 transition-all shadow-xs active:scale-98">
          <Send className="w-3.5 h-3.5 text-gray-300" />
          <span>Batch Bundle & Transmit to Pili</span>
        </button>
      </div>

      {/* Metrics Bar */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs">
          <div className="text-[10px] uppercase font-semibold text-gray-500 tracking-wider">PENDING LOCAL HEAD SIGN</div>
          <div className="text-xl font-extrabold text-gray-900 mt-1">5 Dockets</div>
          <p className="text-[11px] text-gray-500 mt-1">Requires Engr. Wilson signature</p>
        </div>

        <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs">
          <div className="text-[10px] uppercase font-semibold text-gray-500 tracking-wider">UNDER REVIEW AT CAPITOL</div>
          <div className="text-xl font-extrabold text-gray-900 mt-1">7 Dockets</div>
          <p className="text-[11px] text-amber-700 font-medium mt-1">Active in Pili Provincial queue</p>
        </div>

        <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs">
          <div className="text-[10px] uppercase font-semibold text-gray-500 tracking-wider">DEFICIENCIES FLAGGED</div>
          <div className="text-xl font-extrabold text-coral-800 text-red-600 mt-1">2 Returned</div>
          <p className="text-[11px] text-red-600 mt-1">Requires surveyor correction</p>
        </div>

        <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs">
          <div className="text-[10px] uppercase font-semibold text-gray-500 tracking-wider">PROVINCIAL APPROVAL RATE</div>
          <div className="text-xl font-extrabold text-gray-900 mt-1">94.2%</div>
          <p className="text-[11px] text-emerald-600 font-medium mt-1">Avg. turnaround: 18 hours</p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-3 rounded-lg border border-[#E5E7EB] flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-1">
          {(['All', 'Needs Signature', 'At Capitol', 'Flagged', 'Approved'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeTab === tab
                  ? 'bg-[#111827] text-white shadow-2xs'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {tab === 'All' && 'All (42)'}
              {tab === 'Needs Signature' && 'Needs Signature (5)'}
              {tab === 'At Capitol' && 'At Capitol (7)'}
              {tab === 'Flagged' && 'Flagged (2)'}
              {tab === 'Approved' && 'Approved (28)'}
            </button>
          ))}
        </div>

        <div className="relative w-80">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by Docket #, PIN, or Owner Name..."
            className="w-full bg-[#F3F4F6] text-xs rounded-md pl-8 pr-3 py-1.5 border border-transparent focus:border-gray-300 focus:bg-white focus:outline-none transition-all"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-[#E5E7EB] shadow-2xs overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="bg-gray-50 text-gray-500 font-semibold border-b border-gray-200 uppercase tracking-wider text-[10px]">
              <th className="py-3 px-4 whitespace-nowrap">Docket ID</th>
              <th className="py-3 px-4 whitespace-nowrap">Property Index No. (PIN)</th>
              <th className="py-3 px-4 whitespace-nowrap">Declarant / Owner</th>
              <th className="py-3 px-4 whitespace-nowrap">Classification</th>
              <th className="py-3 px-4 text-right whitespace-nowrap">Assessed Value</th>
              <th className="py-3 px-4 text-center whitespace-nowrap">Status</th>
              <th className="py-3 px-4 text-right whitespace-nowrap">Elapsed Time</th>
              <th className="py-3 px-4 text-right whitespace-nowrap">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-sans">
            {filteredDockets.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50/80 transition-colors">
                <td className="py-3 px-4 font-mono font-bold text-gray-900 whitespace-nowrap">{row.id}</td>
                <td className="py-3 px-4 font-mono text-gray-600 whitespace-nowrap">{row.pin}</td>
                <td className="py-3 px-4 font-semibold text-gray-900 whitespace-nowrap">{row.owner}</td>
                <td className="py-3 px-4 text-gray-700 whitespace-nowrap">{row.class}</td>
                <td className="py-3 px-4 text-right font-mono font-bold text-gray-900 whitespace-nowrap">{row.value}</td>
                <td className="py-3 px-4 text-center whitespace-nowrap">
                  <span className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap ${row.badgeClass}`}>
                    {row.statusLabel}
                  </span>
                </td>
                <td className="py-3 px-4 text-right text-gray-500 font-mono text-[11px] whitespace-nowrap">{row.elapsed}</td>
                <td className="py-3 px-4 text-right whitespace-nowrap">
                  <button className="px-3 py-1 bg-white border border-gray-300 text-gray-800 rounded font-semibold hover:bg-gray-50 transition-colors text-[11px] whitespace-nowrap">
                    {row.action}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
