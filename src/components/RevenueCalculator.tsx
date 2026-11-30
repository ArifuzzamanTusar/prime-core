'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calculator } from 'lucide-react';
import { bookComposite } from '@/content/results';

export default function RevenueCalculator() {
  const [monthlyCharges, setMonthlyCharges] = useState(150000);
  const [currentCollectionRate, setCurrentCollectionRate] = useState(86);

  // Math calculations based on industry benchmarks
  const targetCollectionRate = bookComposite.netCollectionRate;
  const currentMonthlyCollected = (monthlyCharges * currentCollectionRate) / 100;
  const primeCoreMonthlyCollected = (monthlyCharges * targetCollectionRate) / 100;
  const monthlyRevenueGain = Math.max(0, primeCoreMonthlyCollected - currentMonthlyCollected);
  const annualRevenueGain = monthlyRevenueGain * 12;

  return (
    <div className="bg-ink text-white rounded-md p-8 sm:p-12 border border-goldlight/30 shadow-2xl my-16 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-2xl mb-8 relative z-10">
        <div className="flex items-center gap-2 text-goldlight font-mono text-xs uppercase tracking-widest mb-3">
          <Calculator className="w-4 h-4" />
          <span>Illustration, not a forecast</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          What the book rate would change
        </h3>
        <p className="mt-2 text-white/70 text-sm leading-relaxed">
          This applies the trailing 90-day book net collection rate, {bookComposite.netCollectionRate}%, to a volume you set. It is arithmetic. It is not a projection for a practice.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-center relative z-10">
        {/* Controls */}
        <div className="space-y-6 bg-white/[0.03] p-6 rounded-md border border-white/10">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="monthly-charges-input" className="text-xs font-mono uppercase text-white/70">
                Estimated Monthly Billing
              </label>
              <span className="font-mono text-goldlight text-base font-semibold">
                ${monthlyCharges.toLocaleString()} / mo
              </span>
            </div>
            <input
              id="monthly-charges-input"
              type="range"
              min="20000"
              max="1000000"
              step="10000"
              value={monthlyCharges}
              onChange={(e) => setMonthlyCharges(Number(e.target.value))}
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-goldlight"
            />
            <div className="flex justify-between text-[10px] font-mono text-white/40 mt-1">
              <span>$20,000</span>
              <span>$500,000</span>
              <span>$1,000,000+</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="collection-rate-input" className="text-xs font-mono uppercase text-white/70">
                Current Net Collection Rate
              </label>
              <span className="font-mono text-goldlight text-base font-semibold">
                {currentCollectionRate}%
              </span>
            </div>
            <input
              id="collection-rate-input"
              type="range"
              min="70"
              max="95"
              step="1"
              value={currentCollectionRate}
              onChange={(e) => setCurrentCollectionRate(Number(e.target.value))}
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-goldlight"
            />
            <div className="flex justify-between text-[10px] font-mono text-white/40 mt-1">
              <span>70% (Severe Denials)</span>
              <span>85% (Industry Avg)</span>
              <span>95% (Good)</span>
            </div>
          </div>
        </div>

        {/* Results Card */}
        <div className="bg-paper dark:bg-white/[0.05] text-ink dark:text-paper p-8 rounded-md border-2 border-gold flex flex-col justify-between shadow-xl">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-golddark dark:text-goldlight font-semibold block mb-1">
              Difference at the book rate
            </span>
            <div className="font-mono text-4xl sm:text-5xl font-bold text-ink dark:text-white tracking-tight my-2">
              +${Math.round(annualRevenueGain).toLocaleString()}
            </div>
            <p className="text-stone dark:text-stone/80 text-xs font-mono mb-6">
              (${Math.round(monthlyRevenueGain).toLocaleString()} / month, if the book rate applied)
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t hairline text-xs text-stone dark:text-stone/90">
            <div className="flex items-center justify-between">
              <span>Current Annual Collections:</span>
              <span className="font-mono font-semibold text-ink dark:text-paper">
                ${Math.round(currentMonthlyCollected * 12).toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>At the book rate ({bookComposite.netCollectionRate}%):</span>
              <span className="font-mono font-semibold text-golddark dark:text-goldlight">
                ${Math.round(primeCoreMonthlyCollected * 12).toLocaleString()}
              </span>
            </div>

            <Link
              href="/contact"
              className="btn-gold btn-gold-lg w-full mt-4 py-3.5 rounded-sm font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <span>Request the 90-day review &rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
