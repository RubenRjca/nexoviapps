import React, { useEffect, useState } from 'react';
import {
  User,
  Store,
  Truck,
  Package,
  CreditCard,
  Upload,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Image as ImageIcon,
  Check,
  Globe,
  AlertTriangle,
} from 'lucide-react';
import { PLANS, ONBOARDING_OPTIONS, BRAND_CONFIG } from '../config/plans.js';
import { ORDER_STATUSES, generateOrderId } from '../config/payments.js';
import { sanitizeDomainInput, validateDomain } from '../utils/domainValidator.js';
import CheckoutPanel from './CheckoutPanel.jsx';

const STEPS = [
  { id: 1, title: 'Responsable', icon: User },
  { id: 2, title: 'Identidad', icon: Store },
  { id: 3, title: 'Dropshipping', icon: Truck },
  { id: 4, title: 'Producto', icon: Package },
  { id: 5, title: 'Checkout / Pago', icon: CreditCard },
];

const STORAGE_KEY = 'nexovia_apps_onboarding_draft_v2';

const INITIAL_FORM = {
  fullName: '',
  contactPhone: '',
  salesWhatsApp: '',
  email: '',
  storeName: '',
  slogan: '',
  niche: ONBOARDING_OPTIONS.niches[0],
  instagram: '',
  tiktok: '',
  facebook: '',
  colorPalette: ONBOARDING_OPTIONS.colorPalettes[0].id,
  customDomain: '',
  planId: 'dropshipping-pro',
  distributor: 'dropanas',
  otherDistributor: '',
  accountStatus: 'asesoria',
  productName: '',
  productPrice: '',
  productNotes: '',
};

