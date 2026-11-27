import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../config/plans.js';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative py-20 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#C084FC]">
            Dudas Frecuentes
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Preguntas{' '}
            <span className="nx-text-gradient">Frecuentes</span>
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Respuestas directas sobre cómo funciona el montaje, el dropshipping
            en Venezuela, los cupos del portal y tu Web App instalable.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`nx-card rounded-2xl transition-all ${
                  isOpen
                    ? 'border-purple-400/45 shadow-[0_0_28px_-12px_rgba(168,85,247,0.45)]'
                    : 'border-white/[0.08]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="flex items-center gap-3 font-display font-bold text-sm sm:text-base text-white">
                    <HelpCircle
                      className={`w-4 h-4 shrink-0 ${
                        isOpen ? 'text-[#FACC15]' : 'text-[#A855F7]'
                      }`}
                    />
                    <span>{item.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#FACC15]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-0 pl-12 sm:pl-[3.25rem]">
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
