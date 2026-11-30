import React, { useState } from 'react';
import { Search, Building2, Bell, Calculator, FileCheck, Archive, Layers, Eye } from 'lucide-react';
import { ViewEndorsementQueue } from './ViewEndorsementQueue';
import { ViewLegacyVault } from './ViewLegacyVault';
import { ViewSmvMatrix } from './ViewSmvMatrix';

interface Module1Props {
  onEndorse?: (docketId: string) => void;
}

export const Screen1Assessor: React.FC<Module1Props> = ({ onEndorse }) => {
  // Active Sidebar Sub-View State
  const [activeSubView, setActiveSubView] = useState<'smvEngine' | 'queue' | 'legacy' | 'smvMatrix'>('smvEngine');

  // Form State
  const [pin, setPin] = useState('024-18-004-02-089');
  const [arpNo, setArpNo] = useState('PAS-2026-0849');
  const [lotNo, setLotNo] = useState('Lot 4102-B, Psd-05-01294');
  const [owner, setOwner] = useState('Dionisio V. Villafuerte');
  const [location, setLocation] = useState('Brgy. Poblacion, Pasacao, Camarines Sur');
  const [classification, setClassification] = useState<'Residential' | 'Commercial' | 'Agricultural'>('Residential');
  const [area, setArea] = useState<number>(450);
  const [unitValue, setUnitValue] = useState<number>(3800);
  const [assessmentLevel, setAssessmentLevel] = useState<number>(20);
  const [isEndorsed, setIsEndorsed] = useState(false);

  // Calculations
  const baseMarketValue = area * unitValue;
  const assessedValue = (baseMarketValue * assessmentLevel) / 100;

  const handleClassChange = (val: 'Residential' | 'Commercial' | 'Agricultural') => {
    setClassification(val);
    if (val === 'Residential') {
      setUnitValue(3800);
      setAssessmentLevel(20);
    } else if (val === 'Commercial') {
      setUnitValue(9500);
      setAssessmentLevel(50);
    } else {
      setUnitValue(1200);
      setAssessmentLevel(40);
    }
  };

  const handleApproveAndEndorse = () => {
    setIsEndorsed(true);
    if (onEndorse) {
      onEndorse(arpNo);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#F8F9FA] text-[#111827]">
      {/* Top Header */}
      <header className="h-14 bg-white border-b border-[#E5E7EB] px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm tracking-tight text-[#111827]">
              RPAT-IOSS <span className="text-xs font-normal text-gray-400 border-l border-gray-200 pl-2 ml-1">Assessor Portal</span>
            </span>
          </div>

          <div className="relative w-80">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search PIN, ARP, or Owner Name..."
              className="w-full bg-[#F3F4F6] text-xs text-gray-800 rounded-md pl-8 pr-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-gray-400 border border-transparent focus:border-gray-300 transition-all placeholder:text-gray-400"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-[#F3F4F6] px-3 py-1 rounded-md border border-gray-200 text-xs text-gray-700">
            <Building2 className="w-3.5 h-3.5 text-gray-500" />
            <span className="font-medium text-gray-900">Pasacao, CamSur</span>
            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-1.5 py-0.5 rounded">LGU-0518</span>
          </div>

          <button className="relative p-1.5 text-gray-500 hover:text-gray-900 rounded-md hover:bg-gray-100 transition-colors">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
          </button>

          <div className="h-4 w-[1px] bg-gray-200"></div>

          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-[#111827] text-white flex items-center justify-center font-medium text-xs">
              EA
            </div>
            <div className="text-left leading-tight hidden sm:block">
              <div className="text-xs font-semibold text-gray-900">Engr. A. Ramos</div>
              <div className="text-[10px] text-gray-500">Municipal Assessor</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Body with Sidebar Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Identical 240px Sidebar across views */}
        <aside className="w-[240px] bg-white border-r border-[#E5E7EB] flex flex-col justify-between shrink-0">
          <div className="p-3 space-y-1">
            <div className="px-3 py-2 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
              Assessment Workstation
            </div>

            <button
              onClick={() => setActiveSubView('smvEngine')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                activeSubView === 'smvEngine'
                  ? 'bg-[#F3F4F6] text-[#111827] border border-gray-200/80 shadow-2xs'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Calculator className="w-4 h-4 text-gray-700" />
              <span>SMV Appraisal Engine</span>
            </button>

            <button
              onClick={() => setActiveSubView('queue')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                activeSubView === 'queue'
                  ? 'bg-[#F3F4F6] text-[#111827] border border-gray-200/80 shadow-2xs'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <FileCheck className="w-4 h-4 text-gray-500" />
              <span>Endorsement Queue</span>
              <span className="ml-auto bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                7
              </span>
            </button>

            <button
              onClick={() => setActiveSubView('legacy')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                activeSubView === 'legacy'
                  ? 'bg-[#F3F4F6] text-[#111827] border border-gray-200/80 shadow-2xs'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Archive className="w-4 h-4 text-gray-500" />
              <span>Legacy Vault 1949</span>
            </button>

            <button
              onClick={() => setActiveSubView('smvMatrix')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                activeSubView === 'smvMatrix'
                  ? 'bg-[#F3F4F6] text-[#111827] border border-gray-200/80 shadow-2xs'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Layers className="w-4 h-4 text-gray-500" />
              <span>SMV Matrix 2024</span>
            </button>
          </div>

          <div className="p-3 border-t border-[#E5E7EB] bg-[#FAFAFA]">
            <div className="text-[11px] font-medium text-gray-700 flex items-center justify-between mb-1">
              <span>Provincial Sync</span>
              <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-semibold">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Connected
              </span>
            </div>
            <p className="text-[10px] text-gray-500 leading-tight">
              Capitol CIS Server #PILI-PROV-992
            </p>
          </div>
        </aside>

        {/* Content Area Rendering Sub-Views */}
        <div className="flex-1 overflow-y-auto">
          {activeSubView === 'queue' && <ViewEndorsementQueue />}
          {activeSubView === 'legacy' && <ViewLegacyVault />}
          {activeSubView === 'smvMatrix' && <ViewSmvMatrix />}

          {activeSubView === 'smvEngine' && (
            <div className="p-6 space-y-5">
              {/* Top KPI Stat Cards */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Total Active Assessments</div>
                    <div className="text-2xl font-bold tracking-tight text-gray-900 mt-1">14,285</div>
                    <div className="text-[11px] text-emerald-600 font-medium flex items-center gap-1 mt-1">
                      <span>+3.2% from 2025 Revision</span>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-md bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-700">
                    <Building2 className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Pending Capitol Approvals</div>
                    <div className="text-2xl font-bold tracking-tight text-gray-900 mt-1">12 <span className="text-xs font-normal text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Under Review</span></div>
                    <div className="text-[11px] text-gray-500 mt-1">Avg Turnaround: 4.2 Hours</div>
                  </div>
                  <div className="w-10 h-10 rounded-md bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-700">
                    <FileCheck className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Legacy Records Cataloged</div>
                    <div className="text-2xl font-bold tracking-tight text-gray-900 mt-1">98.4%</div>
                    <div className="text-[11px] text-gray-500 mt-1">1949–2026 Historical Roll Digitized</div>
                  </div>
                  <div className="w-10 h-10 rounded-md bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-700">
                    <Archive className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Split Screen Form */}
              <div className="grid grid-cols-12 gap-5 items-start">
                {/* Left Panel */}
                <div className="col-span-7 bg-white rounded-lg border border-[#E5E7EB] shadow-2xs overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-[#E5E7EB] bg-[#FAFBFD] flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                        <span>Property Details & SMV Appraisal Form</span>
                        <span className="text-[10px] font-mono font-normal bg-gray-100 text-gray-700 px-2 py-0.5 rounded border border-gray-200">
                          Form 2026-RPT
                        </span>
                      </h3>
                      <p className="text-[11px] text-gray-500">Real Property Schedule of Market Values (SMV) Auto-Calculator</p>
                    </div>
                    <span className="text-xs text-gray-400 font-mono">ARP: {arpNo}</span>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Property Index Number (PIN)</label>
                        <input
                          type="text"
                          value={pin}
                          onChange={(e) => setPin(e.target.value)}
                          className="w-full bg-white border border-gray-300 rounded-md px-3 py-1.5 text-xs font-mono font-medium text-gray-900 focus:outline-none focus:ring-1 focus:ring-black focus:border-black"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Lot / Survey Number</label>
                        <input
                          type="text"
                          value={lotNo}
                          onChange={(e) => setLotNo(e.target.value)}
                          className="w-full bg-white border border-gray-300 rounded-md px-3 py-1.5 text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-black focus:border-black"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Registered Land Owner</label>
                        <input
                          type="text"
                          value={owner}
                          onChange={(e) => setOwner(e.target.value)}
                          className="w-full bg-white border border-gray-300 rounded-md px-3 py-1.5 text-xs font-medium text-gray-900 focus:outline-none focus:ring-1 focus:ring-black focus:border-black"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Barangay & Location</label>
                        <input
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full bg-white border border-gray-300 rounded-md px-3 py-1.5 text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-black focus:border-black"
                        />
                      </div>
                    </div>

                    <hr className="border-gray-100 my-2" />

                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Classification</label>
                        <select
                          value={classification}
                          onChange={(e) => handleClassChange(e.target.value as any)}
                          className="w-full bg-white border border-gray-300 rounded-md px-2.5 py-1.5 text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-black focus:border-black font-medium"
                        >
                          <option value="Residential">Residential</option>
                          <option value="Commercial">Commercial</option>
                          <option value="Agricultural">Agricultural</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Total Area (sq.m)</label>
                        <input
                          type="number"
                          value={area}
                          onChange={(e) => setArea(Number(e.target.value))}
                          className="w-full bg-white border border-gray-300 rounded-md px-3 py-1.5 text-xs font-mono font-medium text-gray-900 focus:outline-none focus:ring-1 focus:ring-black focus:border-black"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">SMV Base Rate (₱/sqm)</label>
                        <input
                          type="number"
                          value={unitValue}
                          onChange={(e) => setUnitValue(Number(e.target.value))}
                          className="w-full bg-white border border-gray-300 rounded-md px-3 py-1.5 text-xs font-mono text-gray-900 focus:outline-none focus:ring-1 focus:ring-black focus:border-black"
                        />
                      </div>
                    </div>

                    <div className="bg-[#F8F9FA] p-3 rounded-md border border-gray-200 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-gray-700">Assessment Level (%)</span>
                        <span className="font-bold text-gray-900 bg-white px-2 py-0.5 rounded border border-gray-300 font-mono">
                          {assessmentLevel}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="80"
                        step="5"
                        value={assessmentLevel}
                        onChange={(e) => setAssessmentLevel(Number(e.target.value))}
                        className="w-full accent-black cursor-pointer"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-md">
                        <div className="text-[10px] uppercase tracking-wider text-gray-500 font-medium">Base Market Value (Calculated)</div>
                        <div className="text-lg font-bold font-mono text-gray-900 mt-0.5">
                          ₱ {baseMarketValue.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                        </div>
                      </div>
                      <div className="p-3 bg-[#111827] text-white rounded-md shadow-2xs">
                        <div className="text-[10px] uppercase tracking-wider text-gray-400 font-medium">Total Assessed Value</div>
                        <div className="text-lg font-bold font-mono text-white mt-0.5">
                          ₱ {assessedValue.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Panel Preview */}
                <div className="col-span-5 bg-white rounded-lg border border-[#E5E7EB] shadow-2xs flex flex-col justify-between overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-[#E5E7EB] bg-[#FAFBFD] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4 text-gray-500" />
                      <h3 className="text-sm font-semibold text-gray-900">Live e-TD & NOA Preview</h3>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-100 flex-1 overflow-y-auto min-h-[380px] flex items-center justify-center">
                    <div className="bg-white border border-gray-300 p-5 rounded shadow-2xs w-full max-w-md text-[11px] font-sans leading-relaxed text-gray-800 space-y-3">
                      <div className="text-center border-b border-gray-300 pb-2">
                        <div className="text-[9px] uppercase tracking-widest text-gray-500 font-semibold">Republic of the Philippines</div>
                        <div className="text-[10px] font-bold text-gray-900">PROVINCE OF CAMARINES SUR</div>
                        <div className="text-[10px] font-semibold text-gray-800">MUNICIPALITY OF PASACAO</div>
                        <div className="text-xs font-bold text-gray-900 mt-1 uppercase tracking-wider text-black">
                          TAX DECLARATION OF REAL PROPERTY
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[10px]">
                        <div><span className="text-gray-500">Owner:</span> <strong>{owner}</strong></div>
                        <div><span className="text-gray-500">PIN:</span> <span className="font-mono">{pin}</span></div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-[#E5E7EB] bg-white flex items-center justify-end">
                    <button
                      onClick={handleApproveAndEndorse}
                      className="px-4 py-2 bg-[#09090B] text-white text-xs font-semibold rounded hover:bg-black"
                    >
                      Approve & Endorse to Capitol
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
