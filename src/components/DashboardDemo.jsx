import React, { useMemo, useState } from 'react';
import {
  UploadCloud,
  Smartphone,
  FileText,
  Link2,
  Palette,
  ShieldCheck,
  Globe,
  Lock,
  Unlock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Tablet,
  Laptop,
  Monitor,
  Tv,
  ArrowUpRight,
} from 'lucide-react';
import { PLANS } from '../config/plans.js';
import { MEDIA } from '../config/mediaManifest.js';
import {
  PLAN_DEMO_STATE,
  PORTAL_MODULES,
  SAMPLE_PRODUCT_PRESETS,
  DEVICE_PREVIEWS,
  generateCommercialEnrichment,
} from '../data/dashboardDemoData.js';
import { sanitizeDomainInput, validateDomain } from '../utils/domainValidator.js';

const MODULE_ICONS = {
  UploadCloud,
  Smartphone,
  FileText,
  Link2,
  Globe,
  Palette,
  ShieldCheck,
};

const DEVICE_ICONS = {
  mobile: Smartphone,
  tablet: Tablet,
  laptop: Laptop,
  desktop: Monitor,
  tv: Tv,
};

export default function DashboardDemo({ selectedPlan, onSelectPlan }) {
  const [activePlanId, setActivePlanId] = useState(selectedPlan || 'dropshipping-pro');

  React.useEffect(() => {
    if (selectedPlan) setActivePlanId(selectedPlan);
  }, [selectedPlan]);

  const [usageByPlan, setUsageByPlan] = useState(() => ({
    nicho: {
      daily: PLAN_DEMO_STATE.nicho.initialDailyUsed,
      monthly: PLAN_DEMO_STATE.nicho.initialMonthlyUsed,
    },
    'dropshipping-pro': {
      daily: PLAN_DEMO_STATE['dropshipping-pro'].initialDailyUsed,
      monthly: PLAN_DEMO_STATE['dropshipping-pro'].initialMonthlyUsed,
    },
    'escala-vip': {
      daily: PLAN_DEMO_STATE['escala-vip'].initialDailyUsed,
      monthly: PLAN_DEMO_STATE['escala-vip'].initialMonthlyUsed,
    },
  }));

  const [productInput, setProductInput] = useState(SAMPLE_PRODUCT_PRESETS[0]);
  const [publishedCard, setPublishedCard] = useState(() =>
    generateCommercialEnrichment(SAMPLE_PRODUCT_PRESETS[0])
  );
  const [quotaNotice, setQuotaNotice] = useState('');
  const [activeDevice, setActiveDevice] = useState('mobile');

  // Estado del módulo interactivo "Dominio Personalizado" (VIP)
  const [domainValue, setDomainValue] = useState('');
  const [domainCleanedNotice, setDomainCleanedNotice] = useState(false);
  const [domainError, setDomainError] = useState('');
  const [confirmedDomain, setConfirmedDomain] = useState(null);

  const currentPlan = useMemo(
    () => PLANS.find((p) => p.id === activePlanId) || PLANS[1],
    [activePlanId]
  );
  const planMeta = PLAN_DEMO_STATE[currentPlan.id];
  const currentUsage = usageByPlan[currentPlan.id];
  const dailyPct = Math.min(100, Math.round((currentUsage.daily / currentPlan.dailyLimit) * 100));
  const monthlyPct = Math.min(
    100,
    Math.round((currentUsage.monthly / currentPlan.monthlyLimit) * 100)
  );
  const isDailyFull = currentUsage.daily >= currentPlan.dailyLimit;
  const isDomainUnlocked = currentPlan.hasCustomDomain;

  const liveDomainCheck = useMemo(() => {
    if (!domainValue) return null;
    return validateDomain(domainValue);
  }, [domainValue]);

  const handlePlanSwitch = (planId) => {
    setActivePlanId(planId);
    setQuotaNotice('');
    setDomainError('');
  };

  const handleDomainChange = (raw) => {
    const { cleaned, wasSanitized } = sanitizeDomainInput(raw);
    setDomainValue(cleaned);
    setDomainCleanedNotice(wasSanitized);
    setDomainError('');
    if (confirmedDomain && confirmedDomain.domain !== cleaned) {
      setConfirmedDomain(null);
    }
  };

  const handleConfirmDomain = (e) => {
    e.preventDefault();
    const result = validateDomain(domainValue);
    if (!result.valid) {
      setDomainError(result.message);
      setConfirmedDomain(null);
      return;
    }
    setDomainError('');
    setConfirmedDomain(result);
  };

  const handleSimulatePublish = (e) => {
    e.preventDefault();
    if (currentUsage.daily >= currentPlan.dailyLimit) {
      setQuotaNotice(
        `Has alcanzado el cupo diario de ${currentPlan.dailyLimit} producto(s) en ${currentPlan.shortName}. Puedes probar un plan superior o reiniciar esta simulación.`
      );
      return;
    }
    setPublishedCard(generateCommercialEnrichment(productInput));
    setUsageByPlan((prev) => ({
      ...prev,
      [currentPlan.id]: {
        daily: prev[currentPlan.id].daily + 1,
        monthly: prev[currentPlan.id].monthly + 1,
      },
    }));
    setQuotaNotice('');
  };

  const handleResetDemo = () => {
    setUsageByPlan((prev) => ({
      ...prev,
      [currentPlan.id]: {
        daily: PLAN_DEMO_STATE[currentPlan.id].initialDailyUsed,
        monthly: PLAN_DEMO_STATE[currentPlan.id].initialMonthlyUsed,
      },
    }));
    setQuotaNotice('');
  };

  return (
    <section id="demo-dashboard" className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-1/4 w-[480px] h-[480px] rounded-full bg-[#A855F7]/12 blur-[140px]"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#C084FC]">
            Vista Previa Interactiva
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.6rem] text-white tracking-tight">
            Así se ve tu <span className="nx-text-gradient">Portal del Cliente</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Cambia de plan para probar los cupos diarios/mensuales, el enriquecimiento comercial inteligente y el módulo de{' '}
            <strong className="text-[#FACC15]">Dominio Personalizado</strong> (bloqueado en Nicho/Pro y activo en Escala VIP).
          </p>
        </div>

        <div className="nx-card rounded-3xl border-purple-500/30 overflow-hidden shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)]">
          {/* Barra superior del Dashboard */}
          <div className="bg-[#091126] border-b border-white/[0.08] px-5 py-4 sm:px-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#060B19] border border-purple-400/30 p-1.5 flex items-center justify-center">
                <img
                  src={MEDIA.isotipo}
                  alt="Portal Nexovia Apps"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-display font-bold text-sm sm:text-base text-white">
                    Nexovia Client Portal
                  </p>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Demo Activa
                  </span>
                </div>
                <p className="text-xs text-slate-400">{planMeta.activeStoreStatus}</p>
              </div>
            </div>

            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#060B19] border border-white/[0.08]"
              role="tablist"
              aria-label="Simular plan en el Dashboard"
            >
              {PLANS.map((plan) => {
                const active = plan.id === activePlanId;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handlePlanSwitch(plan.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      active
                        ? 'bg-gradient-to-r from-[#9333EA] to-[#A855F7] text-white shadow-[0_0_20px_-4px_rgba(168,85,247,0.7)]'
                        : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {plan.shortName}
                    {plan.popular && <span className="ml-1.5 text-[#FACC15]">★</span>}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-5 sm:p-7 lg:p-8 space-y-8">
            {/* Indicadores de cupo y estado */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-[#060B19]/80 border border-white/[0.08] p-4 sm:p-5">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-slate-400 font-medium">Cupo diario de carga</span>
                  <span
                    className={`font-bold ${
                      isDailyFull ? 'text-amber-300' : 'text-[#FACC15]'
                    }`}
                  >
                    {currentUsage.daily} / {currentPlan.dailyLimit} hoy
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isDailyFull
                        ? 'bg-gradient-to-r from-amber-500 to-rose-500'
                        : 'bg-gradient-to-r from-[#A855F7] to-[#FACC15]'
                    }`}
                    style={{ width: `${dailyPct}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-2">
                  {isDailyFull
                    ? 'Límite diario alcanzado — se reinicia automáticamente mañana.'
                    : `Te quedan ${
                        currentPlan.dailyLimit - currentUsage.daily
                      } carga(s) disponible(s) hoy.`}
                </p>
              </div>

              <div className="rounded-2xl bg-[#060B19]/80 border border-white/[0.08] p-4 sm:p-5">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-slate-400 font-medium">Cupo mensual acumulado</span>
                  <span className="font-bold text-[#C084FC]">
                    {currentUsage.monthly} / {currentPlan.monthlyLimit} mes
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#7E22CE] via-[#A855F7] to-[#C084FC] transition-all duration-500"
                    style={{ width: `${monthlyPct}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-2">
                  Control mensual activo para preservar rendimiento y soporte.
                </p>
              </div>

              <div className="rounded-2xl bg-[#060B19]/80 border border-white/[0.08] p-4 sm:p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-400">Proveedor</span>
                  <span className="font-semibold text-white text-right">
                    {planMeta.connectedProvider}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs pt-2.5 mt-2.5 border-t border-white/[0.06]">
                  <span className="text-slate-400">Dominio</span>
                  <span
                    className={`font-semibold text-right ${
                      isDomainUnlocked ? 'text-[#FACC15]' : 'text-slate-200'
                    }`}
                  >
                    {planMeta.domainMode}
                  </span>
                </div>
              </div>
            </div>

            {/* MÓDULO INTERACTIVO: DOMINIO PERSONALIZADO */}
            <div
              className={`rounded-2xl p-5 sm:p-6 border transition-all ${
                isDomainUnlocked
                  ? 'bg-gradient-to-r from-[#0A132F] via-[#121639] to-[#0B1228] border-yellow-400/40 shadow-[0_0_32px_-14px_rgba(250,204,21,0.35)]'
                  : 'bg-[#070D21]/85 border-white/10'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 ${
                      isDomainUnlocked
                        ? 'bg-yellow-400/15 border-yellow-400/40 text-[#FACC15]'
                        : 'bg-white/[0.04] border-white/10 text-slate-400'
                    }`}
                  >
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-white">
                      Dominio Personalizado
                    </h3>
                    <p className="text-xs text-slate-400">
                      {isDomainUnlocked
                        ? 'Dominio propio (.com) incluido el 1er año con validación automática y SSL.'
                        : `En ${currentPlan.shortName} operas con subdominio profesional incluido (${planMeta.defaultSubdomain}).`}
                    </p>
                  </div>
                </div>

                {isDomainUnlocked ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-400/35 self-start sm:self-auto">
                    <Unlock className="w-3.5 h-3.5" />
                    Activo en Escala VIP
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-500/15 text-[#FACC15] border border-amber-400/35 self-start sm:self-auto">
                    <Lock className="w-3.5 h-3.5" />
                    Disponible en Plan Escala VIP
                  </span>
                )}
              </div>

              {isDomainUnlocked ? (
                <form onSubmit={handleConfirmDomain} className="space-y-3">
                  <div className="rounded-xl bg-[#060B19]/80 border border-purple-400/25 px-3.5 py-2.5 text-xs text-slate-300 leading-relaxed">
                    <strong className="text-[#FACC15]">Ejemplo correcto:</strong>{' '}
                    <code className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono">
                      mitienda.com
                    </code>{' '}
                    <em className="text-slate-400">
                      (escribe solo el nombre y la extensión, sin{' '}
                      <code className="text-slate-200 font-mono">https://</code>, sin{' '}
                      <code className="text-slate-200 font-mono">www.</code> y sin espacios).
                    </em>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1 relative">
                      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500">
                        https://
                      </span>
                      <input
                        type="text"
                        inputMode="url"
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        value={domainValue}
                        onChange={(e) => handleDomainChange(e.target.value)}
                        placeholder="mitienda.com"
                        aria-label="Dominio personalizado"
                        className="w-full rounded-xl bg-[#060B19] border border-white/15 focus:border-[#FACC15]/70 focus:outline-none pl-[4.7rem] pr-4 py-3 text-sm text-white font-mono"
                      />
                    </div>
                    <button
                      type="submit"
                      className="nx-btn-primary inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold shrink-0"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Validar y Confirmar Dominio</span>
                    </button>
                  </div>

                  {domainCleanedNotice && domainValue && (
                    <p className="text-[11px] text-purple-300">
                      Limpieza automática aplicada: normalizamos a minúsculas y retiramos prefijos (`https://`, `www.`) o espacios.
                    </p>
                  )}

                  {domainError && (
                    <div className="flex items-start gap-2 rounded-xl bg-rose-500/10 border border-rose-400/35 px-3.5 py-2.5 text-xs text-rose-200">
                      <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span>{domainError}</span>
                    </div>
                  )}

                  {!domainError && liveDomainCheck?.valid && !confirmedDomain && (
                    <p className="text-xs text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{liveDomainCheck.message}</span>
                    </p>
                  )}

                  {confirmedDomain && (
                    <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/35 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 text-emerald-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>
                          Dominio confirmado:{' '}
                          <strong className="text-white font-mono">
                            https://{confirmedDomain.domain}
                          </strong>{' '}
                          · {confirmedDomain.isDotCom ? 'Incluido el 1er año en Escala VIP + SSL automático.' : `Extensión .${confirmedDomain.tld} lista para DNS y SSL.`}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmedDomain(null);
                          setDomainValue('');
                        }}
                        className="text-emerald-300 hover:text-white underline self-start sm:self-auto"
                      >
                        Probar otro
                      </button>
                    </div>
                  )}
                </form>
              ) : (
                <div className="rounded-xl bg-[#060B19]/75 border border-white/[0.07] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-slate-200 flex items-center gap-2">
                      <Lock className="w-3.5 h-3.5 text-[#FACC15]" />
                      <span>
                        Configuración de dominio propio bloqueada en {currentPlan.shortName}
                      </span>
                    </p>
                    <p className="text-xs text-slate-400">
                      Tu tienda igual sale en vivo con subdominio profesional de Nexovia Apps y puedes subir al{' '}
                      <strong className="text-slate-200">Plan Escala VIP</strong> cuando desees activar tu propio <code className="font-mono text-[#FACC15]">.com</code> gratis el 1er año.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handlePlanSwitch('escala-vip')}
                    className="nx-btn-secondary inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-[#FACC15] border-yellow-400/35 shrink-0"
                  >
                    <Unlock className="w-3.5 h-3.5" />
                    <span>Probar en Escala VIP</span>
                  </button>
                </div>
              )}
            </div>

            {/* Simulador de carga de producto + Enriquecimiento comercial */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 rounded-2xl bg-[#070D21] border border-purple-500/25 p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <UploadCloud className="w-5 h-5 text-[#C084FC]" />
                      <h3 className="font-display font-bold text-white text-base">
                        Simular Carga de Producto
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={handleResetDemo}
                      className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reiniciar
                    </button>
                  </div>

                  <div className="mb-4">
                    <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-2">
                      Ejemplos rápidos:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {SAMPLE_PRODUCT_PRESETS.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => {
                            setProductInput(preset);
                            setQuotaNotice('');
                          }}
                          className={`text-[11px] px-2.5 py-1 rounded-lg border transition-colors ${
                            productInput.name === preset.name
                              ? 'bg-purple-500/20 border-purple-400/50 text-white font-semibold'
                              : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {preset.name.split(' ').slice(0, 2).join(' ')}
                        </button>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleSimulatePublish} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        Título del producto
                      </label>
                      <input
                        type="text"
                        value={productInput.name}
                        onChange={(e) =>
                          setProductInput((p) => ({ ...p, name: e.target.value }))
                        }
                        className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/60 focus:outline-none px-3.5 py-2.5 text-sm text-white"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1">
                          Precio orientativo
                        </label>
                        <input
                          type="text"
                          value={productInput.price}
                          onChange={(e) =>
                            setProductInput((p) => ({ ...p, price: e.target.value }))
                          }
                          className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/60 focus:outline-none px-3.5 py-2.5 text-sm text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1">
                          Categoría
                        </label>
                        <input
                          type="text"
                          value={productInput.category}
                          onChange={(e) =>
                            setProductInput((p) => ({ ...p, category: e.target.value }))
                          }
                          className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/60 focus:outline-none px-3.5 py-2.5 text-sm text-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        Datos clave / notas rápidas
                      </label>
                      <textarea
                        rows={2}
                        value={productInput.notes}
                        onChange={(e) =>
                          setProductInput((p) => ({ ...p, notes: e.target.value }))
                        }
                        className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/60 focus:outline-none px-3.5 py-2 text-sm text-white resize-none"
                      />
                    </div>

                    {quotaNotice && (
                      <div className="rounded-xl bg-amber-500/10 border border-amber-400/35 p-3 text-xs text-amber-200 flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
                        <div className="space-y-1.5">
                          <p>{quotaNotice}</p>
                          {activePlanId !== 'escala-vip' && (
                            <button
                              type="button"
                              onClick={() =>
                                handlePlanSwitch(
                                  activePlanId === 'nicho'
                                    ? 'dropshipping-pro'
                                    : 'escala-vip'
                                )
                              }
                              className="font-bold text-[#FACC15] underline underline-offset-2"
                            >
                              Probar cupo en plan superior →
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="nx-btn-primary w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Procesar y Enriquecer Ficha Comercial</span>
                    </button>
                  </form>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-2xl bg-[#070D21] border border-yellow-400/20 p-5 sm:p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#FACC15]" />
                      <span className="text-xs font-bold uppercase tracking-wider text-[#FACC15]">
                        Enriquecimiento Comercial Inteligente
                      </span>
                    </div>
                    <div className="flex items-center gap-1 bg-[#060B19] p-1 rounded-xl border border-white/10">
                      {DEVICE_PREVIEWS.map((dev) => {
                        const DevIcon = DEVICE_ICONS[dev.id];
                        const isDevActive = activeDevice === dev.id;
                        return (
                          <button
                            key={dev.id}
                            type="button"
                            onClick={() => setActiveDevice(dev.id)}
                            title={`${dev.label} (${dev.ratio})`}
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                              isDevActive
                                ? 'bg-purple-500/25 text-white border border-purple-400/40'
                                : 'text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            <DevIcon className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">{dev.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div
                    className={`mx-auto rounded-2xl bg-[#060B19] border border-purple-500/25 p-4 sm:p-5 transition-all duration-300 ${
                      activeDevice === 'mobile'
                        ? 'max-w-[390px]'
                        : activeDevice === 'tablet'
                          ? 'max-w-[540px]'
                          : 'max-w-full'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-200">
                          {publishedCard.category} · Vista{' '}
                          {DEVICE_PREVIEWS.find((d) => d.id === activeDevice)?.label}
                        </span>
                        <h4 className="font-display font-bold text-base sm:text-lg text-white mt-2 leading-snug">
                          {publishedCard.headline}
                        </h4>
                      </div>
                      <span className="px-3 py-1.5 rounded-xl bg-yellow-400/15 border border-yellow-400/35 text-[#FACC15] font-display font-bold text-sm shrink-0">
                        {publishedCard.priceTag}
                      </span>
                    </div>

                    <div className="space-y-3 text-xs sm:text-sm">
                      <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#C084FC] mb-1">
                          ¿Para qué sirve?
                        </p>
                        <p className="text-slate-300 leading-relaxed">
                          {publishedCard.paraQueSirve}
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#FACC15] mb-1">
                          ¿Cómo mejora el día a día del comprador?
                        </p>
                        <p className="text-slate-300 leading-relaxed">
                          {publishedCard.comoMejoraTuDia}
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-white mb-1.5">
                          Beneficios prácticos y calidad
                        </p>
                        <ul className="space-y-1.5">
                          {publishedCard.beneficios.map((b) => (
                            <li key={b} className="flex items-start gap-2 text-slate-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#FACC15] shrink-0 mt-0.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-xs text-emerald-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{publishedCard.isolationGuarantee}</span>
                </div>
              </div>
            </div>

            {/* Módulos visibles con candados por plan */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-display font-bold text-white text-base sm:text-lg">
                    Módulos visibles en tu panel ({currentPlan.name})
                  </h3>
                  <p className="text-xs text-slate-400">
                    Siempre ves el ecosistema completo; las funciones avanzadas muestran candado hasta que subes de plan.
                  </p>
                </div>
                <a
                  href="#onboarding"
                  onClick={() => onSelectPlan(currentPlan.id, { fromPlanCard: true })}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FACC15] hover:underline"
                >
                  <span>Solicitar con {currentPlan.shortName}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {PORTAL_MODULES.map((mod) => {
                  const Icon = MODULE_ICONS[mod.icon] || ShieldCheck;
                  const unlocked = mod.requiredPlans.includes(currentPlan.id);
                  const upgradeTarget = mod.requiredPlans[0];
                  return (
                    <div
                      key={mod.id}
                      className={`relative rounded-2xl p-4 sm:p-5 border transition-all ${
                        unlocked
                          ? 'bg-[#081028] border-purple-500/30'
                          : 'bg-[#060B19]/65 border-white/[0.07] opacity-80'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                            unlocked
                              ? 'bg-purple-500/15 border-purple-400/35 text-[#C084FC]'
                              : 'bg-white/[0.04] border-white/10 text-slate-500'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        {unlocked ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                            <Unlock className="w-3 h-3" />
                            Activo
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handlePlanSwitch(upgradeTarget)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/15 text-[#FACC15] border border-amber-400/35 hover:bg-amber-500/25 transition-colors"
                          >
                            <Lock className="w-3 h-3" />
                            Bloqueado
                          </button>
                        )}
                      </div>
                      <h4
                        className={`font-display font-bold text-sm sm:text-base mb-1.5 ${
                          unlocked ? 'text-white' : 'text-slate-400'
                        }`}
                      >
                        {mod.title}
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {mod.description}
                      </p>
                      <p
                        className={`mt-3 pt-2.5 border-t border-white/[0.06] text-[11px] font-semibold ${
                          unlocked ? 'text-purple-300' : 'text-[#FACC15]'
                        }`}
                      >
                        {mod.unlockLabel}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
