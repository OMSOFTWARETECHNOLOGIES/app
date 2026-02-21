'use client';

import { useState } from 'react';

export function FAQAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={item.question} className="rounded-xl border border-slate-200 bg-white">
          <button
            className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold text-secondary"
            onClick={() => setOpen(open === index ? null : index)}
          >
            {item.question}
            <span>{open === index ? '-' : '+'}</span>
          </button>
          {open === index && <p className="px-5 pb-4 text-sm text-slate-600">{item.answer}</p>}
        </div>
      ))}
    </div>
  );
}
