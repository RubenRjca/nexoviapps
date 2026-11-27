import React, { useState } from 'react';
import {
  Check,
  Lock,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Info,
  ArrowRight,
  Zap,
  Globe,
} from 'lucide-react';
import { PLANS, COMPARISON_TABLE_ROWS, BRAND_CONFIG } from '../config/plans.js';

export default function PlansSection({ selectedPlan, onSelectPlan }) {
  const [showTable, setShowTable] = useState(false);

  const handleChoose = (planId) => {
    onSelectPlan(planId, { fromPlanCard: true });
    const target = document.getElementById('onboarding');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="planes" className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[460px] rounded-full bg-gradient-to-tr from-[#A855F7]/18 via-[#A855F7]/8 to-[#FACC15]/12 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#FACC15]">
            Planes Transparentes
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.7rem] text-white tracking-tight">
            Elige el plan ideal para tu{' '}
            <span className="nx-text-gradient">tienda virtual</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Todos los planes incluyen Web App instalable (PWA), diseño 100% autoadaptable para 5 pantallas, portal de carga segura y Guía PDF. En{' '}
            <strong className="text-[#FACC15]">Escala VIP</strong> incluimos tu{' '}
            <strong className="text-white">dominio propio (.com) el 1er año</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PLANS.map((plan) => {
            const isPopular = plan.popular;
            const isSelected = selectedPlan === plan.id;
            const isVip = plan.hasCustomDomain;

            return (
              <div
                key={plan.id}
                className={`relative rounded-[1.25rem] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? 'nx-card-featured lg:-mt-4 lg:mb-4 ring-1 ring-purple-400/40'
                    : 'nx-card nx-card-hover'
                } ${
                  isSelected && !isPopular
                    ? 'border-[#FACC15]/55 shadow-[0_0_28px_-8px_rgba(250,204,21,0.3)]'
                    : ''
                }`}
              >
                {isPopular && (
                  <div className="nx-ribbon-wrapper" aria-label="Plan más popular">
                    <div className="nx-ribbon">Más Popular</div>
                  </div>
                )}

                <div>
                  <div className="pr-16">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-3 ${
                        isPopular
                          ? 'bg-purple-500/20 text-[#C084FC] border border-purple-400/35'
                          : isVip
                            ? 'bg-yellow-400/15 text-[#FACC15] border border-yellow-400/35'
                            : 'bg-white/[0.05] text-slate-300 border border-white/10'
                      }`}
                    >
                      {(isPopular || isVip) && (
                        <Sparkles className="w-3 h-3 text-[#FACC15]" />
                      )}
                      {plan.badge}
                    </span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                      {plan.name}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-400 mt-2.5 leading-relaxed min-h-[44px]">
                    {plan.clientType}
                  </p>

                  <div className="mt-6 p-4 rounded-2xl bg-[#060B19]/75 border border-white/[0.08] space-y-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Implementación inicial
                      </p>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                          {plan.setupPrice}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">
                          {plan.setupUnit}
                        </span>
                      </div>
                    </div>
                    <div className="pt-2.5 border-t border-white/[0.07] flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-400">
                        Mantenimiento mensual
                      </span>
                      <span className="text-sm font-bold text-[#FACC15]">
                        {plan.monthlyPrice}{' '}
                        <span className="text-[11px] font-normal text-slate-400">
                          {plan.monthlyUnit}
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* Dominio + Cupo del Portal */}
                  <div className="mt-4 space-y-2.5">
                    <div
                      className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs ${
                        isVip
                          ? 'bg-yellow-400/12 border-yellow-400/40 text-[#FACC15]'
                          : 'bg-white/[0.03] border-white/10 text-slate-300'
                      }`}
                    >
                      <Globe
                        className={`w-4 h-4 shrink-0 ${
                          isVip ? 'text-[#FACC15]' : 'text-[#C084FC]'
                        }`}
                      />
                      <span className="font-semibold leading-snug">
                        {plan.domainShortLabel}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-purple-500/10 border border-purple-400/25 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-purple-200">
                        <Zap className="w-3.5 h-3.5 text-[#FACC15]" />
                        Cupo Portal
                      </span>
                      <span className="font-bold text-white">
                        {plan.dailyLimit}/día · máx. {plan.monthlyLimit}/mes
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      Qué incluye:
                    </p>
                    <ul className="space-y-2.5">
                      {plan.included.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-slate-200 leading-snug"
                        >
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              isPopular || isVip
                                ? 'bg-[#FACC15]/20 text-[#FACC15]'
                                : 'bg-purple-500/20 text-[#C084FC]'
                            }`}
                          >
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {plan.lockedPreview.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-white/[0.07] space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Se desbloquea al subir de plan:
                      </p>
                      <ul className="space-y-2">
                        {plan.lockedPreview.map((lockedItem) => (
                          <li
                            key={lockedItem}
                            className="flex items-start gap-2 text-xs text-slate-400"
                          >
                            <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                            <span>{lockedItem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => handleChoose(plan.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full text-sm font-bold transition-all ${
                      isPopular
                        ? 'nx-btn-primary'
                        : 'nx-btn-secondary hover:border-[#FACC15]/55'
                    }`}
                  >
                    <span>
                      {isSelected
                        ? `Continuar con ${plan.shortName}`
                        : plan.ctaLabel}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={() => setShowTable((prev) => !prev)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-purple-400/40 text-xs sm:text-sm font-semibold text-slate-200 transition-colors"
          >
            <span>
              {showTable
                ? 'Ocultar tabla comparativa completa'
                : 'Ver tabla comparativa completa de los 3 planes'}
            </span>
            {showTable ? (
              <ChevronUp className="w-4 h-4 text-[#FACC15]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#FACC15]" />
            )}
          </button>

          {showTable && (
            <div className="w-full nx-card rounded-2xl overflow-hidden border-purple-500/20">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[720px]">
                  <thead>
                    <tr className="bg-white/[0.04] border-b border-white/[0.08]">
                      <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-slate-400 w-[25%]">
                        Característica
                      </th>
                      {PLANS.map((plan) => (
                        <th
                          key={plan.id}
                          className={`py-4 px-5 text-sm font-display font-bold ${
                            plan.popular
                              ? 'text-[#FACC15] bg-purple-500/[0.08]'
                              : 'text-white'
                          }`}
                        >
                          {plan.name}
                          {plan.popular && (
                            <span className="ml-2 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FACC15] text-[#060B19] font-extrabold">
                              Popular
                            </span>
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm">
                    {COMPARISON_TABLE_ROWS.map((row) => (
                      <tr key={row.label} className="hover:bg-white/[0.02]">
                        <td className="py-3.5 px-5 font-semibold text-slate-300">
                          {row.label}
                        </td>
                        {PLANS.map((plan) => (
                          <td
                            key={plan.id}
                            className={`py-3.5 px-5 text-slate-300 ${
                              plan.popular
                                ? 'bg-purple-500/[0.05] text-white'
                                : ''
                            } ${
                              row.key === 'domainIncluded' && plan.hasCustomDomain
                                ? 'text-[#FACC15] font-semibold'
                                : ''
                            }`}
                          >
                            {row.render
                              ? row.render(plan)
                              : `${plan[row.key]}${row.suffix || ''}`}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <p className="inline-flex items-center gap-2 text-xs text-slate-400 text-center max-w-2xl px-4">
            <Info className="w-4 h-4 text-purple-400 shrink-0" />
            <span>{BRAND_CONFIG.pricingDisclaimer}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
