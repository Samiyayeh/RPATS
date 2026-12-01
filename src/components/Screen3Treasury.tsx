import React, { useState } from 'react';
import { LayoutGrid, Calculator, CreditCard, FileCheck, ClipboardList } from 'lucide-react';
import { useRpatis } from '../context/RpatisContext';
import { TreasuryBillingMode } from '../types/rpatis';
import { computeTreasuryBilling } from '../utils/treasuryBilling';
import { Screen3TreasuryDashboard } from './Screen3TreasuryDashboard';
import { Screen3TreasuryBilling } from './Screen3TreasuryBilling';
import { Screen3TreasuryCashier } from './Screen3TreasuryCashier';
import { Screen3TreasuryClearance } from './Screen3TreasuryClearance';
import { Screen3TreasuryPaymentLogs } from './Screen3TreasuryPaymentLogs';
import { CollapsibleSidebarLayout } from './layout/CollapsibleSidebarLayout';

type TreasuryMenu = 'dashboard' | 'billing' | 'cashier' | 'clearance' | 'logs';

const TREASURY_VIEW_LABELS: Record<TreasuryMenu, string> = {
  dashboard: 'Dashboard & Roll Ledger',
  billing: 'Tax Billing Calculator',
  cashier: 'Cashier Window #3',
  clearance: 'Tax Clearance & Form 56',
  logs: 'Payment Process Logs'
};

export const Screen3Treasury: React.FC = () => {
  const { assessmentRoll, treasuryPaymentLogs } = useRpatis();
  const [activeMenu, setActiveMenu] = useState<TreasuryMenu>('dashboard');
  const [selectedTdNo, setSelectedTdNo] = useState<string>('TD-26-04912');
  const [billingMode, setBillingMode] = useState<TreasuryBillingMode>('Q1');
  const [advanceYearsCount, setAdvanceYearsCount] = useState<number>(1);
  const [issuedOrNo, setIssuedOrNo] = useState<string>('OR-2026-993841');
  const [issuedClearanceNo, setIssuedClearanceNo] = useState<string>('TC-PAS-2026-0419');
  const [lastSettledAmount, setLastSettledAmount] = useState<number>(1944);

  const activeRow = assessmentRoll.find((r) => r.tdNo === selectedTdNo) || assessmentRoll[0];
  const billingComputation = computeTreasuryBilling(activeRow, billingMode, advanceYearsCount);

  const selectAccountForBilling = (tdNo: string, preferredMode?: TreasuryBillingMode) => {
    setSelectedTdNo(tdNo);
    const found = assessmentRoll.find((r) => r.tdNo === tdNo);
    if (preferredMode) {
      setBillingMode(preferredMode);
    } else if (found?.paymentStatus === 'Paid') {
      setBillingMode('Advance');
    } else if (billingMode === 'Advance') {
      setBillingMode('Advance');
    } else {
      setBillingMode('Q1');
    }
  };

  return (
    <CollapsibleSidebarLayout
      ariaLabel="Municipal Treasury Navigation"
      sidebarSubtitle="Pasacao • Land Tax Billing & Cashiering"
      activeSectionLabel={TREASURY_VIEW_LABELS[activeMenu]}
      sidebarContent={
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-500 text-emerald-950 text-xs font-bold px-2.5 py-1 rounded-full w-full">
            <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" aria-hidden="true" />
            <span>Assessor Bridge: Active</span>
          </div>

          <nav className="space-y-1.5">
            {[
              { id: 'dashboard', label: 'Dashboard & Roll Ledger', icon: LayoutGrid },
              { id: 'billing', label: 'Tax Billing Calculator', icon: Calculator },
              { id: 'cashier', label: 'Cashier Window #3', icon: CreditCard },
              { id: 'clearance', label: 'Tax Clearance & Form 56', icon: FileCheck },
              {
                id: 'logs',
                label: 'Payment Process Logs',
                icon: ClipboardList,
                badge: treasuryPaymentLogs.length
              }
            ].map((item) => {
              const Icon = item.icon;
              const active = activeMenu === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveMenu(item.id as TreasuryMenu)}
                  className={`w-full min-h-[44px] flex items-center justify-between gap-2 px-3 py-2.5 text-xs font-bold rounded-lg transition-colors ${
                    active
                      ? 'bg-emerald-800 text-white shadow-2xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {typeof item.badge === 'number' && (
                    <span
                      className={`font-mono text-[11px] px-2 py-0.5 rounded-full shrink-0 ${
                        active ? 'bg-emerald-950 text-emerald-100' : 'bg-slate-200 text-slate-800'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      }
    >
      {activeMenu === 'dashboard' && (
        <Screen3TreasuryDashboard
          onSelectRow={(tdNo) => {
            const found = assessmentRoll.find((r) => r.tdNo === tdNo);
            selectAccountForBilling(tdNo, found?.paymentStatus === 'Paid' ? 'Advance' : 'Q1');
            setAdvanceYearsCount(1);
            setActiveMenu('billing');
          }}
        />
      )}

      {activeMenu === 'billing' && (
        <Screen3TreasuryBilling
          row={activeRow}
          mode={billingMode}
          advanceYearsCount={advanceYearsCount}
          onModeChange={(nextMode) => setBillingMode(nextMode)}
          onAdvanceYearsChange={(years) => setAdvanceYearsCount(years)}
          onSelectRow={(tdNo) => selectAccountForBilling(tdNo)}
          onProceedToCashier={(computation) => {
            setBillingMode(computation.mode);
            if (computation.isAdvancePayment) {
              setAdvanceYearsCount(computation.advanceYearsCount);
            }
            setActiveMenu('cashier');
          }}
        />
      )}

      {activeMenu === 'cashier' && (
        <Screen3TreasuryCashier
          row={activeRow}
          billingComputation={billingComputation}
          onModeChange={(nextMode) => setBillingMode(nextMode)}
          onAdvanceYearsChange={(years) => setAdvanceYearsCount(years)}
          onSelectRow={(tdNo) => {
            const found = assessmentRoll.find((r) => r.tdNo === tdNo);
            selectAccountForBilling(
              tdNo,
              found?.paymentStatus === 'Paid' ? 'Advance' : billingMode
            );
          }}
          onPaymentSettled={(orNo, clearanceNo, settledAmount) => {
            setIssuedOrNo(orNo);
            setIssuedClearanceNo(clearanceNo);
            setLastSettledAmount(settledAmount);
          }}
          onViewClearance={() => setActiveMenu('clearance')}
          onViewLogs={() => setActiveMenu('logs')}
        />
      )}

      {activeMenu === 'clearance' && (
        <Screen3TreasuryClearance
          row={activeRow}
          orNo={issuedOrNo}
          clearanceNo={issuedClearanceNo}
          amountPaid={lastSettledAmount}
          onReturnToDashboard={() => setActiveMenu('dashboard')}
        />
      )}

      {activeMenu === 'logs' && (
        <Screen3TreasuryPaymentLogs
          onOpenBilling={(tdNo, mode) => {
            selectAccountForBilling(tdNo, mode);
            setActiveMenu('billing');
          }}
          onOpenClearance={(tdNo) => {
            setSelectedTdNo(tdNo);
            setActiveMenu('clearance');
          }}
        />
      )}
    </CollapsibleSidebarLayout>
  );
};