export default function OnboardingSection({
  selectedPlan,
  onSelectPlan,
  planSelectSignal,
}) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...INITIAL_FORM, ...JSON.parse(saved) };
    } catch {}
    return INITIAL_FORM;
  });

  const [logoFile, setLogoFile] = useState(null);
  const [isotipoFile, setIsotipoFile] = useState(null);
  const [productImages, setProductImages] = useState([]);
  const [errors, setErrors] = useState({});
  const [domainCleanedFlag, setDomainCleanedFlag] = useState(false);

  // Estado del Checkout modular
  const [orderId] = useState(() => generateOrderId());
  const [orderStatus, setOrderStatus] = useState(ORDER_STATUSES.PENDING);
  const [selectedProvider, setSelectedProvider] = useState('ubii-pagomovil');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedPlan) {
      setForm((prev) => ({ ...prev, planId: selectedPlan }));
    }
  }, [selectedPlan]);

  useEffect(() => {
    if (planSelectSignal > 0) {
      setOrderStatus(ORDER_STATUSES.PENDING);
    }
  }, [planSelectSignal]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
    } catch {}
  }, [form]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'planId') onSelectPlan?.(value);
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleCustomDomainChange = (raw) => {
    const { cleaned, wasSanitized } = sanitizeDomainInput(raw);
    setDomainCleanedFlag(wasSanitized);
    updateField('customDomain', cleaned);
  };

  const handleSingleImageUpload = (e, setter) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () =>
      setter({
        name: file.name,
        preview: reader.result,
        sizeKb: Math.round(file.size / 1024),
      });
    reader.readAsDataURL(file);
  };

  const handleMultipleProductImages = (e) => {
    const files = Array.from(e.target.files || []).slice(0, 4);
    if (!files.length) return;
    Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve({
                name: file.name,
                preview: reader.result,
                sizeKb: Math.round(file.size / 1024),
              });
            reader.readAsDataURL(file);
          })
      )
    ).then((items) => setProductImages(items));
  };

  const validateStep = (targetStep) => {
    const nextErrors = {};
    if (targetStep === 1) {
      if (!form.fullName.trim()) nextErrors.fullName = 'Ingresa tu nombre y apellido.';
      if (!form.contactPhone.trim())
        nextErrors.contactPhone = 'Ingresa tu teléfono o WhatsApp de contacto.';
      if (!form.salesWhatsApp.trim())
        nextErrors.salesWhatsApp = 'Ingresa el WhatsApp de ventas/atención.';
      if (!form.email.trim() || !form.email.includes('@'))
        nextErrors.email = 'Ingresa un correo electrónico válido.';
    }
    if (targetStep === 2) {
      if (!form.storeName.trim())
        nextErrors.storeName = 'Indica el nombre comercial de tu tienda.';
      if (form.planId === 'escala-vip' && form.customDomain.trim()) {
        const check = validateDomain(form.customDomain);
        if (!check.valid) nextErrors.customDomain = check.message;
      }
    }
    if (targetStep === 3) {
      if (form.distributor === 'otro' && !form.otherDistributor.trim()) {
        nextErrors.otherDistributor = 'Especifica el nombre del distribuidor.';
      }
    }
    if (targetStep === 4) {
      if (!form.productName.trim())
        nextErrors.productName = 'Indica al menos el nombre de tu primer producto.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateAllBeforeCheckout = () => {
    for (let s = 1; s <= 4; s += 1) {
      if (!validateStep(s)) {
        setStep(s);
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(5, s + 1));
    }
  };

  const selectedPlanObj = PLANS.find((p) => p.id === form.planId) || PLANS[1];
  const paletteObj =
    ONBOARDING_OPTIONS.colorPalettes.find((c) => c.id === form.colorPalette) ||
    ONBOARDING_OPTIONS.colorPalettes[0];

  const buildSummaryText = () => {
    const distLabel =
      form.distributor === 'otro'
        ? `Otro (${form.otherDistributor})`
        : ONBOARDING_OPTIONS.distributors.find((d) => d.id === form.distributor)?.label;
    const accLabel = ONBOARDING_OPTIONS.accountStatuses.find(
      (a) => a.id === form.accountStatus
    )?.label;

    return [
      `SOLICITUD DE ONBOARDING Y ORDEN — NEXOVIA APPS (${orderId})`,
      `Estado de pago: ${orderStatus.toUpperCase()}`,
      `--------------------------------------------------`,
      `1. DATOS DEL RESPONSABLE`,
      `• Nombre: ${form.fullName || 'Pendiente'}`,
      `• Teléfono/WhatsApp contacto: ${form.contactPhone || 'Pendiente'}`,
      `• WhatsApp ventas/atención: ${form.salesWhatsApp || 'Pendiente'}`,
      `• Correo: ${form.email || 'Pendiente'}`,
      ``,
      `2. IDENTIDAD, PLAN Y DOMINIO`,
      `• Plan seleccionado: ${selectedPlanObj.name}`,
      `• Implementación inicial: ${selectedPlanObj.setupPrice} USD (pago único)`,
      `• Mantenimiento mensual (ref.): ${selectedPlanObj.monthlyPrice} USD/mes`,
      `• Dominio: ${
        selectedPlanObj.hasCustomDomain
          ? form.customDomain || 'Dominio propio (.com) incluido el 1er año — por definir'
          : 'Subdominio profesional Nexovia Apps incluido'
      }`,
      `• Nombre comercial: ${form.storeName || 'Pendiente'}`,
      `• Slogan: ${form.slogan || 'No indicado'}`,
      `• Nicho: ${form.niche}`,
      `• Redes: IG: ${form.instagram || '-'} | TikTok: ${form.tiktok || '-'} | FB: ${form.facebook || '-'}`,
      `• Paleta de colores: ${paletteObj.label}`,
      `• Logotipo adjunto: ${logoFile ? logoFile.name : 'Pendiente por enviar'}`,
      `• Isotipo adjunto: ${isotipoFile ? isotipoFile.name : 'Pendiente por enviar'}`,
      ``,
      `3. PROVEEDOR DE DROPSHIPPING`,
      `• Distribuidor: ${distLabel}`,
      `• Estado de cuenta: ${accLabel}`,
      ``,
      `4. PRIMER PRODUCTO`,
      `• Producto: ${form.productName || 'Pendiente'}`,
      `• Precio orientativo: ${form.productPrice || 'Por definir'}`,
      `• Beneficios/notas: ${form.productNotes || 'Sin notas adicionales'}`,
      `• Imágenes adjuntas: ${
        productImages.length ? productImages.map((i) => i.name).join(', ') : 'Pendiente'
      }`,
      ``,
      `5. CHECKOUT`,
      `• Método seleccionado: ${selectedProvider}`,
      `• Orden: ${orderId} (${orderStatus})`,
    ].join('\n');
  };

  const summaryText = buildSummaryText();

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  const handleDownloadJson = () => {
    const payload = {
      orderId,
      orderStatus,
      paymentMethod: selectedProvider,
      createdAt: new Date().toISOString(),
      plan: {
        id: selectedPlanObj.id,
        name: selectedPlanObj.name,
        setupPrice: selectedPlanObj.setupPrice,
        monthlyPrice: selectedPlanObj.monthlyPrice,
        domainIncluded: selectedPlanObj.domainIncluded,
      },
      ...form,
      attachments: {
        logo: logoFile?.name || null,
        isotipo: isotipoFile?.name || null,
        productImages: productImages.map((p) => p.name),
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `onboarding-${
      form.storeName.toLowerCase().replace(/\s+/g, '-') || 'nexovia-apps'
    }.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const whatsappUrl = `https://wa.me/${
    BRAND_CONFIG.salesWhatsAppPlaceholder
  }?text=${encodeURIComponent(summaryText)}`;

  return (
    <section id="onboarding" className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 w-[520px] h-[420px] rounded-full bg-[#FACC15]/8 blur-[150px]"
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-4">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#FACC15]">
            Onboarding y Checkout Seguro
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.6rem] text-white tracking-tight">
            Inicia el montaje de tu <span className="nx-text-gradient">Nexovia App</span>
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Completa tus datos de marca y avanza al paso de{' '}
            <strong className="text-white">Checkout / Pago</strong> con tu plan preseleccionado y pasarelas automatizadas.
          </p>
        </div>

        {/* Barra de resumen vivo del plan preseleccionado + acceso rápido al Checkout */}
        <div className="mb-6 nx-card rounded-2xl border-[#FACC15]/30 px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-500/20 text-[#C084FC] border border-purple-400/35">
                Plan preseleccionado
              </span>
              <span className="font-display font-bold text-base sm:text-lg text-white">
                {selectedPlanObj.name}
              </span>
            </div>
            <p className="text-xs text-slate-300">
              Implementación inicial:{' '}
              <strong className="text-[#FACC15]">{selectedPlanObj.setupPrice} USD</strong>{' '}
              <span className="text-slate-500">·</span> Mantenimiento mensual (ref.):{' '}
              <strong className="text-white">{selectedPlanObj.monthlyPrice} USD/mes</strong>{' '}
              <span className="text-slate-500">·</span>{' '}
              <span
                className={
                  selectedPlanObj.hasCustomDomain ? 'text-[#FACC15] font-semibold' : 'text-slate-400'
                }
              >
                {selectedPlanObj.domainShortLabel}
              </span>
            </p>
          </div>
          {step !== 5 && (
            <button
              type="button"
              onClick={() => setStep(5)}
              className="nx-btn-secondary inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold text-[#FACC15] border-yellow-400/40 shrink-0"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Ver Checkout / Pago</span>
            </button>
          )}
        </div>

        <div className="nx-card rounded-3xl border-purple-500/30 p-5 sm:p-8 lg:p-10">
          {/* Stepper de 5 pasos */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-8">
            {STEPS.map((s) => {
              const Icon = s.icon;
              const active = step === s.id;
              const completed = step > s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStep(s.id)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-2xl border text-left transition-all ${
                    active
                      ? 'bg-purple-500/15 border-purple-400/55 shadow-[0_0_24px_-8px_rgba(168,85,247,0.6)]'
                      : completed
                        ? 'bg-emerald-500/10 border-emerald-400/30'
                        : 'bg-[#060B19]/60 border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      active
                        ? 'bg-[#A855F7] text-white'
                        : completed
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-white/[0.05] text-slate-400'
                    }`}
                  >
                    {completed ? <Check className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Paso {s.id}
                    </p>
                    <p
                      className={`text-xs font-bold truncate ${
                        active ? 'text-white' : 'text-slate-300'
                      }`}
                    >
                      {s.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h3 className="font-display font-bold text-xl text-white">
                  1. Datos del responsable
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Información de contacto principal y línea de atención para tus compradores.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Nombre y apellido *
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Ej. María Fernanda Gómez"
                    className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/70 focus:outline-none px-4 py-3 text-sm text-white"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-rose-400 mt-1">{errors.fullName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Correo electrónico *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="tuempresa@correo.com"
                    className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/70 focus:outline-none px-4 py-3 text-sm text-white"
                  />
                  {errors.email && (
                    <p className="text-xs text-rose-400 mt-1">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Teléfono / WhatsApp de contacto *
                  </label>
                  <input
                    type="tel"
                    value={form.contactPhone}
                    onChange={(e) => updateField('contactPhone', e.target.value)}
                    placeholder="+58 412 000 0000"
                    className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/70 focus:outline-none px-4 py-3 text-sm text-white"
                  />
                  {errors.contactPhone && (
                    <p className="text-xs text-rose-400 mt-1">{errors.contactPhone}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    WhatsApp de ventas / atención al cliente *
                  </label>
                  <input
                    type="tel"
                    value={form.salesWhatsApp}
                    onChange={(e) => updateField('salesWhatsApp', e.target.value)}
                    placeholder="+58 414 000 0000"
                    className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/70 focus:outline-none px-4 py-3 text-sm text-white"
                  />
                  {errors.salesWhatsApp && (
                    <p className="text-xs text-rose-400 mt-1">{errors.salesWhatsApp}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-bold text-xl text-white">
                  2. Identidad de la tienda, plan y dominio
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Define cómo se verá tu tienda virtual y tu ícono de Web App instalable (PWA).
                </p>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Plan seleccionado *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {PLANS.map((plan) => {
                    const chosen = form.planId === plan.id;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => updateField('planId', plan.id)}
                        className={`rounded-2xl p-3.5 text-left border transition-all ${
                          chosen
                            ? 'bg-purple-500/15 border-[#FACC15]/70 shadow-[0_0_24px_-10px_rgba(250,204,21,0.5)]'
                            : 'bg-[#060B19]/75 border-white/10 hover:border-purple-400/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display font-bold text-sm text-white">
                            {plan.shortName}
                          </span>
                          {plan.popular && (
                            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#FACC15] text-[#060B19]">
                              Popular
                            </span>
                          )}
                          {plan.hasCustomDomain && (
                            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-yellow-400/20 text-[#FACC15] border border-yellow-400/40">
                              .com VIP
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#FACC15] font-semibold mt-1">
                          {plan.setupPrice} USD
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {plan.monthlyPrice} USD/mes · {plan.dailyLimit}/día
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dominio propio (.com) solo si elige Escala VIP */}
              {selectedPlanObj.hasCustomDomain && (
                <div className="rounded-2xl bg-[#081129] border border-yellow-400/35 p-4 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#FACC15]">
                    <Globe className="w-4 h-4" />
                    <span>Dominio propio (.com) incluido el 1er año en tu Plan Escala VIP</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    <strong>Ejemplo correcto:</strong>{' '}
                    <code className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono">
                      mitienda.com
                    </code>{' '}
                    <em className="text-slate-400">
                      (escribe solo el nombre y la extensión, sin https://, sin www. y sin espacios).
                    </em>
                  </p>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500">
                      https://
                    </span>
                    <input
                      type="text"
                      inputMode="url"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      value={form.customDomain}
                      onChange={(e) => handleCustomDomainChange(e.target.value)}
                      placeholder="mitienda.com (opcional por ahora)"
                      className="w-full rounded-xl bg-[#060B19] border border-white/15 focus:border-[#FACC15]/70 focus:outline-none pl-[4.7rem] pr-4 py-2.5 text-sm text-white font-mono"
                    />
                  </div>
                  {domainCleanedFlag && form.customDomain && (
                    <p className="text-[11px] text-purple-300">
                      Limpieza automática aplicada (minúsculas, sin prefijos ni espacios).
                    </p>
                  )}
                  {errors.customDomain && (
                    <p className="text-xs text-rose-400 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      {errors.customDomain}
                    </p>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Nombre comercial de la tienda *
                  </label>
                  <input
                    type="text"
                    value={form.storeName}
                    onChange={(e) => updateField('storeName', e.target.value)}
                    placeholder="Ej. Aura Tech VE"
                    className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/70 focus:outline-none px-4 py-3 text-sm text-white"
                  />
                  {errors.storeName && (
                    <p className="text-xs text-rose-400 mt-1">{errors.storeName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Slogan / frase corta (opcional)
                  </label>
                  <input
                    type="text"
                    value={form.slogan}
                    onChange={(e) => updateField('slogan', e.target.value)}
                    placeholder="Ej. Tecnología práctica con envío nacional"
                    className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/70 focus:outline-none px-4 py-3 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Nicho / categoría principal
                  </label>
                  <select
                    value={form.niche}
                    onChange={(e) => updateField('niche', e.target.value)}
                    className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/70 focus:outline-none px-4 py-3 text-sm text-white"
                  >
                    {ONBOARDING_OPTIONS.niches.map((niche) => (
                      <option key={niche} value={niche}>
                        {niche}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Instagram (usuario o enlace)
                  </label>
                  <input
                    type="text"
                    value={form.instagram}
                    onChange={(e) => updateField('instagram', e.target.value)}
                    placeholder="@tutienda.ve"
                    className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/70 focus:outline-none px-4 py-3 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    TikTok (opcional)
                  </label>
                  <input
                    type="text"
                    value={form.tiktok}
                    onChange={(e) => updateField('tiktok', e.target.value)}
                    placeholder="@tutienda.ve"
                    className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/70 focus:outline-none px-4 py-3 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Facebook (opcional)
                  </label>
                  <input
                    type="text"
                    value={form.facebook}
                    onChange={(e) => updateField('facebook', e.target.value)}
                    placeholder="facebook.com/tutienda"
                    className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/70 focus:outline-none px-4 py-3 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Preferencia de colores para tu tienda
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {ONBOARDING_OPTIONS.colorPalettes.map((pal) => {
                    const active = form.colorPalette === pal.id;
                    return (
                      <button
                        key={pal.id}
                        type="button"
                        onClick={() => updateField('colorPalette', pal.id)}
                        className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-xs transition-all ${
                          active
                            ? 'bg-purple-500/15 border-purple-400/60 text-white font-semibold'
                            : 'bg-[#060B19]/75 border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <span className="truncate">{pal.label}</span>
                        <span className="flex items-center gap-1 shrink-0">
                          {pal.colors.map((hex) => (
                            <span
                              key={hex}
                              className="w-3.5 h-3.5 rounded-full border border-white/20"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="cursor-pointer rounded-2xl border border-dashed border-purple-400/35 bg-[#060B19]/70 hover:bg-purple-500/5 p-4 flex items-center gap-4 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleSingleImageUpload(e, setLogoFile)}
                    className="hidden"
                  />
                  {logoFile ? (
                    <img
                      src={logoFile.preview}
                      alt="Vista previa de logo"
                      className="w-14 h-14 rounded-xl object-contain bg-[#0B132B] p-1 border border-white/10"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-[#C084FC] shrink-0">
                      <Upload className="w-5 h-5" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white">Subir Logotipo oficial</p>
                    <p className="text-xs text-slate-400 truncate">
                      {logoFile
                        ? `${logoFile.name} (${logoFile.sizeKb} KB)`
                        : 'PNG, SVG o JPG (cabecera y marca)'}
                    </p>
                  </div>
                </label>

                <label className="cursor-pointer rounded-2xl border border-dashed border-yellow-400/35 bg-[#060B19]/70 hover:bg-yellow-400/5 p-4 flex items-center gap-4 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleSingleImageUpload(e, setIsotipoFile)}
                    className="hidden"
                  />
                  {isotipoFile ? (
                    <img
                      src={isotipoFile.preview}
                      alt="Vista previa de isotipo"
                      className="w-14 h-14 rounded-2xl object-cover bg-[#0B132B] border border-yellow-400/40"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-2xl bg-yellow-400/15 border border-yellow-400/30 flex items-center justify-center text-[#FACC15] shrink-0">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white">
                      Subir Isotipo / Ícono de App
                    </p>
                    <p className="text-xs text-slate-400 truncate">
                      {isotipoFile
                        ? `${isotipoFile.name} (${isotipoFile.sizeKb} KB)`
                        : 'Ícono cuadrado para PWA y favicon'}
                    </p>
                  </div>
                </label>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-bold text-xl text-white">
                  3. Proveedor de dropshipping en Venezuela
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Indica con qué plataforma operarás o si prefieres venta directa con tu inventario propio.
                </p>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Distribuidor elegido *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ONBOARDING_OPTIONS.distributors.map((dist) => {
                    const active = form.distributor === dist.id;
                    return (
                      <button
                        key={dist.id}
                        type="button"
                        onClick={() => updateField('distributor', dist.id)}
                        className={`px-4 py-3.5 rounded-2xl border text-left text-sm font-semibold transition-all flex items-center justify-between ${
                          active
                            ? 'bg-purple-500/15 border-purple-400/60 text-white'
                            : 'bg-[#060B19]/75 border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <span>{dist.label}</span>
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            active
                              ? 'border-[#FACC15] bg-[#FACC15]'
                              : 'border-slate-500'
                          }`}
                        >
                          {active && (
                            <Check className="w-3 h-3 text-[#060B19] stroke-[3]" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
              {form.distributor === 'otro' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Nombre del distribuidor *
                  </label>
                  <input
                    type="text"
                    value={form.otherDistributor}
                    onChange={(e) => updateField('otherDistributor', e.target.value)}
                    placeholder="Indica qué proveedor o mayorista utilizarás"
                    className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/70 focus:outline-none px-4 py-3 text-sm text-white"
                  />
                  {errors.otherDistributor && (
                    <p className="text-xs text-rose-400 mt-1">
                      {errors.otherDistributor}
                    </p>
                  )}
                </div>
              )}
              {form.distributor !== 'ninguno' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    Estado actual de tu cuenta en el distribuidor
                  </label>
                  <div className="space-y-2.5">
                    {ONBOARDING_OPTIONS.accountStatuses.map((st) => {
                      const active = form.accountStatus === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => updateField('accountStatus', st.id)}
                          className={`w-full px-4 py-3 rounded-xl border text-left text-sm transition-all flex items-center justify-between ${
                            active
                              ? 'bg-yellow-400/10 border-yellow-400/50 text-white font-semibold'
                              : 'bg-[#060B19]/75 border-white/10 text-slate-300 hover:border-white/25'
                          }`}
                        >
                          <span>{st.label}</span>
                          {active && (
                            <CheckCircle2 className="w-4 h-4 text-[#FACC15] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
              {form.planId === 'nicho' && form.distributor !== 'ninguno' && (
                <div className="rounded-xl bg-amber-500/10 border border-amber-400/35 p-3.5 text-xs text-amber-200">
                  Nota: Tienes seleccionado <strong>Plan Nicho / Catálogo</strong> (orientado a venta directa). Si deseas integración o asesoría con Dropanas/Dropi, te recomendamos cambiar al{' '}
                  <button
                    type="button"
                    onClick={() => updateField('planId', 'dropshipping-pro')}
                    className="font-bold text-[#FACC15] underline"
                  >
                    Plan Dropshipping Pro
                  </button>
                  .
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div>
                <h3 className="font-display font-bold text-xl text-white">
                  4. Primer producto / contexto inicial
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Con estos datos prepararemos tu primera ficha comercial optimizada para convertir desde el lanzamiento.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Nombre del primer producto *
                  </label>
                  <input
                    type="text"
                    value={form.productName}
                    onChange={(e) => updateField('productName', e.target.value)}
                    placeholder="Ej. Reloj Inteligente Ultra AMOLED + 2 correas"
                    className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/70 focus:outline-none px-4 py-3 text-sm text-white"
                  />
                  {errors.productName && (
                    <p className="text-xs text-rose-400 mt-1">{errors.productName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Precio orientativo (USD)
                  </label>
                  <input
                    type="text"
                    value={form.productPrice}
                    onChange={(e) => updateField('productPrice', e.target.value)}
                    placeholder="Ej. $32 USD"
                    className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/70 focus:outline-none px-4 py-3 text-sm text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Beneficios y notas clave (para el enriquecimiento comercial)
                </label>
                <textarea
                  rows={3}
                  value={form.productNotes}
                  onChange={(e) => updateField('productNotes', e.target.value)}
                  placeholder="Cuéntanos para qué sirve, qué problema resuelve, materiales, garantía o promociones iniciales..."
                  className="w-full rounded-xl bg-[#060B19] border border-white/10 focus:border-purple-400/70 focus:outline-none px-4 py-3 text-sm text-white resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Imágenes del producto (hasta 4 imágenes)
                </label>
                <label className="cursor-pointer rounded-2xl border border-dashed border-purple-400/35 bg-[#060B19]/70 hover:bg-purple-500/5 p-5 flex flex-col items-center justify-center text-center gap-2 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleMultipleProductImages}
                    className="hidden"
                  />
                  <Upload className="w-6 h-6 text-[#FACC15]" />
                  <p className="text-sm font-semibold text-white">
                    Haz clic para subir fotos del producto
                  </p>
                  <p className="text-xs text-slate-400">
                    PNG, JPG o WebP — se previsualizan al instante
                  </p>
                </label>
                {productImages.length > 0 && (
                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {productImages.map((img, idx) => (
                      <div
                        key={`${img.name}-${idx}`}
                        className="rounded-xl overflow-hidden bg-[#060B19] border border-white/10 p-1.5"
                      >
                        <img
                          src={img.preview}
                          alt={img.name}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <p className="text-[10px] text-slate-400 truncate mt-1 px-1">
                          {img.name}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 5 && (
            <CheckoutPanel
              plan={selectedPlanObj}
              form={form}
              orderId={orderId}
              orderStatus={orderStatus}
              onOrderStatusChange={setOrderStatus}
              selectedProvider={selectedProvider}
              onSelectProvider={setSelectedProvider}
              onBackStep={() => setStep(4)}
              onValidateRequiredFields={validateAllBeforeCheckout}
              summaryText={summaryText}
              whatsappUrl={whatsappUrl}
              copied={copied}
              onCopySummary={handleCopySummary}
              onDownloadJson={handleDownloadJson}
            />
          )}

          {step < 5 && (
            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
              <div>
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(1, s - 1))}
                    className="nx-btn-secondary inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Paso anterior</span>
                  </button>
                ) : (
                  <p className="text-xs text-slate-500">
                    Tus datos se guardan localmente en tu navegador mientras completas.
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="nx-btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-sm font-bold"
              >
                <span>
                  {step === 4 ? 'Continuar al Checkout / Pago' : 'Siguiente paso'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
