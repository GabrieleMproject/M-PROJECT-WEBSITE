import React from 'react';
import { Plus } from 'lucide-react';

export default function FaqAccordion({
  items,
  id = 'faq',
  eyebrow = 'DOMANDE FREQUENTI',
  title = 'Risposte chiare su metodo, tempi e garanzie',
}) {
  return (
    <section id={id} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
      <div className="mb-8 space-y-2">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
          {eyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">{title}</h2>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <details
            key={item.q}
            className="group bg-white border border-slate-200 hover:border-slate-300 rounded-xl transition-colors"
          >
            <summary className="min-h-[56px] px-5 py-4 cursor-pointer list-none flex items-center justify-between gap-4 font-bold text-[#0F172A] text-base select-none">
              <span>{item.q}</span>
              <span className="w-7 h-7 rounded-md bg-slate-100 border border-slate-200 text-[#16375A] flex items-center justify-center shrink-0 transition-transform duration-200 group-open:rotate-45 group-open:bg-[#16375A] group-open:text-white group-open:border-[#16375A]">
                <Plus className="w-4 h-4" strokeWidth={2} />
              </span>
            </summary>
            <div className="px-5 pb-5 pt-1 text-sm sm:text-base text-[#475569] leading-relaxed border-t border-slate-100">
              {item.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
