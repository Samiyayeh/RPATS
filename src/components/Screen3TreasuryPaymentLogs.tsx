import React, { useMemo, useState } from 'react';
import {
  Search,
  Download,
  ClipboardList,
  CheckCircle2,
  CalendarClock,
  Receipt,
  FileCheck,
  Calculator
} from 'lucide-react';
import { useRpatis } from '../context/RpatisContext';
import { TreasuryBillingMode, TreasuryPaymentLogStage } from '../types/rpatis';
import { StatusChip } from './common/StatusChip';
import { formatBillingModeLabel, formatCoveredYearsLabel } from '../utils/treasuryBilling';

interface Screen3TreasuryPaymentLogsProps {
  onOpenBilling?: (tdNo: string, mode?: TreasuryBillingMode) => void;
  onOpenClearance?: (tdNo: string) => void;
}

const STAGE_FILTER_OPTIONS: { value: 'ALL' | TreasuryPaymentLogStage; label: string }[] = [
  { value: 'ALL', label: 'All Process Stages' },
  { value: 'BILL_COMPUTED', label: 'Billing Calculated' },
  { value: 'CASHIER_REVIEWED', label: 'Cashier Review' },
  { value: 'PAYMENT_SETTLED', label: 'Payment Settled' },
  { value: 'ADVANCE_PAYMENT_SETTLED', label: 'Advance Payment Settled' },
  { value: 'CLEARANCE_PRINTED', label: 'Clearance Printed' },
  { value: 'CLEARANCE_EMAILED', label: 'Clearance Emailed' },
  { value: 'PAYMENT_CANCELLED', label: 'Settlement Cancelled' }
];

const PAYMENT_TYPE_FILTERS: { id: 'ALL' | TreasuryBillingMode; label: string }[] = [
  { id: 'ALL', label: 'All Modes' },
  { id: 'Advance', label: 'Advance Pay' },
  { id: 'Q1', label: 'Q1 Discount' },
  { id: 'Regular', label: 'Regular' },
  { id: 'Delinquent', label: 'Delinquent' }
];

function escapeCsvCell(value: string | number | undefined): string {
  const str = value === undefined ? '' : String(value);
  return `"${str.replace(/"/g, '""')}"`;
}

