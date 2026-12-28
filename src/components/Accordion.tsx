"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export function Accordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer group"
            >
              <span className="font-display text-xl sm:text-2xl text-ink group-hover:text-crimson transition-colors">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-soft shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-crimson" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-6 pr-8 text-soft text-[17px] leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
