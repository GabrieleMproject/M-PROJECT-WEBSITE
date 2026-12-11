import React from 'react';
import { Plus } from 'lucide-react';

export default function FaqAccordion({
  items = [],
  id = 'faq',
  eyebrow = 'Domande frequenti',
  title = 'Risposte essenziali',
}) {
  if (!items || items.length === 0) return null;

  return (
    <section id={id} className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 scroll-mt-28">
      <div className="mb-10 sm:mb-12 space-y-2.5">
        {eyebrow && (
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#16375A]/75">
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-[#0F172A] leading-tight">
          {title}
        </h2>
      </div>

      <div className="divide-y divide-[#E6EAF0] border-y border-[#E6EAF0]">
        {items.map((item) => (
          <details key={item.q} className="group">
            <summary className="py-6 cursor-pointer list-none flex items-center justify-between gap-6 text-left font-medium text-[#0F172A] text-base sm:text-lg leading-snug select-none transition-colors hover:text-[#16375A]">
              <span>{item.q}</span>
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full border border-[#DCE4EE] bg-white text-[#16375A] flex items-center justify-center shrink-0 transition-all duration-200 group-open:rotate-45 group-open:bg-[#16375A] group-open:text-white group-open:border-[#16375A]"
              >
                <Plus className="w-4 h-4" strokeWidth={1.75} />
              </span>
            </summary>
            <div className="pb-6 pr-10 text-sm sm:text-base text-[#475569] leading-[1.72]">
              {item.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
