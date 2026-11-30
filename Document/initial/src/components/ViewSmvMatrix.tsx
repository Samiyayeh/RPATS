import React, { useState } from 'react';
import {
  FileText,
  Download,
  Calculator,
  Layers,
  ArrowRight,
  Info,
  CheckCircle2
} from 'lucide-react';

export const ViewSmvMatrix: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'Residential' | 'Commercial' | 'Agricultural' | 'Industrial' | 'Special'>('Residential');
  const [testSubclass, setTestSubclass] = useState('R-1');
  const [testArea, setTestArea] = useState(500);

  const getRate = () => {
    if (testSubclass === 'R-1') return { rate: 1200, level: 0.20 };
    if (testSubclass === 'R-2') return { rate: 850, level: 0.20 };
    return { rate: 550, level: 0.15 };
  };

  const { rate, level } = getRate();
  const calculatedMarket = testArea * rate;
  const calculatedAssessed = calculatedMarket * level;

  return (
    <div className="p-6 space-y-5 bg-[#F8F9FA] min-h-full">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-4 bg-white p-4 rounded-lg shadow-2xs">
        <div>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">
            Provincial Schedule of Base Market Values (SMV Matrix 2024)
          </h2>
          <p className="text-xs text-gray-500">
            Camarines Sur Provincial Ordinance No. 2024-08 | Standard Rates for LGU Pasacao
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="px-3 py-2 border border-gray-300 text-xs font-semibold text-gray-700 rounded hover:bg-gray-50 transition-colors flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5" /> Export SMV PDF
          </button>
          <button className="bg-[#111827] hover:bg-black text-white px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-2 transition-all shadow-2xs">
            <Calculator className="w-3.5 h-3.5" />
            <span>Open Valuation Simulator</span>
          </button>
        </div>
      </div>

      {/* Category Navigation Tabs */}
      <div className="border-b border-gray-200 flex items-center gap-6 text-xs font-semibold text-gray-600 bg-white px-4 rounded-t-lg">
        {[
          { key: 'Residential', label: 'Residential (R-1 to R-4)' },
          { key: 'Commercial', label: 'Commercial (C-1 to C-3)' },
          { key: 'Agricultural', label: 'Agricultural (Ag-1 to Ag-6)' },
          { key: 'Industrial', label: 'Industrial' },
          { key: 'Special', label: 'Mineral / Special' }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveCategory(tab.key as any)}
            className={`py-3 transition-all border-b-2 ${
              activeCategory === tab.key
                ? 'border-black text-black font-bold'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main SMV Lookup Table */}
      <div className="bg-white rounded-lg border border-[#E5E7EB] shadow-2xs overflow-hidden">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="bg-gray-50 text-gray-500 font-semibold border-b border-gray-200 uppercase tracking-wider text-[10px]">
              <th className="py-3 px-4">Sub-Class</th>
              <th className="py-3 px-4">Description</th>
              <th className="py-3 px-4">Applicable Barangay / Zone</th>
              <th className="py-3 px-4 text-right">Unit Base Market Value</th>
              <th className="py-3 px-4 text-right">Statutory Assessment Level</th>
              <th className="py-3 px-4 text-right">Computation Example</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-sans">
            <tr className="hover:bg-gray-50/80 transition-colors">
              <td className="py-3.5 px-4 font-bold text-gray-900">R-1 (Residential First Class)</td>
              <td className="py-3.5 px-4 text-gray-600 max-w-xs">
                Paved concrete road frontage, complete water & power access
              </td>
              <td className="py-3.5 px-4 text-gray-800 font-medium">
                Poblacion, Sta. Rosa del Sur, Caranan Highway
              </td>
              <td className="py-3.5 px-4 text-right font-mono font-bold text-gray-900">PHP 1,200.00 / sqm</td>
              <td className="py-3.5 px-4 text-right font-mono text-gray-700">20.00%</td>
              <td className="py-3.5 px-4 text-right font-mono text-gray-500 text-[11px]">
                400 sqm = PHP 480k Base -&gt; PHP 96k Assessed
              </td>
            </tr>

            <tr className="hover:bg-gray-50/80 transition-colors">
              <td className="py-3.5 px-4 font-bold text-gray-900">R-2 (Residential Second Class)</td>
              <td className="py-3.5 px-4 text-gray-600 max-w-xs">
                Gravel road, interior access within 500m of main highway
              </td>
              <td className="py-3.5 px-4 text-gray-800 font-medium">San Roque, Dalupaon, Balogo</td>
              <td className="py-3.5 px-4 text-right font-mono font-bold text-gray-900">PHP 850.00 / sqm</td>
              <td className="py-3.5 px-4 text-right font-mono text-gray-700">20.00%</td>
              <td className="py-3.5 px-4 text-right font-mono text-gray-500 text-[11px]">
                400 sqm = PHP 340k Base -&gt; PHP 68k Assessed
              </td>
            </tr>

            <tr className="hover:bg-gray-50/80 transition-colors">
              <td className="py-3.5 px-4 font-bold text-gray-900">R-3 (Residential Third Class)</td>
              <td className="py-3.5 px-4 text-gray-600 max-w-xs">
                Unpaved barangay road, rural residential clusters
              </td>
              <td className="py-3.5 px-4 text-gray-800 font-medium">Quitang, Tinalmud, Hubo</td>
              <td className="py-3.5 px-4 text-right font-mono font-bold text-gray-900">PHP 550.00 / sqm</td>
              <td className="py-3.5 px-4 text-right font-mono text-gray-700">15.00%</td>
              <td className="py-3.5 px-4 text-right font-mono text-gray-500 text-[11px]">
                400 sqm = PHP 220k Base -&gt; PHP 33k Assessed
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Floating Quick Calculator Dock */}
      <div className="bg-white border-2 border-[#111827] rounded-lg p-4 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-900 uppercase tracking-wider">
            <Calculator className="w-4 h-4 text-black" />
            <span>Quick SMV Tester:</span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <select
              value={testSubclass}
              onChange={(e) => setTestSubclass(e.target.value)}
              className="bg-gray-50 border border-gray-300 rounded px-2.5 py-1.5 font-semibold text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
            >
              <option value="R-1">R-1 (PHP 1,200/sqm)</option>
              <option value="R-2">R-2 (PHP 850/sqm)</option>
              <option value="R-3">R-3 (PHP 550/sqm)</option>
            </select>

            <div className="flex items-center gap-1 font-mono">
              <span className="text-gray-500">Area:</span>
              <input
                type="number"
                value={testArea}
                onChange={(e) => setTestArea(Number(e.target.value))}
                className="w-20 bg-gray-50 border border-gray-300 rounded px-2 py-1 text-xs font-bold text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
              />
              <span className="text-gray-500">sqm</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right text-xs">
            <div className="text-gray-500 text-[10px]">Calculated Market Value</div>
            <div className="font-mono font-bold text-gray-900">
              PHP {calculatedMarket.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
            </div>
          </div>

          <div className="text-right text-xs">
            <div className="text-gray-500 text-[10px]">Assessed Value (20%)</div>
            <div className="font-mono font-bold text-emerald-700">
              PHP {calculatedAssessed.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
            </div>
          </div>

          <button className="bg-[#111827] hover:bg-black text-white text-xs font-semibold px-4 py-2 rounded transition-all shadow-2xs">
            Apply to Active Docket
          </button>
        </div>
      </div>
    </div>
  );
};
