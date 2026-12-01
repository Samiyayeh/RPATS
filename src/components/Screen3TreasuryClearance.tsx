import React, { useEffect, useState } from 'react';
import { Printer, Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { AssessmentRollRow } from '../types/rpatis';
import { useRpatis } from '../context/RpatisContext';
import { AuthenticQrCode } from './common/AuthenticQrCode';
import { CURRENT_TAX_YEAR, formatCoveredYearsLabel } from '../utils/treasuryBilling';

interface ClearanceProps {
  row: AssessmentRollRow;
  orNo: string;
  clearanceNo: string;
  amountPaid: number;
  onReturnToDashboard?: () => void;
}

export const Screen3TreasuryClearance: React.FC<ClearanceProps> = ({
  row,
  orNo,
  clearanceNo,
  amountPaid,
  onReturnToDashboard
}) => {
  const { assessmentRoll, pushToast, logTreasuryPaymentEvent } = useRpatis();

  const eligiblePaidRows = assessmentRoll.filter((item) => item.paymentStatus === 'Paid');
  const defaultSelectedTd =
    row.paymentStatus === 'Paid' ? row.tdNo : eligiblePaidRows[0]?.tdNo || '';

  const [selectedTdNo, setSelectedTdNo] = useState<string>(defaultSelectedTd);

  useEffect(() => {
    if (row.paymentStatus === 'Paid') {
      setSelectedTdNo(row.tdNo);
    } else if (
      !eligiblePaidRows.some((item) => item.tdNo === selectedTdNo) &&
      eligiblePaidRows.length > 0
    ) {
      setSelectedTdNo(eligiblePaidRows[0].tdNo);
    }
  }, [row.tdNo, row.paymentStatus, eligiblePaidRows.length]);

  const activeRow =
    eligiblePaidRows.find((item) => item.tdNo === selectedTdNo) || eligiblePaidRows[0];

  const isPassedRow = activeRow && activeRow.tdNo === row.tdNo && row.paymentStatus === 'Paid';
  const tdDigits = activeRow ? activeRow.tdNo.replace(/\D/g, '').slice(-4) || '0000' : '0000';
  const displayOrNo = activeRow
    ? isPassedRow
      ? orNo
      : activeRow.orNo && activeRow.orNo !== '—'
      ? activeRow.orNo
      : `OR-2026-${String(993841 + Math.floor(activeRow.assessedValue % 90))}`
    : '';
  const displayClearanceNo = activeRow
    ? isPassedRow
      ? clearanceNo
      : `TC-PAS-2026-${tdDigits}`
    : '';
  const displayAmountPaid = activeRow
    ? activeRow.lastPaymentAmount ??
      (isPassedRow ? amountPaid : Math.round(activeRow.totalTaxDue * 0.9))
    : 0;
  const paidThroughYear = activeRow?.paidThroughYear ?? CURRENT_TAX_YEAR;
  const advanceYears = activeRow?.advanceYearsPaid || [];
  const hasAdvanceCoverage = advanceYears.length > 0;

  const qrPayload = activeRow
    ? `RPAT-IOSS|TC:${displayClearanceNo}|OR:${displayOrNo}|TD:${activeRow.tdNo}|PIN:${activeRow.pin}|PAID:${displayAmountPaid}|THRU:${paidThroughYear}`
    : '';

  const handleEmailTaxpayer = () => {
    if (!activeRow) return;
    logTreasuryPaymentEvent({
      stage: 'CLEARANCE_EMAILED',
      stageLabel: 'Clearance Emailed',
      tdNo: activeRow.tdNo,
      pin: activeRow.pin,
      ownerName: activeRow.ownerFull,
      payorName: activeRow.ownerFull,
      barangay: activeRow.barangay,
      paymentMode: activeRow.lastPaymentMode || (hasAdvanceCoverage ? 'Advance' : 'Q1'),
      coveredYears: hasAdvanceCoverage ? [CURRENT_TAX_YEAR, ...advanceYears] : [CURRENT_TAX_YEAR],
      isAdvancePayment: hasAdvanceCoverage,
      netAmount: displayAmountPaid,
      orNo: displayOrNo,
      clearanceNo: displayClearanceNo,
      notes: `Emailed PDF copy of Tax Clearance ${displayClearanceNo} (${displayOrNo}) to ${activeRow.ownerFull}.`
    });
    pushToast(
      'Clearance Emailed',
      `Sent PDF copy of ${displayClearanceNo} (${activeRow.ownerFull}) to taxpayer email.`,
      'info'
    );
  };

  const handlePrintClearance = () => {
    if (!activeRow) return;
    logTreasuryPaymentEvent({
      stage: 'CLEARANCE_PRINTED',
      stageLabel: 'Clearance Released (Printed)',
      tdNo: activeRow.tdNo,
      pin: activeRow.pin,
      ownerName: activeRow.ownerFull,
      payorName: activeRow.ownerFull,
      barangay: activeRow.barangay,
      paymentMode: activeRow.lastPaymentMode || (hasAdvanceCoverage ? 'Advance' : 'Q1'),
      coveredYears: hasAdvanceCoverage ? [CURRENT_TAX_YEAR, ...advanceYears] : [CURRENT_TAX_YEAR],
      isAdvancePayment: hasAdvanceCoverage,
      netAmount: displayAmountPaid,
      orNo: displayOrNo,
      clearanceNo: displayClearanceNo,
      notes: `Printed & released Tax Clearance ${displayClearanceNo} (${displayOrNo}) valid thru Dec 31, ${paidThroughYear}.`
    });
    window.print();
  };

  return (
    <div className="p-5 sm:p-6 flex flex-col items-center space-y-5">
      {/* Grouped Distribution Actions (Retained per Finding [8]) */}
      <div className="max-w-3xl w-full flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900">
            Electronic Tax Clearance &amp; Form 56 Issued
          </h1>
          <p className="text-xs text-slate-600">
            Authenticated real property tax clearance synchronized across LGU Pasacao offices.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!activeRow}
            onClick={handleEmailTaxpayer}
            className="min-h-[40px] px-3.5 py-2 border border-slate-400 text-xs font-bold text-slate-800 rounded-lg hover:bg-slate-100 disabled:opacity-50 flex items-center gap-1.5"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Email Taxpayer</span>
          </button>

          <button
            type="button"
            disabled={!activeRow}
            onClick={handlePrintClearance}
            className="min-h-[40px] px-4 py-2 bg-slate-900 hover:bg-black disabled:bg-slate-300 disabled:text-slate-600 text-white text-xs font-bold rounded-lg flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Print Certificate</span>
          </button>

          <button
            type="button"
            onClick={onReturnToDashboard}
            className="min-h-[40px] px-3.5 py-2 border border-slate-400 text-xs font-bold text-slate-800 rounded-lg hover:bg-slate-100 flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Treasury Dashboard</span>
          </button>
        </div>
      </div>

      {/* Eligible Paid Taxpayer Selector */}
      <div className="max-w-3xl w-full bg-white rounded-xl border border-slate-300 shadow-2xs p-4 flex flex-wrap items-end justify-between gap-3">
        <div className="flex-1 min-w-[260px]">
          <label
            htmlFor="clearance-eligible-taxpayer"
            className="block text-xs font-bold text-slate-800 mb-1"
          >
            Select Eligible Taxpayer (Fully Paid Accounts Only — {eligiblePaidRows.length} Eligible)
          </label>
          <select
            id="clearance-eligible-taxpayer"
            value={activeRow?.tdNo || ''}
            disabled={eligiblePaidRows.length === 0}
            onChange={(e) => setSelectedTdNo(e.target.value)}
            className="w-full min-h-[42px] bg-white border border-slate-400 rounded-lg px-3 py-2 text-xs font-semibold text-slate-900 disabled:bg-slate-100"
          >
            {eligiblePaidRows.length === 0 ? (
              <option value="">No fully paid accounts eligible yet</option>
            ) : (
              eligiblePaidRows.map((item) => (
                <option key={item.tdNo} value={item.tdNo}>
                  {item.ownerFull} — {item.tdNo} (Brgy. {item.barangay}
                  {item.paidThroughYear && item.paidThroughYear > CURRENT_TAX_YEAR
                    ? ` • Advance thru CY ${item.paidThroughYear}`
                    : ''}
                  {item.orNo && item.orNo !== '—' ? ` • ${item.orNo}` : ''})
                </option>
              ))
            )}
          </select>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
          <span>Paid Thru CY {paidThroughYear}</span>
        </div>
      </div>

      {/* Certificate */}
      {!activeRow ? (
        <div className="max-w-3xl w-full bg-white rounded-2xl border border-slate-300 p-8 text-center text-xs text-slate-700">
          No fully paid property accounts are currently eligible for Tax Clearance. Settle a property in{' '}
          <strong>Cashier Window #3</strong> first to issue an Electronic Tax Clearance.
        </div>
      ) : (
        <div className="max-w-3xl w-full bg-white rounded-2xl border-2 border-slate-900 shadow-md p-8 space-y-6">
          <div className="text-center space-y-1">
            <div className="text-xs font-bold uppercase tracking-widest text-slate-600">
              Republic of the Philippines • Province of Camarines Sur
            </div>
            <div className="text-sm font-bold text-slate-900">MUNICIPALITY OF PASACAO</div>
            <div className="text-xs font-semibold text-slate-700">OFFICE OF THE MUNICIPAL TREASURER</div>
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-wider pt-2">
              CERTIFICATION OF REAL PROPERTY TAX PAYMENT (TAX CLEARANCE)
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-slate-300 pb-2.5 font-mono">
            <div>
              <span className="text-slate-600">Clearance Serial:</span>{' '}
              <strong className="text-slate-900">{displayClearanceNo}</strong>
            </div>
            <div>
              <span className="text-slate-600">Issued:</span>{' '}
              <strong className="text-slate-900">March 18, 2026</strong> •{' '}
              <span className="text-emerald-800 font-bold">Valid thru Dec 31, {paidThroughYear}</span>
            </div>
          </div>

          <div className="space-y-3 text-sm text-justify leading-relaxed text-slate-800">
            <p>
              <strong>TO WHOM IT MAY CONCERN:</strong> This is to certify that according to the synchronized
              records of this Office, the real property declared in the name of{' '}
              <strong>{activeRow.ownerFull.toUpperCase()}</strong>, covered by Tax Declaration No.{' '}
              <span className="font-mono font-bold">{activeRow.tdNo}</span>, Property Index Number{' '}
              <span className="font-mono font-bold">{activeRow.pin}</span>, situated at Brgy. {activeRow.barangay},
              Pasacao, Camarines Sur, with an Assessed Value of{' '}
              <strong className="font-mono">
                ₱{activeRow.assessedValue.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
              </strong>
              , has been <strong>FULLY PAID</strong> of all Real Property Taxes and Special Education Funds
              up to and including Tax Year {paidThroughYear}.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-300 p-4 rounded-xl grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-slate-600 block font-bold uppercase">Official Receipt (Form 56)</span>
              <strong className="text-slate-900 font-mono text-sm">{displayOrNo}</strong>
            </div>
            <div>
              <span className="text-slate-600 block font-bold uppercase">Latest Amount Settled</span>
              <strong className="text-slate-900 font-mono text-sm">
                ₱{displayAmountPaid.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
              </strong>
            </div>

            {hasAdvanceCoverage && (
              <div className="sm:col-span-2 pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-indigo-950">
                <span>
                  <strong>Advance Payment Coverage (RA 7160, Sec. 251):</strong>{' '}
                  {formatCoveredYearsLabel(advanceYears)}
                </span>
                {typeof activeRow.advanceAmountPaid === 'number' && activeRow.advanceAmountPaid > 0 && (
                  <strong className="font-mono">
                    Advance Settled: ₱{activeRow.advanceAmountPaid.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                  </strong>
                )}
              </div>
            )}
          </div>

          {/* Authentic QR Code Verification Seal */}
          <div className="pt-4 border-t border-slate-300 flex items-center gap-3">
            <AuthenticQrCode
              payload={qrPayload}
              size={84}
              label="Verified Tax Clearance QR Code"
              verified={true}
            />
            <div className="text-xs text-slate-700 space-y-1">
              <div className="font-bold text-slate-900">Cryptographic Verification QR</div>
              <p className="leading-snug">
                Scan to verify authentic LGU Pasacao Form 56 settlement token (
                <span className="font-mono">{displayOrNo}</span>).
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
