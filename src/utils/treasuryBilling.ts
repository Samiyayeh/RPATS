import { AssessmentRollRow, TreasuryBillingMode } from '../types/rpatis';

export const CURRENT_TAX_YEAR = 2026;

export interface TreasuryYearBreakdown {
  year: number;
  isAdvanceYear: boolean;
  label: string;
  adjustmentRate: number;
  basicGross: number;
  sefGross: number;
  grossTotal: number;
  basicAdjustment: number;
  sefAdjustment: number;
  totalAdjustment: number;
  netPayable: number;
}

export interface TreasuryBillingComputation {
  mode: TreasuryBillingMode;
  isAdvancePayment: boolean;
  includesCurrentYear: boolean;
  advanceYearsCount: number;
  coveredYears: number[];
  yearRangeLabel: string;
  nextPaidThroughYear: number;
  basicGross: number;
  sefGross: number;
  grossTotal: number;
  basicAdjustment: number;
  sefAdjustment: number;
  totalAdjustment: number;
  netPayable: number;
  yearlyBreakdowns: TreasuryYearBreakdown[];
}

export function formatBillingModeLabel(mode: TreasuryBillingMode): string {
  switch (mode) {
    case 'Q1':
      return 'Q1 Prompt Payment (-10%)';
    case 'Regular':
      return 'Standard Regular (0%)';
    case 'Delinquent':
      return 'Delinquent (+2%/mo)';
    case 'Advance':
      return 'Advance Payment (-20% Sec. 251)';
  }
}

export function formatCoveredYearsLabel(years: number[]): string {
  if (!years.length) return `CY ${CURRENT_TAX_YEAR}`;
  const sorted = [...years].sort((a, b) => a - b);
  if (sorted.length === 1) return `CY ${sorted[0]}`;
  const isContiguous = sorted.every((yr, idx) => idx === 0 || yr === sorted[idx - 1] + 1);
  if (isContiguous) return `CY ${sorted[0]}–${sorted[sorted.length - 1]}`;
  return sorted.map((yr) => `CY ${yr}`).join(', ');
}

function buildYearRow(
  row: AssessmentRollRow,
  year: number,
  isAdvanceYear: boolean,
  adjustmentRate: number,
  label: string
): TreasuryYearBreakdown {
  const basicGross = row.basicRpt;
  const sefGross = row.sef;
  const grossTotal = basicGross + sefGross;
  const basicAdjustment = Math.round(basicGross * adjustmentRate);
  const sefAdjustment = Math.round(sefGross * adjustmentRate);
  const totalAdjustment = basicAdjustment + sefAdjustment;
  const netPayable = grossTotal + totalAdjustment;

  return {
    year,
    isAdvanceYear,
    label,
    adjustmentRate,
    basicGross,
    sefGross,
    grossTotal,
    basicAdjustment,
    sefAdjustment,
    totalAdjustment,
    netPayable
  };
}

export function computeTreasuryBilling(
  row: AssessmentRollRow,
  mode: TreasuryBillingMode,
  advanceYearsCount = 1
): TreasuryBillingComputation {
  const currentPaidThrough =
    row.paidThroughYear ?? (row.paymentStatus === 'Paid' ? CURRENT_TAX_YEAR : CURRENT_TAX_YEAR - 1);

  if (mode !== 'Advance') {
    const rate = mode === 'Q1' ? -0.1 : mode === 'Delinquent' ? 0.04 : 0;
    const single = buildYearRow(
      row,
      CURRENT_TAX_YEAR,
      false,
      rate,
      formatBillingModeLabel(mode)
    );

    return {
      mode,
      isAdvancePayment: false,
      includesCurrentYear: true,
      advanceYearsCount: 0,
      coveredYears: [CURRENT_TAX_YEAR],
      yearRangeLabel: `CY ${CURRENT_TAX_YEAR}`,
      nextPaidThroughYear: Math.max(currentPaidThrough, CURRENT_TAX_YEAR),
      basicGross: single.basicGross,
      sefGross: single.sefGross,
      grossTotal: single.grossTotal,
      basicAdjustment: single.basicAdjustment,
      sefAdjustment: single.sefAdjustment,
      totalAdjustment: single.totalAdjustment,
      netPayable: single.netPayable,
      yearlyBreakdowns: [single]
    };
  }

  const clampedAdvance = Math.max(1, Math.min(3, Math.floor(advanceYearsCount) || 1));
  const needsCurrentYear =
    row.paymentStatus !== 'Paid' && currentPaidThrough < CURRENT_TAX_YEAR;

  const breakdowns: TreasuryYearBreakdown[] = [];
  if (needsCurrentYear) {
    breakdowns.push(
      buildYearRow(
        row,
        CURRENT_TAX_YEAR,
        false,
        -0.1,
        'CY 2026 Settlement (Q1 -10% Prompt Discount)'
      )
    );
  }

  const firstAdvanceYear = Math.max(CURRENT_TAX_YEAR + 1, currentPaidThrough + 1);
  for (let i = 0; i < clampedAdvance; i += 1) {
    const yr = firstAdvanceYear + i;
    breakdowns.push(
      buildYearRow(row, yr, true, -0.2, `CY ${yr} Advance Payment (Sec. 251 -20% Discount)`)
    );
  }

  const coveredYears = breakdowns.map((b) => b.year);
  const basicGross = breakdowns.reduce((sum, b) => sum + b.basicGross, 0);
  const sefGross = breakdowns.reduce((sum, b) => sum + b.sefGross, 0);
  const grossTotal = breakdowns.reduce((sum, b) => sum + b.grossTotal, 0);
  const basicAdjustment = breakdowns.reduce((sum, b) => sum + b.basicAdjustment, 0);
  const sefAdjustment = breakdowns.reduce((sum, b) => sum + b.sefAdjustment, 0);
  const totalAdjustment = breakdowns.reduce((sum, b) => sum + b.totalAdjustment, 0);
  const netPayable = breakdowns.reduce((sum, b) => sum + b.netPayable, 0);

  return {
    mode: 'Advance',
    isAdvancePayment: true,
    includesCurrentYear: needsCurrentYear,
    advanceYearsCount: clampedAdvance,
    coveredYears,
    yearRangeLabel: formatCoveredYearsLabel(coveredYears),
    nextPaidThroughYear: Math.max(...coveredYears),
    basicGross,
    sefGross,
    grossTotal,
    basicAdjustment,
    sefAdjustment,
    totalAdjustment,
    netPayable,
    yearlyBreakdowns: breakdowns
  };
}
