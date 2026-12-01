import React from 'react';
import { useRpatis } from '../../context/RpatisContext';

export interface TaxpayerRecordMatch {
  key: string;
  tdNo: string;
  pin: string;
  ownerFull: string;
  barangay: string;
  classification: string;
  assessedValue: number;
  inRoll: boolean;
}

interface TaxpayerLookupMatchesProps {
  query: string;
  dismissed?: boolean;
  onSelect: (record: TaxpayerRecordMatch) => void;
  actionLabel?: string;
  maxItems?: number;
}

export const TaxpayerLookupMatches: React.FC<TaxpayerLookupMatchesProps> = ({
  query,
  dismissed = false,
  onSelect,
  actionLabel = 'Select',
  maxItems = 6
}) => {
  const { assessmentRoll, dockets } = useRpatis();

  const clean = query.trim().toLowerCase();
  const norm = clean.replace(/[-\s]/g, '');

  if (dismissed || clean.length < 2) return null;

  const combined: TaxpayerRecordMatch[] = [];
  const seen = new Set<string>();

  for (const row of assessmentRoll) {
    const key = row.tdNo.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    combined.push({
      key: `roll-${row.tdNo}`,
      tdNo: row.tdNo,
      pin: row.pin,
      ownerFull: row.ownerFull,
      barangay: row.barangay,
      classification: row.classification,
      assessedValue: row.assessedValue,
      inRoll: true
    });
  }

  for (const d of dockets) {
    const key = d.tdNo.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const cleanBrgy = d.barangay.replace(/^Brgy\.\s*/i, '').replace(/,\s*Pasacao$/i, '');
    combined.push({
      key: `docket-${d.id}`,
      tdNo: d.tdNo,
      pin: d.pin,
      ownerFull: d.owner,
      barangay: cleanBrgy,
      classification: d.classification,
      assessedValue: d.assessedValue,
      inRoll: false
    });
  }

  const matches = combined
    .filter((rec) => {
      const tdLow = rec.tdNo.toLowerCase();
      const pinLow = rec.pin.toLowerCase();
      const ownerLow = rec.ownerFull.toLowerCase();
      const brgyLow = rec.barangay.toLowerCase();
      return (
        ownerLow.includes(clean) ||
        tdLow.includes(clean) ||
        tdLow.replace(/[-\s]/g, '').includes(norm) ||
        pinLow.includes(clean) ||
        pinLow.replace(/[-\s]/g, '').includes(norm) ||
        brgyLow.includes(clean)
      );
    })
    .slice(0, maxItems);

  if (matches.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="Matching taxpayer property records"
      className="rounded-xl border border-slate-300 bg-slate-50 p-2.5 space-y-2"
    >
      <div className="text-[11px] font-bold text-slate-800">
        Matching Records ({matches.length}) — click to auto-fill:
      </div>
      <div className="divide-y divide-slate-200 bg-white rounded-lg border border-slate-300 max-h-48 overflow-y-auto">
        {matches.map((rec) => (
          <div
            key={rec.key}
            className="p-2 flex flex-wrap items-center justify-between gap-2 hover:bg-slate-50 text-xs"
          >
            <div className="space-y-0.5 min-w-0">
              <div className="font-bold text-slate-900">
                {rec.ownerFull}{' '}
                <span className="font-mono text-[11px] text-blue-800 bg-blue-50 border border-blue-200 px-1.5 py-0.5 rounded ml-1">
                  {rec.tdNo}
                </span>
              </div>
              <div className="text-[11px] text-slate-600 font-mono truncate">
                PIN {rec.pin} • Brgy. {rec.barangay} ({rec.classification})
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSelect(rec)}
              className="min-h-[32px] px-2.5 py-1 bg-slate-900 hover:bg-black text-white rounded-lg font-bold text-xs shrink-0"
            >
              {actionLabel}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
