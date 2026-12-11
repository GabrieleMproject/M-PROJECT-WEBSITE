import React from 'react';
import { PROCESS_STEPS } from '../data/engineeringData';

export default function ProcessTimeline({
  steps = PROCESS_STEPS,
  eyebrow = 'ROADMAP OPERATIVA',
  title = 'Fasi chiare e rilasci progressivi, senza listini opachi',
  subtitle = 'Ogni progetto segue uno schema trasparente a tappe verificabili, evitando migrazioni affrettate e promesse irrealistiche.',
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

      <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {steps.map((item) => (
          <li
            key={item.step}
            className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#16375A] text-white font-mono text-xs font-bold">
                  {item.step}
                </span>
                <span className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 text-[#475569] border border-slate-200">
                  {item.duration}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] mb-2 leading-snug">{item.title}</h3>
              <p className="text-sm text-[#475569] leading-relaxed">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
