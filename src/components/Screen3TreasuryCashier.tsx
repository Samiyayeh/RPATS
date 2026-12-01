import React, { useEffect, useState } from 'react';
import {
  Receipt,
  ShieldCheck,
  AlertTriangle,
  X,
  Search,
  CheckCircle2,
  FileCheck,
  ClipboardList
} from 'lucide-react';
import {
  AssessmentRollRow,
  TreasuryBillingMode,
  TreasuryPaymentMethod
} from '../types/rpatis';
import { useRpatis } from '../context/RpatisContext';
import { StatusChip } from './common/StatusChip';
import { TaxpayerLookupMatches } from './common/TaxpayerLookupMatches';
import { sanitizePositiveNumber } from '../utils/inputSanitizers';
import {
  CURRENT_TAX_YEAR,
  TreasuryBillingComputation,
  computeTreasuryBilling,
  formatBillingModeLabel
} from '../utils/treasuryBilling';

const CASHIER_ROLL_STATUS_ORDER: Record<AssessmentRollRow['paymentStatus'], number> = {
  Unpaid: 1,
  Partial: 2,
  Paid: 3
};

interface CashierProps {
  row: AssessmentRollRow;
  billingComputation: TreasuryBillingComputation;
  onModeChange?: (mode: TreasuryBillingMode) => void;
  onAdvanceYearsChange?: (years: number) => void;
  onSelectRow?: (tdNo: string) => void;
  onPaymentSettled?: (orNo: string, clearanceNo: string, amountPaid: number) => void;
  onViewClearance?: () => void;
  onViewLogs?: () => void;
}

