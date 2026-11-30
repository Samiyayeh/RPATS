import React, { useState } from 'react';
import { Screen1Assessor } from './components/Screen1Assessor';
import { Screen2Capitol } from './components/Screen2Capitol';
import { Screen3Treasury } from './components/Screen3Treasury';
import { Screen4CitizenPortal } from './components/Screen4CitizenPortal';
import {
  Calculator,
  ShieldCheck,
  CreditCard,
  Search,
  Layers,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<1 | 2 | 3 | 4>(1);

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#111827] flex flex-col font-sans antialiased selection:bg-black selection:text-white">
      {/* Top Universal Navigation Bar for Demonstrating All 4 Core Views */}
      <nav className="bg-[#09090B] text-white px-6 py-2.5 flex items-center justify-between border-b border-gray-800 shrink-0 sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm tracking-tight text-white">RPAT-IOSS</span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-mono px-2 py-0.5 rounded border border-emerald-500/30">
                v2026.1 Enterprise Civic-Tech
              </span>
            </div>
            <p className="text-[10px] text-gray-400">
              Real Property Assessment Tracking & Inter-Office Synchronization System
            </p>
          </div>
        </div>

        {/* View Switching Pills */}
        <div className="flex items-center bg-gray-900 p-1 rounded-lg border border-gray-800 text-xs">
          <button
            onClick={() => setActiveScreen(1)}
            className={`px-3 py-1.5 rounded-md font-semibold flex items-center gap-2 transition-all ${
              activeScreen === 1
                ? 'bg-white text-black shadow-xs'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>1. Municipal Assessor</span>
          </button>

          <button
            onClick={() => setActiveScreen(2)}
            className={`px-3 py-1.5 rounded-md font-semibold flex items-center gap-2 transition-all ${
              activeScreen === 2
                ? 'bg-white text-black shadow-xs'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>2. Provincial Capitol</span>
          </button>

          <button
            onClick={() => setActiveScreen(3)}
            className={`px-3 py-1.5 rounded-md font-semibold flex items-center gap-2 transition-all ${
              activeScreen === 3
                ? 'bg-white text-black shadow-xs'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>3. Municipal Treasury</span>
          </button>

          <button
            onClick={() => setActiveScreen(4)}
            className={`px-3 py-1.5 rounded-md font-semibold flex items-center gap-2 transition-all ${
              activeScreen === 4
                ? 'bg-white text-black shadow-xs'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>4. Citizen Portal</span>
          </button>
        </div>

        <div className="hidden lg:flex items-center gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>CamSur Provincial Network</span>
          </span>
        </div>
      </nav>

      {/* Main Viewport Container tuned for 1440x900 scaling */}
      <main className="flex-1 w-full max-w-[1536px] mx-auto p-4 sm:p-6 flex flex-col min-h-[840px]">
        <div className="flex-1 bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden flex flex-col">
          {activeScreen === 1 && (
            <Screen1Assessor
              onEndorse={() => {
                // Auto switch to Capitol review upon endorsement to simulate workflow
              }}
            />
          )}

          {activeScreen === 2 && (
            <Screen2Capitol
              onApprovalGranted={() => {
                // Auto handler simulation
              }}
            />
          )}

          {activeScreen === 3 && <Screen3Treasury />}

          {activeScreen === 4 && <Screen4CitizenPortal />}
        </div>
      </main>
    </div>
  );
}
