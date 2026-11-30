import React, { useState } from 'react';
import {
  Search,
  Archive,
  Printer,
  ArrowRight,
  MapPin,
  Clock,
  FileText,
  PlusCircle,
  ExternalLink,
  BookOpen
} from 'lucide-react';

export const ViewLegacyVault: React.FC = () => {
  const [selectedRevision, setSelectedRevision] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMatch, setSelectedMatch] = useState(1);

  return (
    <div className="p-6 space-y-5 bg-[#F8F9FA] min-h-full">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-4 bg-white p-4 rounded-lg shadow-2xs">
        <div>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">
            Historical Assessment Records Vault (1949–Present)
          </h2>
          <p className="text-xs text-gray-500">
            Search, cross-reference, and migrate decades-old municipal ledgers and pre-computerization archives
          </p>
        </div>

        <button className="bg-[#111827] hover:bg-black text-white px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-2 transition-all shadow-2xs active:scale-98">
          <PlusCircle className="w-3.5 h-3.5 text-gray-300" />
          <span>Digitize & Ingest New Ledger Page</span>
        </button>
      </div>

      {/* Search & Revision Filter Bar */}
      <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] shadow-2xs space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Old Cadastral Lot, Historical Owner, Spanish Title, or Vintage TD No..."
            className="w-full bg-[#F9FAFB] text-xs rounded-md pl-9 pr-4 py-2 border border-gray-300 focus:border-black focus:bg-white focus:outline-none transition-all font-medium placeholder:text-gray-400"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold text-gray-400 mr-1">Revisions:</span>
          {[
            'All Revisions',
            '• 1949 Foundation',
            '1967 General Revision',
            '1970 Revision',
            '1993 Revision',
            '2021 eRPT'
          ].map((rev) => (
            <button
              key={rev}
              onClick={() => setSelectedRevision(rev)}
              className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                selectedRevision === rev
                  ? 'bg-black text-white font-semibold'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {rev}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Column Vault Layout */}
      <div className="grid grid-cols-12 gap-5 items-start">
        {/* Left Column - Historical Record Matches List */}
        <div className="col-span-5 space-y-3">
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wider px-1">
            Historical Ledger Matches (2 Records)
          </div>

          {/* Item 1 */}
          <div
            onClick={() => setSelectedMatch(1)}
            className={`p-4 rounded-lg cursor-pointer transition-all ${
              selectedMatch === 1
                ? 'bg-white border-2 border-[#111827] shadow-md'
                : 'bg-white border border-[#E5E7EB] hover:border-gray-300 shadow-2xs'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-gray-900 font-mono">Vintage TD No. 1949-0412</span>
              <span className="text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded">
                General Revision 1949
              </span>
            </div>
            <div className="text-xs font-semibold text-gray-800 mt-1">
              Don Mariano Dela Cruz (Deceased 1968)
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Cadastral Lot 4102 (Original Madre Lot), Pasacao
            </p>
            <div className="mt-3 pt-2 border-t border-gray-100 text-[11px] text-gray-600 font-mono flex items-center justify-between">
              <span>📍 Vault Room B, Shelf 4, Binder 1949-A</span>
              <span className="text-emerald-700 font-semibold">Digitized Sync</span>
            </div>
          </div>

          {/* Item 2 */}
          <div
            onClick={() => setSelectedMatch(2)}
            className={`p-4 rounded-lg cursor-pointer transition-all ${
              selectedMatch === 2
                ? 'bg-white border-2 border-[#111827] shadow-md'
                : 'bg-white border border-[#E5E7EB] hover:border-gray-300 shadow-2xs'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-gray-900 font-mono">Vintage TD No. 1967-1189</span>
              <span className="text-[10px] font-semibold bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                1967 Revision
              </span>
            </div>
            <div className="text-xs font-semibold text-gray-800 mt-1">
              Fausto M. Asido
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Cadastral Lot 3891, Brgy. Caranan, Pasacao
            </p>
            <div className="mt-3 pt-2 border-t border-gray-100 text-[11px] text-gray-600 font-mono flex items-center justify-between">
              <span>📍 Vault Room A, Binder 1967-08</span>
              <span className="text-gray-400">Archive Only</span>
            </div>
          </div>
        </div>

        {/* Right Column - Deep Archival Inspection Workspace */}
        <div className="col-span-7 bg-white rounded-lg border border-[#E5E7EB] shadow-xs p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <h3 className="font-bold text-sm text-gray-900">
              Archival Digital Master & Chain of Title (Vintage TD #1949-0412)
            </h3>
            <span className="text-[10px] font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-600">
              Scanned: 1200 DPI High-Res
            </span>
          </div>

          {/* Paper Parchment Frame */}
          <div className="bg-[#F3F4F6] border border-gray-300 rounded p-6 h-[340px] flex flex-col justify-between relative overflow-hidden shadow-inner">
            <div className="bg-[#FAF5E8] border border-amber-200 rounded p-5 text-amber-950 font-serif text-xs space-y-3 shadow-xs h-full overflow-y-auto">
              <div className="text-center border-b border-amber-300 pb-2">
                <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-amber-800">
                  REPUBLIC OF THE PHILIPPINES • PROVINCE OF CAMARINES SUR
                </div>
                <div className="text-sm font-bold mt-0.5">DECLARACION DE PROPIEDAD REAL (1949)</div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                <div>DECLARANTE: Don Mariano Dela Cruz</div>
                <div>MUNICIPIO: Pasacao</div>
                <div>LOTE CADASTRAL: Lote No. 4102</div>
                <div>AREA: 1,800.00 Metros Cuadrados</div>
              </div>

              <div className="p-2 bg-amber-100/60 border border-amber-300 rounded font-sans text-[10px] text-amber-900">
                <strong>Handwritten Callout Transcription:</strong> "Lote original dividido en cuatro partes segun Escritura de Particion de Fecha 12 de Junio de 1972."
              </div>

              {/* Aged Stamp */}
              <div className="absolute bottom-6 right-6 border-2 border-red-800 text-red-900 px-3 py-1.5 rounded font-sans text-[9px] font-bold uppercase tracking-wider transform rotate-[-6deg] opacity-85">
                PROVINCIAL ASSESSOR CAMARINES SUR
                <br />
                RECORDED MARCH 14, 1949
              </div>
            </div>
          </div>

          {/* Chain of Title Timeline */}
          <div>
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
              Chain-of-Title Provenance (1949 - 2026)
            </div>
            <div className="flex items-center gap-2 text-xs font-mono">
              <div className="bg-gray-100 px-2.5 py-1 rounded border border-gray-200 text-gray-700 text-[11px]">
                1949: Mariano Dela Cruz (Original)
              </div>
              <ArrowRight className="w-3 h-3 text-gray-400 shrink-0" />
              <div className="bg-gray-100 px-2.5 py-1 rounded border border-gray-200 text-gray-700 text-[11px]">
                1972: Estate Partition
              </div>
              <ArrowRight className="w-3 h-3 text-gray-400 shrink-0" />
              <div className="bg-gray-100 px-2.5 py-1 rounded border border-gray-200 text-gray-700 text-[11px]">
                2004: Subdivision Lot 4102-B
              </div>
              <ArrowRight className="w-3 h-3 text-gray-400 shrink-0" />
              <div className="bg-emerald-100 border border-emerald-300 px-2.5 py-1 rounded text-emerald-900 font-bold text-[11px]">
                2026: Juan Dela Cruz (Active)
              </div>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="pt-3 border-t border-gray-200 flex items-center justify-between">
            <button className="px-3.5 py-2 border border-gray-300 text-xs font-semibold text-gray-700 rounded hover:bg-gray-50 transition-colors flex items-center gap-1.5">
              <Printer className="w-3.5 h-3.5" />
              Print Certified True Copy
            </button>

            <button className="px-4 py-2 bg-[#111827] text-white text-xs font-semibold rounded hover:bg-black transition-colors flex items-center gap-2">
              <span>Migrate Record to Modern e-TD Draft</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
