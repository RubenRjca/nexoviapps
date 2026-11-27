import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../config/plans.js';
import { MEDIA } from '../config/mediaManifest.js';

export default function HowItWorksSection() {
  return (
    <section id="como-funciona" className="relative py-20 sm:py-28 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#A855F7]/12 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Steps Flow */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#FACC15]">
                Proceso Claro de Inicio a Venta
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.6rem] text-white tracking-tight leading-tight">
                Cómo lanzamos tu tienda{' '}
                <span className="nx-text-gradient">paso a paso</span>
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                Un flujo estructurado y transparente para pasar de tu idea o
                catálogo a una tienda virtual Web App (PWA) lista para recibir
                pedidos en Venezuela.
              </p>
            </div>

            <div className="space-y-4 relative">
              {HOW_IT_WORKS_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className="nx-card nx-card-hover rounded-2xl p-5 flex items-start gap-4 relative"
                >
                  <div
                    className={`w-11 h-11 rounded-xl shrink-0 flex items-center justify-center font-display font-bold text-sm border ${
                      idx % 2 === 0
                        ? 'bg-purple-500/15 border-purple-400/40 text-[#C084FC]'
                        : 'bg-yellow-400/15 border-yellow-400/40 text-[#FACC15]'
                    }`}
                  >
                    {item.step}
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display font-bold text-white text-base sm:text-lg">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-300 pt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FACC15]" />
                      {item.highlight}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <a
                href="#onboarding"
                className="nx-btn-primary inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold"
              >
                <span>Completar mi Onboarding</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Bespoke 3D Isometric Infrastructure Visual */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative w-full max-w-[520px]">
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full bg-gradient-to-tr from-[#A855F7]/25 via-transparent to-[#FACC15]/15 blur-[80px]"
              />
              <img
                src={MEDIA.isometricInfra}
                alt="Arquitectura isométrica de Nexovia Apps conectando distribuidor dropshipping con dispositivos PWA"
                className="w-full h-auto object-contain nx-visual-blend relative z-10 select-none"
                loading="lazy"
              />
            </div>

            {/* Clean Architectural Legend */}
            <div className="w-full max-w-[520px] mt-4 grid grid-cols-3 gap-2.5 text-center">
              <div className="nx-card rounded-xl px-3 py-3 border-yellow-400/20">
                <p className="text-[11px] font-bold text-[#FACC15] uppercase tracking-wider">
                  Proveedor VE
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Dropanas / Dropi
                </p>
              </div>
              <div className="nx-card rounded-xl px-3 py-3 border-purple-400/35">
                <p className="text-[11px] font-bold text-[#C084FC] uppercase tracking-wider">
                  Instancia Aislada
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Motor + IA Comercial
                </p>
              </div>
              <div className="nx-card rounded-xl px-3 py-3 border-purple-500/20">
                <p className="text-[11px] font-bold text-white uppercase tracking-wider">
                  Tu Web App
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Móvil, PC y Smart TV
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
