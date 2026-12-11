import React from 'react';
import { Check, Minus } from 'lucide-react';
import { COMPARISON_ROWS } from '../data/engineeringData';

export default function ComparisonTable({
  rows = COMPARISON_ROWS,
  eyebrow = 'CONFRONTO ARCHITETTURALE',
  title = 'Approccio standard vs Ingegneria M Project S.r.l.',
  subtitle = 'Perché progettare software operativi con logica deterministica, controllo umano e standard aperti protegge i margini nel tempo.',
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mb-10 space-y-2.5">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
          {eyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A]">
          {title}
        </h2>
        <p className="text-base text-[#475569] leading-relaxed">{subtitle}</p>
      </div>

      {/* Mobile Stacked Cards (<768px) */}
      <div className="md:hidden space-y-4">
        {rows.map((row) => (
          <div
            key={row.criterion}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden"
          >
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
              <h3 className="text-sm font-bold text-[#0F172A]">{row.criterion}</h3>
            </div>
            <div className="p-4 space-y-3.5">
              <div className="space-y-1">
                <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Approccio Tradizionale / AI Opaca
                </span>
                <p className="text-sm text-[#475569] leading-relaxed">{row.standard}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 space-y-1">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#16375A]">
                  <Check className="w-3.5 h-3.5 text-[#2563EB]" strokeWidth={2.5} />
                  <span>Architettura M Project S.r.l.</span>
                </span>
                <p className="text-sm font-medium text-[#0F172A] leading-relaxed">{row.mproject}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Semantic Table (>=768px) */}
      <div className="hidden md:block bg-white border border-slate-200 rounded-xl overflow-hidden">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200">
              <th
                scope="col"
                className="w-[24%] px-6 py-4 bg-slate-50 font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Criterio Ingegneristico
              </th>
              <th
                scope="col"
                className="w-[36%] px-6 py-4 bg-slate-50 font-mono text-xs font-semibold uppercase tracking-wider text-[#64748B]"
              >
                Approccio Tradizionale / AI Opaca
              </th>
              <th
                scope="col"
                className="w-[40%] px-6 py-4 bg-[#16375A] font-mono text-xs font-semibold uppercase tracking-wider text-white"
              >
                Architettura M Project S.r.l.
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {rows.map((row) => (
              <tr key={row.criterion} className="align-top">
                <th scope="row" className="px-6 py-5 text-sm font-bold text-[#0F172A]">
                  {row.criterion}
                </th>
                <td className="px-6 py-5 text-sm text-[#475569] leading-relaxed">
                  <div className="flex items-start gap-2.5">
                    <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" strokeWidth={2} />
                    <span>{row.standard}</span>
                  </div>
                </td>
                <td className="px-6 py-5 text-sm font-medium text-[#0F172A] bg-[#EFF6FF]/45 leading-relaxed">
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{row.mproject}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
