import React from 'react';
import { XCircle, CheckCircle2, ShieldAlert, Cpu, Layers } from 'lucide-react';
import { COMPARISON_ROWS } from '../config/plans.js';

export default function ComparisonSection() {
  return (
    <section id="comparativa" className="relative py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-[#A855F7]/10 blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#C084FC]">
            Propuesta de Valor Real
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.6rem] text-white tracking-tight">
            Nexovia Apps{' '}
            <span className="nx-text-gradient">vs. Hacerlo solo con IA</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Armar una tienda por tu cuenta con IA o plantillas genéricas suele
            terminar en integraciones rotas, fallas de seguridad y semanas
            perdidas. Con Nexovia Apps recibes una tienda real probada para
            dedicarte a vender.
          </p>
        </div>

        {/* Structured Comparison Grid */}
        <div className="nx-card rounded-3xl overflow-hidden border-purple-500/25">
          {/* Desktop Column Headers */}
          <div className="hidden md:grid md:grid-cols-12 bg-white/[0.03] border-b border-white/[0.08] px-6 py-4 text-xs font-bold uppercase tracking-wider">
            <div className="col-span-3 text-slate-400">Aspecto clave</div>
            <div className="col-span-4 text-rose-300/90 flex items-center gap-2">
              <XCircle className="w-4 h-4 text-rose-400" />
              Hacerlo solo con IA / Plantillas
            </div>
            <div className="col-span-5 text-[#FACC15] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#FACC15]" />
              Con Nexovia Apps (Base probada)
            </div>
          </div>

          <div className="divide-y divide-white/[0.06]">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.dimension}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 px-5 py-5 sm:px-6 sm:py-6 hover:bg-white/[0.02] transition-colors items-start"
              >
                <div className="md:col-span-3">
                  <span className="font-display font-bold text-white text-sm sm:text-base">
                    {row.dimension}
                  </span>
                </div>

                {/* DIY AI side */}
                <div className="md:col-span-4 flex items-start gap-2.5 rounded-xl bg-rose-500/[0.05] border border-rose-500/15 p-3.5 md:bg-transparent md:border-0 md:p-0">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="md:hidden text-[11px] font-bold uppercase tracking-wider text-rose-300 mb-1">
                      Solo con IA / Plantillas
                    </p>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {row.diyAi}
                    </p>
                  </div>
                </div>

                {/* Nexovia side */}
                <div className="md:col-span-5 flex items-start gap-2.5 rounded-xl bg-purple-500/[0.09] border border-purple-400/25 p-3.5 md:p-3.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
                  <div>
                    <p className="md:hidden text-[11px] font-bold uppercase tracking-wider text-[#FACC15] mb-1">
                      Con Nexovia Apps
                    </p>
                    <p className="text-sm text-slate-100 font-medium leading-relaxed">
                      {row.nexovia}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Business Model + Anti-Overload Operational Rule Cards */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="nx-card rounded-2xl p-6 border-purple-500/20">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-[#C084FC]">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-purple-300">
                  Pago Único
                </p>
                <h3 className="font-display font-bold text-white text-base">
                  Implementación Inicial
                </h3>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Montaje sobre arquitectura probada, personalización con tu marca,
              configuración de contacto/redes, conexión o asesoría con
              distribuidor, carga inicial y{' '}
              <strong className="text-slate-200">Guía PDF práctica</strong>.
            </p>
          </div>

          <div className="nx-card rounded-2xl p-6 border-yellow-400/20">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-yellow-400/15 border border-yellow-400/30 flex items-center justify-center text-[#FACC15]">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FACC15]">
                  Recurrente
                </p>
                <h3 className="font-display font-bold text-white text-base">
                  Mantenimiento Mensual
                </h3>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Estabilidad técnica continua, soporte controlado según tu plan,
              acceso activo al portal de carga con enriquecimiento comercial y
              continuidad operativa sin sorpresas.
            </p>
          </div>

          <div className="nx-card rounded-2xl p-6 border-purple-400/25">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-yellow-400/20 border border-purple-400/30 flex items-center justify-center text-white">
                <ShieldAlert className="w-5 h-5 text-[#FACC15]" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Operación Sostenible
                </p>
                <h3 className="font-display font-bold text-white text-base">
                  Cupos Claros = Calidad Garantizada
                </h3>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Cada plan define cupos diarios y mensuales claros y desbloquea
              módulos según tu etapa. Eso evita saturaciones, mantiene la tienda
              rápida y asegura soporte real cuando lo necesitas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