export const Screen3TreasuryPaymentLogs: React.FC<Screen3TreasuryPaymentLogsProps> = ({
  onOpenBilling,
  onOpenClearance
}) => {
  const { treasuryPaymentLogs, pushToast } = useRpatis();
  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<'ALL' | TreasuryPaymentLogStage>('ALL');
  const [modeFilter, setModeFilter] = useState<'ALL' | TreasuryBillingMode>('ALL');

  const settledLogs = useMemo(
    () =>
      treasuryPaymentLogs.filter(
        (l) => l.stage === 'PAYMENT_SETTLED' || l.stage === 'ADVANCE_PAYMENT_SETTLED'
      ),
    [treasuryPaymentLogs]
  );

  const advanceSettledLogs = useMemo(
    () => treasuryPaymentLogs.filter((l) => l.stage === 'ADVANCE_PAYMENT_SETTLED'),
    [treasuryPaymentLogs]
  );

  const advanceVolume = useMemo(
    () => advanceSettledLogs.reduce((sum, l) => sum + l.netAmount, 0),
    [advanceSettledLogs]
  );

  const totalSettledVolume = useMemo(
    () => settledLogs.reduce((sum, l) => sum + l.netAmount, 0),
    [settledLogs]
  );

  const cleanQuery = searchQuery.trim().toLowerCase();
  const normQuery = cleanQuery.replace(/[-\s]/g, '');

  const filteredLogs = useMemo(() => {
    return treasuryPaymentLogs.filter((log) => {
      if (stageFilter !== 'ALL' && log.stage !== stageFilter) return false;
      if (modeFilter !== 'ALL' && log.paymentMode !== modeFilter) return false;
      if (!cleanQuery) return true;

      return (
        log.id.toLowerCase().includes(cleanQuery) ||
        log.tdNo.toLowerCase().includes(cleanQuery) ||
        log.tdNo.toLowerCase().replace(/[-\s]/g, '').includes(normQuery) ||
        log.pin.toLowerCase().includes(cleanQuery) ||
        log.pin.toLowerCase().replace(/[-\s]/g, '').includes(normQuery) ||
        log.ownerName.toLowerCase().includes(cleanQuery) ||
        log.payorName.toLowerCase().includes(cleanQuery) ||
        log.barangay.toLowerCase().includes(cleanQuery) ||
        (log.orNo || '').toLowerCase().includes(cleanQuery) ||
        (log.clearanceNo || '').toLowerCase().includes(cleanQuery) ||
        log.processedBy.toLowerCase().includes(cleanQuery) ||
        log.notes.toLowerCase().includes(cleanQuery)
      );
    });
  }, [treasuryPaymentLogs, stageFilter, modeFilter, cleanQuery, normQuery]);

  const handleExportCsv = () => {
    const headers = [
      'Log ID',
      'Timestamp',
      'Stage',
      'TD No.',
      'PIN',
      'Owner',
      'Payor',
      'Barangay',
      'Payment Mode',
      'Covered Years',
      'Advance Payment',
      'Method',
      'Gross Amount',
      'Adjustment',
      'Net Amount',
      'Tendered',
      'Change',
      'OR No.',
      'Clearance No.',
      'Processed By',
      'Role',
      'Notes'
    ];

    const rows = filteredLogs.map((log) =>
      [
        log.id,
        log.timestamp,
        log.stageLabel,
        log.tdNo,
        log.pin,
        log.ownerName,
        log.payorName,
        log.barangay,
        formatBillingModeLabel(log.paymentMode),
        formatCoveredYearsLabel(log.coveredYears),
        log.isAdvancePayment ? 'Yes' : 'No',
        log.paymentMethod || '',
        log.grossAmount ?? '',
        log.adjustmentAmount ?? '',
        log.netAmount,
        log.tenderedAmount ?? '',
        log.changeAmount ?? '',
        log.orNo || '',
        log.clearanceNo || '',
        log.processedBy,
        log.processedByRole,
        log.notes
      ]
        .map(escapeCsvCell)
        .join(',')
    );

    const csvContent = [headers.map(escapeCsvCell).join(','), ...rows].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pasacao-treasury-payment-logs-2026.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    pushToast(
      'Payment Audit Logs Exported',
      `Downloaded ${filteredLogs.length} Treasury payment log record(s) as CSV.`,
      'info'
    );
  };

  return (
    <div className="p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-slate-600">
            Municipal Treasury (Pasacao) &gt; Payment Process Audit Logs
          </div>
          <h1 className="text-lg font-bold text-slate-900 mt-0.5">
            Payment Process Audit Logs &amp; Advance Payment Trail
          </h1>
          <p className="text-xs text-slate-600 mt-0.5">
            Immutable chronological trail of billing calculations, cashier reviews, Form 56 settlements, advance payments, and clearance issuances.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="min-h-[42px] px-4 py-2 bg-slate-900 hover:bg-black text-white text-xs font-bold rounded-lg flex items-center gap-2 shadow-2xs"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Export Logs (CSV)</span>
        </button>
      </div>

      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 uppercase">
            <span>Total Logged Events</span>
            <ClipboardList className="w-4 h-4 text-slate-500" aria-hidden="true" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 font-mono mt-1">
            {treasuryPaymentLogs.length}
          </div>
          <p className="text-xs text-slate-600 mt-1">Across billing, cashier &amp; clearance</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 uppercase">
            <span>Settled Receipts</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-800 font-mono mt-1">
            {settledLogs.length}
          </div>
          <p className="text-xs text-slate-600 mt-1">Official Form 56 collections posted</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 uppercase">
            <span>Advance Payments</span>
            <CalendarClock className="w-4 h-4 text-indigo-700" aria-hidden="true" />
          </div>
          <div className="text-2xl font-extrabold text-indigo-900 font-mono mt-1">
            {advanceSettledLogs.length}
          </div>
          <p className="text-xs text-indigo-800 font-semibold mt-1">
            ₱{advanceVolume.toLocaleString('en-PH', { minimumFractionDigits: 2 })} settled ahead
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 uppercase">
            <span>Total Settled Volume</span>
            <Receipt className="w-4 h-4 text-slate-600" aria-hidden="true" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 font-mono mt-1">
            ₱{totalSettledVolume.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
          </div>
          <p className="text-xs text-slate-600 mt-1">Verified Form 56 gross collections</p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-end">
          <div className="lg:col-span-7">
            <label htmlFor="payment-logs-search" className="block text-xs font-bold text-slate-800 mb-1">
              Search Payment Audit Trail (Log ID, TD No., PIN, Payor, OR No., Cashier, or Notes)
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="payment-logs-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search TD-26-04912, OR-2026-..., Dela Cruz, or Advance..."
                className="w-full min-h-[42px] bg-white border border-slate-400 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-900"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <label htmlFor="payment-logs-stage" className="block text-xs font-bold text-slate-800 mb-1">
              Filter by Process Stage
            </label>
            <select
              id="payment-logs-stage"
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value as 'ALL' | TreasuryPaymentLogStage)}
              className="w-full min-h-[42px] bg-white border border-slate-400 rounded-lg px-3 py-2 text-xs font-semibold text-slate-900"
            >
              {STAGE_FILTER_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by payment type">
            {PAYMENT_TYPE_FILTERS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setModeFilter(opt.id)}
                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold border transition-colors ${
                  modeFilter === opt.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <span className="text-xs font-mono text-slate-600">
            Showing {filteredLogs.length} of {treasuryPaymentLogs.length} event(s)
          </span>
        </div>
      </div>

      {/* Semantic Audit Log Table */}
      <div className="bg-white rounded-xl border border-slate-300 shadow-2xs overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-300 uppercase tracking-wider">
              <th scope="col" className="py-3 px-3 whitespace-nowrap">Log ID &amp; Time</th>
              <th scope="col" className="py-3 px-3 whitespace-nowrap">Process Stage</th>
              <th scope="col" className="py-3 px-3 whitespace-nowrap">TD No. &amp; Taxpayer</th>
              <th scope="col" className="py-3 px-3 whitespace-nowrap">Payment Type &amp; Years</th>
              <th scope="col" className="py-3 px-3 whitespace-nowrap">Method &amp; Ref</th>
              <th scope="col" className="py-3 px-3 text-right whitespace-nowrap">Amount (PHP)</th>
              <th scope="col" className="py-3 px-3">Processed By &amp; Audit Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredLogs.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 px-4 text-center text-slate-600">
                  No payment process logs match the active search or filters.
                </td>
              </tr>
            ) : (
              filteredLogs.map((log) => {
                const isSettled =
                  log.stage === 'PAYMENT_SETTLED' || log.stage === 'ADVANCE_PAYMENT_SETTLED';
                return (
                  <tr key={log.id} className="hover:bg-slate-50 align-top">
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="font-mono font-bold text-slate-900">{log.id}</div>
                      <div className="text-[11px] text-slate-600 mt-0.5">{log.timestamp}</div>
                    </td>

                    <td className="py-3 px-3 whitespace-nowrap">
                      <StatusChip status={log.stageLabel} />
                    </td>

                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="font-mono font-bold text-slate-900">{log.tdNo}</div>
                      <div className="font-bold text-slate-900">{log.payorName}</div>
                      <div className="text-[11px] text-slate-600 font-mono">
                        PIN {log.pin} • Brgy. {log.barangay}
                      </div>
                    </td>

                    <td className="py-3 px-3 whitespace-nowrap space-y-1">
                      <div className="font-semibold text-slate-900">
                        {formatBillingModeLabel(log.paymentMode)}
                      </div>
                      <div className="flex flex-wrap items-center gap-1">
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-100 border border-slate-300 text-slate-800">
                          {formatCoveredYearsLabel(log.coveredYears)}
                        </span>
                        {log.isAdvancePayment && (
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-indigo-50 border border-indigo-400 text-indigo-900">
                            Advance Pay
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3 px-3 whitespace-nowrap font-mono text-[11px]">
                      <div className="font-sans font-semibold text-slate-800">
                        {log.paymentMethod || '—'}
                      </div>
                      {log.orNo && <div className="text-slate-900 font-bold">OR: {log.orNo}</div>}
                      {log.clearanceNo && (
                        <div className="text-emerald-800 font-semibold">TC: {log.clearanceNo}</div>
                      )}
                    </td>

                    <td className="py-3 px-3 text-right whitespace-nowrap font-mono">
                      <div className="font-bold text-slate-900 text-sm">
                        ₱{log.netAmount.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                      </div>
                      {typeof log.adjustmentAmount === 'number' && log.adjustmentAmount !== 0 && (
                        <div
                          className={`text-[11px] font-semibold ${
                            log.adjustmentAmount < 0 ? 'text-emerald-800' : 'text-red-800'
                          }`}
                        >
                          {log.adjustmentAmount < 0 ? 'Disc -' : 'Pen +'}₱
                          {Math.abs(log.adjustmentAmount).toLocaleString('en-PH', {
                            minimumFractionDigits: 2
                          })}
                        </div>
                      )}
                      {typeof log.tenderedAmount === 'number' && (
                        <div className="text-[11px] text-slate-600">
                          Tendered ₱{log.tenderedAmount.toLocaleString('en-PH')}
                        </div>
                      )}
                    </td>

                    <td className="py-3 px-3 min-w-[260px]">
                      <div className="font-bold text-slate-900">{log.processedBy}</div>
                      <div className="text-[11px] text-slate-600">{log.processedByRole}</div>
                      <p className="text-slate-700 mt-1 leading-snug">{log.notes}</p>

                      {(isSettled || log.stage === 'BILL_COMPUTED') && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {isSettled && onOpenClearance && (
                            <button
                              type="button"
                              onClick={() => onOpenClearance(log.tdNo)}
                              className="px-2.5 py-1 rounded border border-emerald-600 bg-emerald-50 hover:bg-emerald-100 text-emerald-950 text-[11px] font-bold inline-flex items-center gap-1"
                            >
                              <FileCheck className="w-3 h-3" aria-hidden="true" />
                              <span>View Clearance</span>
                            </button>
                          )}
                          {onOpenBilling && (
                            <button
                              type="button"
                              onClick={() => onOpenBilling(log.tdNo, 'Advance')}
                              className="px-2.5 py-1 rounded border border-indigo-500 bg-indigo-50 hover:bg-indigo-100 text-indigo-950 text-[11px] font-bold inline-flex items-center gap-1"
                            >
                              <Calculator className="w-3 h-3" aria-hidden="true" />
                              <span>Advance Pay</span>
                            </button>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
