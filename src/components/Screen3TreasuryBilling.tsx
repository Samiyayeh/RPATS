import React, { useEffect, useState } from 'react';
import { ArrowRight, Info, Search, CalendarClock } from 'lucide-react';
import { AssessmentRollRow, TreasuryBillingMode } from '../types/rpatis';
import { useRpatis } from '../context/RpatisContext';
import { StatusChip } from './common/StatusChip';
import {
  CURRENT_TAX_YEAR,
  TreasuryBillingComputation,
  computeTreasuryBilling
} from '../utils/treasuryBilling';

const BILLING_ROLL_STATUS_ORDER: Record<AssessmentRollRow['paymentStatus'], number> = {
  Unpaid: 1,
  Partial: 2,
  Paid: 3
};

interface BillingCalculatorProps {
  row: AssessmentRollRow;
  mode: TreasuryBillingMode;
  advanceYearsCount: number;
  onModeChange?: (mode: TreasuryBillingMode) => void;
  onAdvanceYearsChange?: (years: number) => void;
  onSelectRow?: (tdNo: string) => void;
  onProceedToCashier?: (computation: TreasuryBillingComputation) => void;
}

export const Screen3TreasuryBilling: React.FC<BillingCalculatorProps> = ({
  row,
  mode,
  advanceYearsCount,
  onModeChange,
  onAdvanceYearsChange,
  onSelectRow,
  onProceedToCashier
}) => {
  const { assessmentRoll, logTreasuryPaymentEvent } = useRpatis();
  const [rollSearch, setRollSearch] = useState('');
  const [rollScope, setRollScope] = useState<'collectible' | 'all'>(
    mode === 'Advance' || row.paymentStatus === 'Paid' ? 'all' : 'collectible'
  );

  useEffect(() => {
    if (mode === 'Advance' || row.paymentStatus === 'Paid') {
      setRollScope('all');
    }
  }, [mode, row.paymentStatus]);

  const displayRow = row;
  const isCurrentYearPaid = displayRow.paymentStatus === 'Paid';
  const effectiveMode: TreasuryBillingMode = isCurrentYearPaid ? 'Advance' : mode;
  const computation = computeTreasuryBilling(displayRow, effectiveMode, advanceYearsCount);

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
        (BILLING_ROLL_STATUS_ORDER[a.paymentStatus] ?? 99) -
        (BILLING_ROLL_STATUS_ORDER[b.paymentStatus] ?? 99);
      return diff !== 0 ? diff : a.tdNo.localeCompare(b.tdNo, undefined, { numeric: true });
    });

  const basePaidThrough =
    displayRow.paidThroughYear ??
    (displayRow.paymentStatus === 'Paid' ? CURRENT_TAX_YEAR : CURRENT_TAX_YEAR - 1);
  const firstFutureYear = Math.max(CURRENT_TAX_YEAR + 1, basePaidThrough + 1);

  const handleProceedToCashier = () => {
    logTreasuryPaymentEvent({
      stage: 'BILL_COMPUTED',
      stageLabel: 'Billing Calculated',
      tdNo: displayRow.tdNo,
      pin: displayRow.pin,
      ownerName: displayRow.ownerFull,
      payorName: displayRow.ownerFull,
      barangay: displayRow.barangay,
      paymentMode: computation.mode,
      coveredYears: computation.coveredYears,
      isAdvancePayment: computation.isAdvancePayment,
      grossAmount: computation.grossTotal,
      adjustmentAmount: computation.totalAdjustment,
      netAmount: computation.netPayable,
      notes: computation.isAdvancePayment
        ? `Computed ${computation.advanceYearsCount}-yr advance billing (${computation.yearRangeLabel}) with 20% Sec. 251 discount.`
        : `Computed ${computation.mode} billing (${computation.yearRangeLabel}) before cashier endorsement.`
    });

    onProceedToCashier?.(computation);
  };

  return (
    <div className="p-5 sm:p-6 space-y-5">
      <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-slate-600">
            Municipal Treasury &gt; Tax Billing Calculator &gt; {displayRow.tdNo}
          </div>
          <h1 className="text-lg font-bold text-slate-900 mt-0.5">
            Real Property Tax Billing &amp; Advance Payment Calculator (CY 2026+)
          </h1>
        </div>

        <button
          type="button"
          onClick={handleProceedToCashier}
          className="min-h-[44px] px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-lg flex items-center gap-2 shadow-xs"
        >
          <span>Proceed to Cashier Window #3</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Two-Column Split: Searchable Roll Picker (Left) + Active Parcel Billing (Right) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left: Searchable & Sorted Assessment Roll List */}
        <div className="xl:col-span-4 bg-white rounded-xl border border-slate-300 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Select Property Account
              </h2>
              <span className="font-mono text-xs font-bold text-slate-600">
                {sortedRollMatches.length} of {scopedRoll.length}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5" role="group" aria-label="Filter parcel queue">
              <button
                type="button"
                onClick={() => setRollScope('collectible')}
                className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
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
                className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                  rollScope === 'all'
                    ? 'bg-indigo-800 text-white border-indigo-800'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                All / Advance Pay
              </button>
            </div>

            <div>
              <label htmlFor="billing-roll-search" className="sr-only">
                Search Assessment Roll by TD No., PIN, Owner, or Barangay
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="billing-roll-search"
                  type="text"
                  value={rollSearch}
                  onChange={(e) => setRollSearch(e.target.value)}
                  placeholder="Search TD No., PIN, Owner, Brgy..."
                  className="w-full min-h-[40px] bg-white border border-slate-400 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-900"
                />
              </div>
            </div>
          </div>

          {sortedRollMatches.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-600">
              No assessment roll records match your search.
            </div>
          ) : (
            <div className="divide-y divide-slate-200 max-h-[560px] overflow-y-auto">
              {sortedRollMatches.map((item) => {
                const isSelected = item.tdNo === displayRow.tdNo;
                return (
                  <button
                    key={item.tdNo}
                    type="button"
                    onClick={() => onSelectRow?.(item.tdNo)}
                    className={`w-full text-left p-3.5 transition-colors space-y-1 border-l-4 ${
                      isSelected
                        ? 'bg-emerald-50/70 border-l-emerald-800'
                        : 'bg-white hover:bg-slate-50 border-l-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-xs text-slate-900">{item.tdNo}</span>
                      <div className="flex items-center gap-1">
                        {item.paidThroughYear && item.paidThroughYear > 2026 && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-50 border border-indigo-300 text-indigo-900">
                            Thru {item.paidThroughYear}
                          </span>
                        )}
                        <StatusChip status={item.paymentStatus} />
                      </div>
                    </div>
                    <div className="text-xs font-bold text-slate-900">{item.ownerFull}</div>
                    <div className="flex items-center justify-between text-[11px] text-slate-600 font-mono">
                      <span>
                        Brgy. {item.barangay} • {item.pin}
                      </span>
                      <span className="font-bold text-slate-900">
                        ₱{item.totalTaxDue.toLocaleString()}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Active Property Billing Calculation */}
        <div className="xl:col-span-8 space-y-5">
          {/* Property Profile */}
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xs p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-slate-600 block font-bold uppercase">Taxpayer Name</span>
              <strong className="text-slate-900 text-sm block mt-0.5">{displayRow.ownerFull}</strong>
              <span className="text-slate-600">Masked Roll: {displayRow.ownerMasked}</span>
            </div>
            <div>
              <span className="text-slate-600 block font-bold uppercase">TD No. &amp; PIN</span>
              <span className="font-mono font-bold text-slate-900 block mt-0.5">{displayRow.tdNo}</span>
              <span className="font-mono text-slate-700">PIN {displayRow.pin}</span>
            </div>
            <div>
              <span className="text-slate-600 block font-bold uppercase">Barangay &amp; Class</span>
              <strong className="text-slate-900 block mt-0.5">
                Brgy. {displayRow.barangay}, Pasacao
              </strong>
              <span className="text-slate-700">
                {displayRow.classification} ({displayRow.areaSqm.toLocaleString()} sqm)
              </span>
            </div>
            <div>
              <span className="text-slate-600 block font-bold uppercase">Assessed Value Basis</span>
              <span className="font-mono font-bold text-slate-900 text-sm block mt-0.5">
                ₱{displayRow.assessedValue.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
              </span>
              <span className="text-slate-600">
                Statutory Level: {Math.round(displayRow.assessmentLevel * 100)}%
              </span>
            </div>
          </div>

          {/* Explicit Billing Period Control + Advance Pay */}
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xs p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="block text-xs font-bold text-slate-800 uppercase">
                Payment Date &amp; Eligibility Mode (Current System Date: March 18, 2026)
              </span>
              {displayRow.paidThroughYear && displayRow.paidThroughYear >= CURRENT_TAX_YEAR && (
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-400 text-indigo-950">
                  Current Paid Coverage: Thru CY {displayRow.paidThroughYear}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                {
                  id: 'Q1' as const,
                  label: 'Q1 Prompt Payment (On/Before Mar 31 — 10% Discount)',
                  disabled: isCurrentYearPaid
                },
                {
                  id: 'Regular' as const,
                  label: 'Standard Regular Period (0% Adjustment)',
                  disabled: isCurrentYearPaid
                },
                {
                  id: 'Delinquent' as const,
                  label: 'Delinquent / Late (+2%/mo Statutory Interest)',
                  disabled: isCurrentYearPaid
                },
                {
                  id: 'Advance' as const,
                  label: 'Advance Payment (Sec. 251 — 20% Discount)',
                  disabled: false
                }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={opt.disabled}
                  onClick={() => onModeChange?.(opt.id)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-bold border transition-colors ${
                    effectiveMode === opt.id
                      ? opt.id === 'Advance'
                        ? 'bg-indigo-800 text-white border-indigo-800'
                        : 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-800 border-slate-400 hover:bg-slate-100 disabled:bg-slate-100 disabled:text-slate-400 disabled:border-slate-200 disabled:cursor-not-allowed'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {isCurrentYearPaid && (
              <p className="text-xs text-indigo-900 font-semibold">
                CY {CURRENT_TAX_YEAR} is already settled for {displayRow.tdNo}. Only{' '}
                <strong>Advance Payment</strong> for upcoming tax years is applicable.
              </p>
            )}

            {effectiveMode === 'Advance' && (
              <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-300 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-950">
                  <CalendarClock className="w-4 h-4 text-indigo-700" aria-hidden="true" />
                  <span>Select Advance Payment Horizon (RA 7160, Sec. 251 — 20% Discount)</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[1, 2, 3].map((yrs) => {
                    const endYr = firstFutureYear + yrs - 1;
                    const label =
                      yrs === 1
                        ? `1 Year Advance (CY ${firstFutureYear})`
                        : `${yrs} Years Advance (CY ${firstFutureYear}–${endYr})`;
                    return (
                      <button
                        key={yrs}
                        type="button"
                        onClick={() => onAdvanceYearsChange?.(yrs)}
                        className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold border ${
                          advanceYearsCount === yrs
                            ? 'bg-indigo-900 text-white border-indigo-900'
                            : 'bg-white text-indigo-950 border-indigo-300 hover:bg-indigo-100'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                {computation.includesCurrentYear && (
                  <p className="text-xs text-indigo-950">
                    Note: Because <strong>CY {CURRENT_TAX_YEAR}</strong> is currently{' '}
                    <strong>{displayRow.paymentStatus}</strong>, it is automatically included at the
                    10% Q1 Prompt Discount alongside your selected advance year(s).
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Itemized Tax Computation Table */}
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xs overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-300 uppercase tracking-wider">
                  <th scope="col" className="py-3 px-4">
                    {computation.isAdvancePayment ? 'Tax Year & Basis' : 'Tax Component'}
                  </th>
                  <th scope="col" className="py-3 px-4">Statutory Rate</th>
                  <th scope="col" className="py-3 px-4 text-right">Assessed Value</th>
                  <th scope="col" className="py-3 px-4 text-right">Gross Annual Due</th>
                  <th scope="col" className="py-3 px-4 text-right">Discount / Penalty</th>
                  <th scope="col" className="py-3 px-4 text-right">Net Payable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {!computation.isAdvancePayment ? (
                  <>
                    <tr>
                      <td className="py-3.5 px-4 font-bold text-slate-900">
                        Basic Real Property Tax
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">1.00% (RA 7160)</td>
                      <td className="py-3.5 px-4 text-right font-mono text-slate-800">
                        ₱{displayRow.assessedValue.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-slate-900">
                        ₱{computation.basicGross.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                      </td>
                      <td
                        className={`py-3.5 px-4 text-right font-mono font-bold ${
                          computation.basicAdjustment < 0
                            ? 'text-emerald-800'
                            : computation.basicAdjustment > 0
                            ? 'text-red-800'
                            : 'text-slate-700'
                        }`}
                      >
                        {computation.basicAdjustment < 0
                          ? '-'
                          : computation.basicAdjustment > 0
                          ? '+'
                          : ''}
                        ₱{Math.abs(computation.basicAdjustment).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-900">
                        ₱
                        {(computation.basicGross + computation.basicAdjustment).toLocaleString(
                          'en-PH',
                          { minimumFractionDigits: 2 }
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-4 font-bold text-slate-900">
                        Special Education Fund (SEF)
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">1.00% (Sec. 235)</td>
                      <td className="py-3.5 px-4 text-right font-mono text-slate-800">
                        ₱{displayRow.assessedValue.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-slate-900">
                        ₱{computation.sefGross.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                      </td>
                      <td
                        className={`py-3.5 px-4 text-right font-mono font-bold ${
                          computation.sefAdjustment < 0
                            ? 'text-emerald-800'
                            : computation.sefAdjustment > 0
                            ? 'text-red-800'
                            : 'text-slate-700'
                        }`}
                      >
                        {computation.sefAdjustment < 0
                          ? '-'
                          : computation.sefAdjustment > 0
                          ? '+'
                          : ''}
                        ₱{Math.abs(computation.sefAdjustment).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-900">
                        ₱
                        {(computation.sefGross + computation.sefAdjustment).toLocaleString(
                          'en-PH',
                          { minimumFractionDigits: 2 }
                        )}
                      </td>
                    </tr>
                  </>
                ) : (
                  computation.yearlyBreakdowns.map((yr) => (
                    <tr key={yr.year}>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900">CY {yr.year}</div>
                        <div className="text-[11px] text-slate-600">{yr.label}</div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">
                        1% Basic + 1% SEF ({yr.isAdvanceYear ? '-20% Adv' : '-10% Q1'})
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-slate-800">
                        ₱{displayRow.assessedValue.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-slate-900">
                        ₱{yr.grossTotal.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-emerald-800">
                        -₱{Math.abs(yr.totalAdjustment).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-900">
                        ₱{yr.netPayable.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                      </td>
                    </tr>
                  ))
                )}

                <tr className="bg-slate-900 text-white font-bold">
                  <td colSpan={3} className="py-3.5 px-4 text-right uppercase">
                    TOTAL REAL PROPERTY TAX DUE ({computation.yearRangeLabel}):
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono">
                    ₱{computation.grossTotal.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono">
                    {computation.totalAdjustment < 0
                      ? '-'
                      : computation.totalAdjustment > 0
                      ? '+'
                      : ''}
                    ₱{Math.abs(computation.totalAdjustment).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-base text-emerald-300">
                    ₱{computation.netPayable.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-blue-50 border border-blue-300 rounded-xl flex items-start gap-3 text-xs text-blue-950">
            <Info className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong>Statutory Basis:</strong> Basic RPT (1%) + SEF (1%) = 2% of Assessed Value under Republic Act 7160. Q1 10% Prompt Payment Discount applies to full annual settlements made on or before March 31, 2026; <strong>Section 251</strong> grants up to a <strong>20% Advance Payment Discount</strong> for full annual taxes paid in advance for succeeding calendar years.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
