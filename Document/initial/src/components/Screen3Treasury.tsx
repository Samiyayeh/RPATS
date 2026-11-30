import React, { useState } from 'react';
import {
  LayoutGrid,
  Calculator,
  CreditCard,
  FileCheck,
  AlertOctagon,
  BarChart2,
  Building
} from 'lucide-react';
import { Screen3TreasuryDashboard } from './Screen3TreasuryDashboard';
import { Screen3TreasuryBilling } from './Screen3TreasuryBilling';
import { Screen3TreasuryCashier } from './Screen3TreasuryCashier';
import { Screen3TreasuryClearance } from './Screen3TreasuryClearance';

export const Screen3Treasury: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<'dashboard' | 'billing' | 'cashier' | 'clearance'>('dashboard');

  return (
    <div className="flex h-full bg-[#F9FAFB] text-[#111827]">
      {/* Global Treasury Sidebar (240px width) */}
      <aside className="w-[240px] bg-white border-r border-[#E5E7EB] flex flex-col justify-between shrink-0">
        <div>
          {/* Header */}
          <div className="p-4 border-b border-[#E5E7EB] space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-[#111827] text-white rounded flex items-center justify-center font-bold text-xs">
                MTO
              </div>
              <div className="leading-tight">
                <div className="font-bold text-xs text-gray-900 tracking-tight">MUNICIPAL TREASURY</div>
                <div className="text-[10px] text-gray-500">Office of the Municipal Treasurer</div>
              </div>
            </div>

            {/* Live Sync Indicator */}
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full w-full">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                Assessor Sync: Active
              </span>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="p-3 space-y-1">
            <button
              onClick={() => setActiveMenu('dashboard')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                activeMenu === 'dashboard'
                  ? 'bg-[#F3F4F6] text-[#111827] shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <LayoutGrid className="w-4 h-4 text-gray-600" />
              <span>Treasury Dashboard</span>
            </button>

            <button
              onClick={() => setActiveMenu('billing')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                activeMenu === 'billing'
                  ? 'bg-[#F3F4F6] text-[#111827] shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Calculator className="w-4 h-4 text-gray-600" />
              <span>Tax Billing Calculator</span>
              <span className="ml-auto bg-amber-100 text-amber-900 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-amber-300">
                1
              </span>
            </button>

            <button
              onClick={() => setActiveMenu('cashier')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                activeMenu === 'cashier'
                  ? 'bg-[#F3F4F6] text-[#111827] shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <CreditCard className="w-4 h-4 shrink-0 text-gray-600" />
              <span className="truncate">Cashier Window &amp; Receipting</span>
            </button>

            <button
              onClick={() => setActiveMenu('clearance')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                activeMenu === 'clearance'
                  ? 'bg-[#F3F4F6] text-[#111827] shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <FileCheck className="w-4 h-4 text-gray-600" />
              <span>Tax Clearances Issued</span>
            </button>

            <button className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-gray-400 hover:text-gray-700 rounded-md transition-colors">
              <AlertOctagon className="w-4 h-4 text-gray-400" />
              <span>Delinquency Registry</span>
            </button>

            <button className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-gray-400 hover:text-gray-700 rounded-md transition-colors">
              <BarChart2 className="w-4 h-4 text-gray-400" />
              <span>Daily Collection Reports</span>
            </button>
          </div>
        </div>

        {/* User Profile */}
        <div className="p-3 border-t border-[#E5E7EB] bg-[#FAFBFD] flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs">
            MS
          </div>
          <div className="leading-tight text-left">
            <div className="text-xs font-bold text-gray-900">Maria L. Santos</div>
            <div className="text-[10px] text-gray-500">Revenue Collector</div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto">
        {activeMenu === 'dashboard' && (
          <Screen3TreasuryDashboard onSelectSyncRow={() => setActiveMenu('billing')} />
        )}

        {activeMenu === 'billing' && (
          <Screen3TreasuryBilling onProceedToCashier={() => setActiveMenu('cashier')} />
        )}

        {activeMenu === 'cashier' && (
          <Screen3TreasuryCashier onValidatePayment={() => setActiveMenu('clearance')} />
        )}

        {activeMenu === 'clearance' && (
          <Screen3TreasuryClearance onReturnToDashboard={() => setActiveMenu('dashboard')} />
        )}
      </div>
    </div>
  );
};