export const Screen3TreasuryCashier: React.FC<CashierProps> = ({
  row,
  billingComputation,
  onModeChange,
  onAdvanceYearsChange,
  onSelectRow,
  onPaymentSettled,
  onViewClearance,
  onViewLogs
}) => {
  const {
    currentUser,
    assessmentRoll,
    treasuryPaymentLogs,
    recordTreasuryPayment,
    logTreasuryPaymentEvent
  } = useRpatis();

  const displayRow = row;
  const isCurrentYearPaid = displayRow.paymentStatus === 'Paid';
  const effectiveMode: TreasuryBillingMode = isCurrentYearPaid
    ? 'Advance'
    : billingComputation.mode;
  const activeComputation = computeTreasuryBilling(
    displayRow,
    effectiveMode,
    billingComputation.advanceYearsCount || 1
  );
  const effectiveNetDue = activeComputation.netPayable;

  const [rollScope, setRollScope] = useState<'collectible' | 'all'>(
    effectiveMode === 'Advance' || isCurrentYearPaid ? 'all' : 'collectible'
  );
  const [payorName, setPayorName] = useState(displayRow.ownerFull);
  const [payorLookupDismissed, setPayorLookupDismissed] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<TreasuryPaymentMethod>('Cash');
  const [tenderedAmount, setTenderedAmount] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [rollSearch, setRollSearch] = useState('');
  const [lastSettledReceipt, setLastSettledReceipt] = useState<{
    orNo: string;
    clearanceNo: string;
    tdNo: string;
    amountPaid: number;
    yearRangeLabel: string;
    isAdvance: boolean;
  } | null>(null);

  useEffect(() => {
    setPayorName(displayRow.ownerFull);
    setPayorLookupDismissed(true);
    setTenderedAmount('');
    setLastSettledReceipt(null);
  }, [displayRow.tdNo, displayRow.ownerFull]);

  useEffect(() => {
    if (effectiveMode === 'Advance' || isCurrentYearPaid) {
      setRollScope('all');
    }
  }, [effectiveMode, isCurrentYearPaid]);

  const scopedRoll =
    rollScope === 'all'
      ? assessmentRoll
      : assessmentRoll.filter((item) => item.paymentStatus !== 'Paid');

  const cleanQuery = rollSearch.trim().toLowerCase();
  const normQuery = cleanQuery.replace(/[-\s]/g, '');

  const sortedRollMatches = scopedRoll
    .filter((item) => {
      if (!cleanQuery) return true;
      return (
        item.tdNo.toLowerCase().includes(cleanQuery) ||
        item.tdNo.toLowerCase().replace(/[-\s]/g, '').includes(normQuery) ||
        item.pin.toLowerCase().includes(cleanQuery) ||
        item.pin.toLowerCase().replace(/[-\s]/g, '').includes(normQuery) ||
        item.ownerFull.toLowerCase().includes(cleanQuery) ||
        item.ownerMasked.toLowerCase().includes(cleanQuery) ||
        item.barangay.toLowerCase().includes(cleanQuery)
      );
    })
    .sort((a, b) => {
      const diff =
        (CASHIER_ROLL_STATUS_ORDER[a.paymentStatus] ?? 99) -
        (CASHIER_ROLL_STATUS_ORDER[b.paymentStatus] ?? 99);
      return diff !== 0 ? diff : a.tdNo.localeCompare(b.tdNo, undefined, { numeric: true });
    });

  const hasTender = tenderedAmount.trim().length > 0;
  const tenderedNum = hasTender ? Number(tenderedAmount) : 0;
  const changeDue = tenderedNum - effectiveNetDue;
  const isInsufficient = hasTender && tenderedNum < effectiveNetDue;
  const canConfirmStep1 =
    payorName.trim().length > 0 && hasTender && tenderedNum >= effectiveNetDue;

  const tdDigits = displayRow.tdNo.replace(/\D/g, '').slice(-4).padStart(4, '0');
  const candidateOrNo = `OR-2026-${String(993841 + treasuryPaymentLogs.length + 1)}`;
  const candidateClearance = `TC-PAS-2026-${tdDigits}`;

  const handleOpenStep2Review = () => {
    if (!canConfirmStep1) return;
    logTreasuryPaymentEvent({
      stage: 'CASHIER_REVIEWED',
      stageLabel: 'Cashier Review',
      tdNo: displayRow.tdNo,
      pin: displayRow.pin,
      ownerName: displayRow.ownerFull,
      payorName: payorName.trim(),
      barangay: displayRow.barangay,
      paymentMode: activeComputation.mode,
      coveredYears: activeComputation.coveredYears,
      isAdvancePayment: activeComputation.isAdvancePayment,
      paymentMethod,
      grossAmount: activeComputation.grossTotal,
      adjustmentAmount: activeComputation.totalAdjustment,
      netAmount: effectiveNetDue,
      tenderedAmount: tenderedNum,
      changeAmount: changeDue,
      orNo: candidateOrNo,
      notes: `Step 1 review opened for ${activeComputation.yearRangeLabel} (${formatBillingModeLabel(activeComputation.mode)}) via ${paymentMethod}.`
    });
    setShowConfirmModal(true);
  };

  const handleCancelStep2 = () => {
    logTreasuryPaymentEvent({
      stage: 'PAYMENT_CANCELLED',
      stageLabel: 'Settlement Cancelled',
      tdNo: displayRow.tdNo,
      pin: displayRow.pin,
      ownerName: displayRow.ownerFull,
      payorName: payorName.trim() || displayRow.ownerFull,
      barangay: displayRow.barangay,
      paymentMode: activeComputation.mode,
      coveredYears: activeComputation.coveredYears,
      isAdvancePayment: activeComputation.isAdvancePayment,
      paymentMethod,
      netAmount: effectiveNetDue,
      orNo: candidateOrNo,
      notes: `Cashier cancelled Step 2 confirmation modal to edit tender or particulars.`
    });
    setShowConfirmModal(false);
  };

  const handleFinalConfirm = () => {
    if (!canConfirmStep1) return;
    recordTreasuryPayment(
      displayRow.tdNo,
      payorName.trim(),
      effectiveNetDue,
      candidateOrNo,
      candidateClearance,
      {
        paymentMode: activeComputation.mode,
        coveredYears: activeComputation.coveredYears,
        isAdvancePayment: activeComputation.isAdvancePayment,
        paymentMethod,
        grossAmount: activeComputation.grossTotal,
        adjustmentAmount: activeComputation.totalAdjustment,
        tenderedAmount: tenderedNum,
        changeAmount: changeDue
      }
    );
    setLastSettledReceipt({
      orNo: candidateOrNo,
      clearanceNo: candidateClearance,
      tdNo: displayRow.tdNo,
      amountPaid: effectiveNetDue,
      yearRangeLabel: activeComputation.yearRangeLabel,
      isAdvance: activeComputation.isAdvancePayment
    });
    setTenderedAmount('');
    setShowConfirmModal(false);
    onPaymentSettled?.(candidateOrNo, candidateClearance, effectiveNetDue);
  };

  return (
    <div className="p-5 sm:p-6 space-y-5">
      <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-mono text-slate-600">
            Municipal Treasury &gt; Cashier Window #3 &gt; {displayRow.tdNo}
          </div>
          <h1 className="text-lg font-bold text-slate-900 mt-0.5">
            Cashier Payment Window #3 • Form 56 &amp; Advance Collection
          </h1>
          <p className="text-xs text-slate-600 mt-0.5">
            Two-step financial settlement required before Official Receipt Form 56 and Tax Clearance issuance.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {displayRow.paidThroughYear && displayRow.paidThroughYear > CURRENT_TAX_YEAR && (
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-400 text-indigo-950">
              Paid thru CY {displayRow.paidThroughYear}
            </span>
          )}
          <StatusChip status={displayRow.paymentStatus} size="md" />
        </div>
      </div>

      {lastSettledReceipt && lastSettledReceipt.tdNo === displayRow.tdNo && (
        <div
          role="status"
          className="bg-emerald-50 border-2 border-emerald-600 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5 text-xs text-emerald-950">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="font-bold text-sm">
                {lastSettledReceipt.isAdvance
                  ? `Advance Payment Settled (${lastSettledReceipt.yearRangeLabel})`
                  : `Payment Settled (${lastSettledReceipt.yearRangeLabel})`}
              </div>
              <p className="mt-0.5">
                Posted <strong>₱{lastSettledReceipt.amountPaid.toLocaleString('en-PH', { minimumFractionDigits: 2 })}</strong> under{' '}
                <strong className="font-mono">{lastSettledReceipt.orNo}</strong> &bull; Clearance{' '}
                <strong className="font-mono">{lastSettledReceipt.clearanceNo}</strong>. Recorded in Payment Process Logs.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onViewClearance && (
              <button
                type="button"
                onClick={onViewClearance}
                className="min-h-[38px] px-3.5 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-bold inline-flex items-center gap-1.5"
              >
                <FileCheck className="w-4 h-4" aria-hidden="true" />
                <span>View Tax Clearance</span>
              </button>
            )}
            {onViewLogs && (
              <button
                type="button"
                onClick={onViewLogs}
                className="min-h-[38px] px-3.5 py-1.5 bg-white border border-emerald-700 hover:bg-emerald-100 text-emerald-950 rounded-lg text-xs font-bold inline-flex items-center gap-1.5"
              >
                <ClipboardList className="w-4 h-4" aria-hidden="true" />
                <span>View Payment Logs</span>
              </button>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left: Assessment Roll Queue */}
        <div className="xl:col-span-3 bg-white rounded-xl border border-slate-300 shadow-2xs overflow-hidden">
          <div className="p-3.5 border-b border-slate-200 bg-slate-50 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Select Account to Settle
              </h2>
              <span className="font-mono text-[11px] font-bold text-slate-600">
                {sortedRollMatches.length}/{scopedRoll.length}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5" role="group" aria-label="Filter cashier roll">
              <button
                type="button"
                onClick={() => setRollScope('collectible')}
                className={`min-h-[32px] px-2 py-1 rounded text-[11px] font-bold border ${
                  rollScope === 'collectible'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                Unpaid / Partial
              </button>
              <button
                type="button"
                onClick={() => setRollScope('all')}
                className={`min-h-[32px] px-2 py-1 rounded text-[11px] font-bold border ${
                  rollScope === 'all'
                    ? 'bg-indigo-800 text-white border-indigo-800'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                All / Advance Pay
              </button>
            </div>

            <div>
              <label htmlFor="cashier-roll-search" className="sr-only">
                Search Assessment Roll
              </label>
              <div className="relative">
                <Search
                  className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="cashier-roll-search"
                  type="text"
                  value={rollSearch}
                  onChange={(e) => setRollSearch(e.target.value)}
                  placeholder="TD No., PIN, Owner..."
                  className="w-full min-h-[38px] bg-white border border-slate-400 rounded-lg pl-8 pr-2.5 py-1.5 text-xs text-slate-900"
                />
              </div>
            </div>
          </div>

          {sortedRollMatches.length === 0 ? (
            <div className="p-5 text-center text-xs text-slate-600">
              No matching accounts found.
            </div>
          ) : (
            <div className="divide-y divide-slate-200 max-h-[540px] overflow-y-auto">
              {sortedRollMatches.map((item) => {
                const isSelected = item.tdNo === displayRow.tdNo;
                const previewComp = computeTreasuryBilling(
                  item,
                  item.paymentStatus === 'Paid' ? 'Advance' : 'Q1',
                  1
                );
                return (
                  <button
                    key={item.tdNo}
                    type="button"
                    onClick={() => onSelectRow?.(item.tdNo)}
                    className={`w-full text-left p-3 transition-colors space-y-1 border-l-4 ${
                      isSelected
                        ? 'bg-emerald-50/70 border-l-emerald-800'
                        : 'bg-white hover:bg-slate-50 border-l-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-mono font-bold text-xs text-slate-900">{item.tdNo}</span>
                      <StatusChip status={item.paymentStatus} />
                    </div>
                    <div className="text-xs font-bold text-slate-900 truncate">{item.ownerFull}</div>
                    <div className="flex items-center justify-between text-[11px] text-slate-600 font-mono">
                      <span>Brgy. {item.barangay}</span>
                      <span className="font-bold text-slate-900">
                        ₱{previewComp.netPayable.toLocaleString()}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Center: Payment Entry */}
        <div className="xl:col-span-5 bg-white rounded-xl border border-slate-300 shadow-2xs p-5 space-y-5">
          <div className="space-y-3 pb-4 border-b border-slate-200">
            <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              1. Settlement Particulars
            </h2>
            <div>
              <label htmlFor="cashier-payor" className="block text-xs font-bold text-slate-800 mb-1">
                Payor Name
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="cashier-payor"
                  type="text"
                  placeholder="Search payor name or enter representative..."
                  value={payorName}
                  onChange={(e) => {
                    setPayorName(e.target.value);
                    setPayorLookupDismissed(false);
                  }}
                  className="w-full min-h-[42px] bg-white border border-slate-400 rounded-lg pl-9 pr-3 py-2 text-xs font-bold text-slate-900"
                />
              </div>
            </div>

            <TaxpayerLookupMatches
              query={payorName}
              dismissed={payorLookupDismissed}
              onSelect={(rec) => {
                setPayorName(rec.ownerFull);
                setPayorLookupDismissed(true);
              }}
            />

            {/* Payment Mode & Advance Horizon */}
            <div className="space-y-2 pt-1">
              <span className="block text-xs font-bold text-slate-800">
                Payment Mode &amp; Coverage
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'Q1', label: 'Q1 (-10%)', disabled: isCurrentYearPaid },
                    { id: 'Regular', label: 'Regular (0%)', disabled: isCurrentYearPaid },
                    { id: 'Delinquent', label: 'Delinquent (+4%)', disabled: isCurrentYearPaid },
                    { id: 'Advance', label: 'Advance (-20%)', disabled: false }
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    disabled={m.disabled}
                    onClick={() => onModeChange?.(m.id)}
                    className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                      effectiveMode === m.id
                        ? m.id === 'Advance'
                          ? 'bg-indigo-800 text-white border-indigo-800'
                          : 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100 disabled:bg-slate-100 disabled:text-slate-400 disabled:border-slate-200'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {effectiveMode === 'Advance' && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] font-bold text-indigo-950 mr-1">Advance Years:</span>
                  {[1, 2, 3].map((yrs) => (
                    <button
                      key={yrs}
                      type="button"
                      onClick={() => onAdvanceYearsChange?.(yrs)}
                      className={`min-h-[32px] px-2.5 py-1 rounded text-[11px] font-bold border ${
                        activeComputation.advanceYearsCount === yrs
                          ? 'bg-indigo-900 text-white border-indigo-900'
                          : 'bg-indigo-50 text-indigo-950 border-indigo-300 hover:bg-indigo-100'
                      }`}
                    >
                      +{yrs} {yrs === 1 ? 'Yr' : 'Yrs'}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="p-3 bg-slate-50 border border-slate-300 rounded-lg text-xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-800">
                  {activeComputation.yearRangeLabel} ({displayRow.tdNo})
                </span>
                <span className="font-mono font-bold text-slate-900 text-sm">
                  ₱{effectiveNetDue.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-600 font-mono">
                <span>
                  Gross ₱{activeComputation.grossTotal.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                </span>
                <span>
                  Adj:{' '}
                  {activeComputation.totalAdjustment < 0
                    ? '-'
                    : activeComputation.totalAdjustment > 0
                    ? '+'
                    : ''}
                  ₱{Math.abs(activeComputation.totalAdjustment).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3 pb-4 border-b border-slate-200">
            <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              2. Payment Instrument &amp; Tender
            </h2>

            <div className="flex flex-wrap gap-2">
              {(['Cash', 'LandBank', 'Check'] as const).map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`min-h-[40px] px-3.5 py-2 text-xs font-bold rounded-lg border ${
                    paymentMethod === method
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-800 border-slate-400 hover:bg-slate-100'
                  }`}
                >
                  {method === 'Cash' && 'Cash Tender'}
                  {method === 'LandBank' && 'LandBank Link.Biz'}
                  {method === 'Check' && "Manager's Check"}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3 bg-slate-50 border border-slate-300 rounded-lg">
                <span className="text-xs font-bold text-slate-600 uppercase block">Net Payable</span>
                <strong className="text-lg font-extrabold font-mono text-slate-900 block mt-0.5">
                  ₱{effectiveNetDue.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                </strong>
              </div>

              <div>
                <label htmlFor="tender-amount" className="block text-xs font-bold text-slate-800 mb-1">
                  Amount Tendered (PHP)
                </label>
                <input
                  id="tender-amount"
                  type="text"
                  inputMode="decimal"
                  placeholder="Enter amount tendered..."
                  value={tenderedAmount}
                  onChange={(e) =>
                    setTenderedAmount(
                      sanitizePositiveNumber(e.target.value, { allowDecimal: true })
                    )
                  }
                  className="w-full min-h-[44px] bg-white border border-slate-400 rounded-lg px-3 py-2 text-lg font-mono font-bold text-slate-900"
                />
              </div>
            </div>

            <div
              className={`p-3.5 rounded-lg flex items-center justify-between font-mono ${
                isInsufficient
                  ? 'bg-red-50 border-2 border-red-600 text-red-950'
                  : 'bg-slate-900 text-white'
              }`}
            >
              <span className="text-xs font-sans font-bold uppercase">
                {!hasTender ? 'Change Due:' : isInsufficient ? 'Insufficient Tender:' : 'Change Due:'}
              </span>
              <strong className="text-xl font-extrabold">
                {hasTender ? `₱${changeDue.toLocaleString('en-PH', { minimumFractionDigits: 2 })}` : '—'}
              </strong>
            </div>
          </div>

          {/* Step 1 Button */}
          <button
            type="button"
            disabled={!canConfirmStep1}
            onClick={handleOpenStep2Review}
            className="w-full min-h-[48px] bg-emerald-800 hover:bg-emerald-900 disabled:bg-slate-300 disabled:text-slate-600 text-white text-sm font-bold rounded-lg px-5 py-3 flex items-center justify-center gap-2 shadow-sm"
          >
            <Receipt className="w-4 h-4" aria-hidden="true" />
            <span>Step 1: Review Payment &amp; Confirm Settlement</span>
          </button>
        </div>

        {/* Right: Unsettled Draft Receipt Preview */}
        <div className="xl:col-span-4 bg-white rounded-xl border border-slate-300 shadow-2xs p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-2">
            <h2 className="min-w-0 text-xs font-bold text-slate-900 uppercase tracking-wider leading-snug">
              Form 56 Draft Preview
            </h2>
            <span className="shrink-0 whitespace-nowrap bg-amber-100 text-amber-950 border border-amber-500 text-[11px] font-bold px-2.5 py-0.5 rounded-md leading-tight">
              UNSETTLED DRAFT
            </span>
          </div>

          <div className="relative border-2 border-dashed border-amber-500 bg-slate-50 rounded-xl p-5 text-xs font-mono space-y-3 overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
            >
              <span className="text-xl font-black text-amber-700/20 -rotate-12 tracking-widest border-4 border-amber-700/20 px-3 py-1 rounded text-center">
                DRAFT PREVIEW • NOT SETTLED
              </span>
            </div>

            <div className="text-center border-b border-slate-300 pb-2 font-sans relative z-10">
              <div className="font-bold text-slate-900">MUNICIPALITY OF PASACAO</div>
              <div className="text-slate-700 font-semibold">
                ACCOUNTABLE FORM NO. 56 (DRAFT PREVIEW)
              </div>
              {activeComputation.isAdvancePayment && (
                <span className="inline-block mt-1 px-2 py-0.5 rounded bg-indigo-100 border border-indigo-400 text-indigo-950 text-[10px] font-bold">
                  ADVANCE PAYMENT (SEC. 251)
                </span>
              )}
            </div>

            <div className="space-y-1.5 relative z-10 text-slate-900">
              <div>Candidate OR Serial: <strong>{candidateOrNo}</strong></div>
              <div>Date: March 18, 2026</div>
              <div>Payor: <strong className="font-sans">{payorName || 'Pending Entry'}</strong></div>
              <div>TD No.: <strong>{displayRow.tdNo}</strong> (PIN {displayRow.pin})</div>
              <div>Covered Years: <strong>{activeComputation.yearRangeLabel}</strong></div>
              <div>Mode: <span className="font-sans font-semibold">{formatBillingModeLabel(activeComputation.mode)}</span></div>
              <div>
                Net Amount: <strong>₱{effectiveNetDue.toLocaleString('en-PH', { minimumFractionDigits: 2 })}</strong>
              </div>
              <div>Method: {paymentMethod}</div>
            </div>

            <div className="pt-3 border-t border-slate-300 text-right font-sans relative z-10">
              <div className="font-bold text-slate-900">{currentUser?.name}</div>
              <div className="text-slate-600">{currentUser?.title}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Step 2: Explicit Financial Confirmation Modal */}
      {showConfirmModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cashier-confirm-title"
          className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl border-2 border-slate-900 max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2 text-slate-900">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" aria-hidden="true" />
                <h2 id="cashier-confirm-title" className="text-base font-bold">
                  Step 2: Confirm Final Financial Settlement
                </h2>
              </div>
              <button
                type="button"
                onClick={handleCancelStep2}
                aria-label="Cancel confirmation"
                className="p-1 rounded hover:bg-slate-100 text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed">
              This action permanently records payment in the Municipal Treasury Ledger and Payment Process Logs, issues{' '}
              <strong className="font-mono">{candidateOrNo}</strong>, and generates Tax Clearance{' '}
              <strong className="font-mono">{candidateClearance}</strong>.
            </p>

            <div className="bg-slate-50 border border-slate-300 rounded-xl p-3.5 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-600">Payor:</span>
                <strong className="text-slate-900">{payorName}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Covered Tax Year(s):</span>
                <strong className="font-mono text-slate-900">
                  {activeComputation.yearRangeLabel}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Payment Mode:</span>
                <strong className="text-slate-900">
                  {formatBillingModeLabel(activeComputation.mode)}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Net Tax Settled:</span>
                <strong className="font-mono text-slate-900">
                  ₱{effectiveNetDue.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Tendered / Change:</span>
                <strong className="font-mono text-emerald-800">
                  ₱{tenderedNum.toFixed(2)} / ₱{changeDue.toFixed(2)}
                </strong>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={handleCancelStep2}
                className="min-h-[42px] px-4 py-2 border border-slate-400 rounded-lg text-xs font-bold text-slate-800 hover:bg-slate-100"
              >
                Back to Edit
              </button>
              <button
                type="button"
                onClick={handleFinalConfirm}
                className="min-h-[42px] px-5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-bold flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Confirm &amp; Issue Form 56</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
