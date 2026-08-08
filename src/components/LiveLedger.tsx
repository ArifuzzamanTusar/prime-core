'use client';

import { useState, useEffect } from 'react';
import { Activity, ShieldCheck, TrendingUp, DollarSign } from 'lucide-react';

export default function LiveLedger() {
  const [cleanRate, setCleanRate] = useState(90.0);
  const [daysAR, setDaysAR] = useState(42);
  const [netCollection, setNetCollection] = useState(91.0);

  useEffect(() => {
    // Smooth ticker effect on initial render
    const timer1 = setTimeout(() => setCleanRate(96.8), 200);
    const timer2 = setTimeout(() => setDaysAR(28), 350);
    const timer3 = setTimeout(() => setNetCollection(98.2), 500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <div className="bg-ink rounded-md p-8 sm:p-10 shadow-2xl border border-white/10 relative overflow-hidden">
      {/* Background glowing gradient spot */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center justify-between border-b border-goldlight/25 pb-5 mb-6 relative z-10">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-goldlight" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-goldlight font-medium">
            Performance Ledger
          </span>
        </div>
        <span className="flex items-center gap-2 text-[11px] font-mono text-white/60">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-goldlight opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-goldlight"></span>
          </span>
          live composite, trailing 90 days
        </span>
      </div>

      <div className="divide-y divide-white/10 relative z-10">
        <div className="ledger-row flex items-center justify-between py-5 group hover:bg-white/[0.02] px-2 rounded-sm transition-colors">
          <div>
            <div className="flex items-center gap-2">
              <p className="text-white/90 text-sm font-medium">Clean Claim Rate</p>
              <span className="text-[10px] bg-gold/20 text-goldlight font-mono px-1.5 py-0.5 rounded">
                +14.2% vs avg
              </span>
            </div>
            <p className="text-white/40 text-xs font-mono mt-1">first-pass acceptance before rejections</p>
          </div>
          <p className="ledger-num font-mono text-3xl sm:text-4xl text-goldlight font-semibold tracking-tight transition-all duration-700">
            {cleanRate.toFixed(1)}%
          </p>
        </div>

        <div className="ledger-row flex items-center justify-between py-5 group hover:bg-white/[0.02] px-2 rounded-sm transition-colors">
          <div>
            <div className="flex items-center gap-2">
              <p className="text-white/90 text-sm font-medium">Days in A/R</p>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-mono px-1.5 py-0.5 rounded">
                -22 days faster
              </span>
            </div>
            <p className="text-white/40 text-xs font-mono mt-1">average turnaround across full book</p>
          </div>
          <p className="ledger-num font-mono text-3xl sm:text-4xl text-goldlight font-semibold tracking-tight transition-all duration-700">
            {daysAR} <span className="text-sm text-white/50 font-normal">days</span>
          </p>
        </div>

        <div className="ledger-row flex items-center justify-between py-5 group hover:bg-white/[0.02] px-2 rounded-sm transition-colors">
          <div>
            <div className="flex items-center gap-2">
              <p className="text-white/90 text-sm font-medium">Net Collection Rate</p>
              <span className="text-[10px] bg-gold/20 text-goldlight font-mono px-1.5 py-0.5 rounded">
                Top 1% Tier
              </span>
            </div>
            <p className="text-white/40 text-xs font-mono mt-1">percent of allowable fee schedule realized</p>
          </div>
          <p className="ledger-num font-mono text-3xl sm:text-4xl text-goldlight font-semibold tracking-tight transition-all duration-700">
            {netCollection.toFixed(1)}%
          </p>
        </div>
      </div>

      <div className="mt-6 pt-5 border-t border-goldlight/25 text-[11px] text-white/40 font-mono leading-relaxed flex items-start gap-2 relative z-10">
        <ShieldCheck className="w-4 h-4 text-goldlight shrink-0 mt-0.5" />
        <p>
          Composite figures across the current PrimeCore book of business. Your medical practice receives its own dedicated ledger, updated weekly.
        </p>
      </div>
    </div>
  );
}
