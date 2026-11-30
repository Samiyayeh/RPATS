import React, { useState } from 'react';
import {
  Inbox,
  FileSearch,
  Stamp,
  AlertCircle,
  BarChart3,
  Building,
  X,
  Send,
  AlertTriangle
} from 'lucide-react';
import { Screen2CapitolMasterQueue } from './Screen2CapitolMasterQueue';
import { Screen2CapitolInspection } from './Screen2CapitolInspection';
import { Screen3CapitolSignoff } from './Screen3CapitolSignoff';
import { Screen4CapitolDeficiencyTracker } from './Screen4CapitolDeficiencyTracker';

interface Screen2CapitolProps {
  onApprovalGranted?: () => void;
}

export const Screen2Capitol: React.FC<Screen2CapitolProps> = () => {
  // Navigation State inside Module 3
  const [activeMenu, setActiveSubMenu] = useState<'queue' | 'inspection' | 'signoff' | 'deficiencies'>('queue');
  const [showDeficiencyModal, setShowDeficiencyModal] = useState(false);
  const [selectedDiscrepancies, setSelectedDiscrepancies] = useState<string[]>([
    'Cadastral Boundary overlap / missing surveyor signature'
  ]);
  const [discrepancyRemarks, setDiscrepancyRemarks] = useState(
    'Cadastral survey tie-line bearing deviates by 1.2m on the eastern boundary of Lot 4102-A. Please request the geodetic surveyor to submit an amended CIS sketch.'
  );

  const handleToggleDiscrepancy = (item: string) => {
    if (selectedDiscrepancies.includes(item)) {
      setSelectedDiscrepancies(selectedDiscrepancies.filter((i) => i !== item));
    } else {
      setSelectedDiscrepancies([...selectedDiscrepancies, item]);
    }
  };

  const handleDispatchDeficiency = () => {
    setShowDeficiencyModal(false);
    setActiveSubMenu('deficiencies');
  };

  return (
    <div className="flex h-full bg-[#F9FAFB] text-[#111827]">
      {/* Global Capitol Sidebar (240px width) */}
      <aside className="w-[240px] bg-white border-r border-[#E5E7EB] flex flex-col justify-between shrink-0">
        <div>
          {/* Header */}
          <div className="p-4 border-b border-[#E5E7EB] space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-[#111827] text-white rounded flex items-center justify-center font-bold text-xs">
                PROV
              </div>
              <div className="leading-tight">
                <div className="font-bold text-xs text-gray-900 tracking-tight">PROVINCIAL ASSESSOR</div>
                <div className="text-[10px] text-gray-500">Capitol Complex, Pili, CamSur</div>
              </div>
            </div>

            {/* LGU Filter Chip */}
            <div className="pt-1">
              <select className="w-full bg-[#F3F4F6] border border-gray-200 rounded px-2 py-1 text-xs font-semibold text-gray-800 focus:outline-none">
                <option>📍 LGU: Pasacao (Active)</option>
                <option>📍 LGU: Canaman</option>
                <option>📍 LGU: Magarao</option>
                <option>📍 All 35 LGUs</option>
              </select>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="p-3 space-y-1">
            <button
              onClick={() => setActiveSubMenu('queue')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                activeMenu === 'queue'
                  ? 'bg-[#F3F4F6] text-[#111827] shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Inbox className="w-4 h-4 text-gray-600" />
              <span>Master Review Queue</span>
              <span className="ml-auto bg-amber-100 text-amber-900 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-amber-300">
                7
              </span>
            </button>

            <button
              onClick={() => setActiveSubMenu('inspection')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                activeMenu === 'inspection'
                  ? 'bg-[#F3F4F6] text-[#111827] shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <FileSearch className="w-4 h-4 text-gray-600" />
              <span>Remote Inspection Workspace</span>
            </button>

            <button
              onClick={() => setActiveSubMenu('signoff')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                activeMenu === 'signoff'
                  ? 'bg-[#F3F4F6] text-[#111827] shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Stamp className="w-4 h-4 text-gray-600" />
              <span>CIS Digital Sign-Off</span>
              <span className="ml-auto bg-emerald-100 text-emerald-900 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-emerald-300">
                3
              </span>
            </button>

            <button
              onClick={() => setActiveSubMenu('deficiencies')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                activeMenu === 'deficiencies'
                  ? 'bg-[#F3F4F6] text-[#111827] shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <AlertCircle className="w-4 h-4 text-gray-600" />
              <span>Deficiency Tracker</span>
              <span className="ml-auto bg-red-100 text-red-900 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-red-300">
                2
              </span>
            </button>

            <button
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-gray-400 hover:text-gray-700 rounded-md transition-colors"
            >
              <BarChart3 className="w-4 h-4 text-gray-400" />
              <span>LGU Latency Analytics</span>
            </button>
          </div>
        </div>

        {/* User Profile */}
        <div className="p-3 border-t border-[#E5E7EB] bg-[#FAFBFD] flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs">
            RV
          </div>
          <div className="leading-tight text-left">
            <div className="text-xs font-bold text-gray-900">Engr. R. Villafuerte</div>
            <div className="text-[10px] text-gray-500">Provincial Examiner</div>
          </div>
        </div>
      </aside>

      {/* Main Content Render */}
      <div className="flex-1 overflow-y-auto relative">
        {activeMenu === 'queue' && (
          <Screen2CapitolMasterQueue
            onSelectDocket={() => setActiveSubMenu('inspection')}
          />
        )}

        {activeMenu === 'inspection' && (
          <Screen2CapitolInspection
            onForwardToSignoff={() => setActiveSubMenu('signoff')}
            onOpenFlagModal={() => setShowDeficiencyModal(true)}
          />
        )}

        {activeMenu === 'signoff' && (
          <Screen3CapitolSignoff
            onBackToInspection={() => setActiveSubMenu('inspection')}
            onIssueCis={() => setActiveSubMenu('queue')}
          />
        )}

        {activeMenu === 'deficiencies' && <Screen4CapitolDeficiencyTracker />}

        {/* Deficiency Notification Drawer Modal Overlay */}
        {showDeficiencyModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-2xl w-full max-w-[520px] p-6 space-y-4 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-start justify-between border-b border-gray-100 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <span>Flag Deficiency for Docket #CAP-PAS-2026-0849</span>
                  </h3>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    This will immediately halt the queue and notify the Pasacao Assessor.
                  </p>
                </div>
                <button
                  onClick={() => setShowDeficiencyModal(false)}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Checkbox Reason Options */}
              <div className="space-y-2 text-xs">
                <div className="font-semibold text-gray-700">Discrepancy Classification:</div>
                {[
                  'Incorrect SMV Unit Rate applied',
                  'Cadastral Boundary overlap / missing surveyor signature',
                  'Incomplete BIR eCAR or unnotarized Deed of Sale',
                  'Discrepancy in declared land area'
                ].map((reason) => (
                  <label
                    key={reason}
                    className="flex items-center gap-2.5 p-2 rounded border border-gray-200 bg-gray-50 hover:bg-gray-100 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedDiscrepancies.includes(reason)}
                      onChange={() => handleToggleDiscrepancy(reason)}
                      className="accent-black rounded"
                    />
                    <span className="text-gray-800">{reason}</span>
                  </label>
                ))}
              </div>

              {/* Remarks Textarea */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-gray-700">
                  Detailed Examiner Audit Discrepancy Note:
                </label>
                <textarea
                  rows={3}
                  value={discrepancyRemarks}
                  onChange={(e) => setDiscrepancyRemarks(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded p-2.5 text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>

              {/* Actions */}
              <div className="pt-2 flex items-center justify-between">
                <button
                  onClick={() => setShowDeficiencyModal(false)}
                  className="px-3.5 py-2 border border-gray-300 text-xs font-semibold text-gray-700 rounded hover:bg-gray-50"
                >
                  Cancel & Keep Under Review
                </button>

                <button
                  onClick={handleDispatchDeficiency}
                  className="px-4 py-2 bg-red-600 text-white text-xs font-bold rounded hover:bg-red-700 transition-colors flex items-center gap-1.5 shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Dispatch Deficiency Notice to LGU</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
