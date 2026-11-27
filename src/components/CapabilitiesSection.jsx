import React from 'react';
import {
  Smartphone,
  MonitorSmartphone,
  Sparkles,
  BookOpenCheck,
  Tablet,
  Laptop,
  Monitor,
  Tv,
} from 'lucide-react';
import { CAPABILITIES } from '../config/plans.js';

const ICON_MAP = {
  Smartphone,
  MonitorSmartphone,
  Sparkles,
  BookOpenCheck,
};

const SCREEN_TARGETS = [
  { label: 'Celular', icon: Smartphone },
  { label: 'Tablet', icon: Tablet },
  { label: 'Laptop', icon: Laptop },
  { label: 'PC Escritorio', icon: Monitor },
  { label: 'Smart TV', icon: Tv },
];

export default function CapabilitiesSection() {
  return (
    <section id="capacidades" className="relative py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header (Style Reference Pattern) */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#FACC15]">
            Capacidades Clave
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.6rem] text-white tracking-tight">
            ¿Por qué elegir{' '}
            <span className="nx-text-gradient">Nexovia Apps</span>?
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            No entregamos una plantilla suelta: entregamos una plataforma Web App
            (PWA) moderna, autoadaptable y lista para vender con control operativo
            desde el primer día.
          </p>
        </div>

        {/* 4 Structured Dark-Tech Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {CAPABILITIES.map((cap) => {
            const Icon = ICON_MAP[cap.icon] || Sparkles;
            const isGold = cap.accent === 'gold';

            return (
              <article
                key={cap.id}
                className="nx-card nx-card-hover rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group"
              >
                {/* Top Subtle Border Glow on Hover */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity ${
                    isGold
                      ? 'bg-gradient-to-r from-transparent via-[#FACC15] to-transparent'
                      : 'bg-gradient-to-r from-transparent via-[#A855F7] to-transparent'
                  }`}
                />

                <div>
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 border ${
                      isGold
                        ? 'bg-yellow-400/10 border-yellow-400/30 text-[#FACC15] shadow-[0_0_24px_-6px_rgba(250,204,21,0.45)]'
                        : 'bg-purple-500/15 border-purple-400/35 text-[#C084FC] shadow-[0_0_24px_-6px_rgba(168,85,247,0.5)]'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-display font-bold text-lg text-white mb-2.5 leading-snug">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {cap.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06]">
                  <span
                    className={`inline-flex items-center text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      isGold
                        ? 'bg-yellow-400/10 text-[#FACC15]'
                        : 'bg-purple-500/15 text-purple-300'
                    }`}
                  >
                    {cap.badge}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Multi-Device Adaptability Strip */}
        <div className="mt-10 nx-card rounded-2xl px-5 py-4 sm:px-7 sm:py-5 flex flex-col md:flex-row items-center justify-between gap-4 border-purple-500/20">
          <div className="text-center md:text-left">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C084FC]">
              Diseño 100% Autoadaptable
            </p>
            <p className="text-sm text-slate-300 mt-0.5">
              Una sola tienda instalable que se ajusta automáticamente a cada
              pantalla de tus compradores:
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {SCREEN_TARGETS.map(({ label, icon: ScreenIcon }) => (
              <div
                key={label}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-semibold text-slate-200"
              >
                <ScreenIcon className="w-3.5 h-3.5 text-[#FACC15]" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
