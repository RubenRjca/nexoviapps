import React, { useState } from 'react';
import {
  Smartphone,
  Coins,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Lock,
  Globe,
  Copy,
  Check,
  Download,
  MessageCircle,
  Webhook,
  Sparkles,
} from 'lucide-react';
import {
  PAYMENT_PROVIDERS,
  ORDER_STATUSES,
  ORDER_STATUS_META,
  buildCheckoutOrder,
  initiateCheckoutSession,
} from '../config/payments.js';

const PROVIDER_ICONS = {
  Smartphone,
  Coins,
  CreditCard,
};

export default function CheckoutPanel({
  plan,
  form,
  orderId,
  orderStatus,
  onOrderStatusChange,
  selectedProvider,
  onSelectProvider,
  onBackStep,
  onValidateRequiredFields,
  summaryText,
  whatsappUrl,
  copied,
  onCopySummary,
  onDownloadJson,
}) {
  const [processing, setProcessing] = useState(false);
  const [sessionResult, setSessionResult] = useState(null);
  const [validationAlert, setValidationAlert] = useState('');

  const activeProvider =
    PAYMENT_PROVIDERS.find((p) => p.id === selectedProvider) || PAYMENT_PROVIDERS[0];
  const statusMeta = ORDER_STATUS_META[orderStatus] || ORDER_STATUS_META.pendiente;

  const handleStartPayment = async () => {
    setValidationAlert('');
    if (onValidateRequiredFields && !onValidateRequiredFields()) {
      setValidationAlert(
        'Antes de generar tu orden de pago, completa los campos obligatorios marcados en los pasos anteriores.'
      );
      return;
    }

    setProcessing(true);
    onOrderStatusChange(ORDER_STATUSES.PROCESSING);

    const payload = buildCheckoutOrder({
      orderId,
      plan,
      providerId: activeProvider.id,
      customer: {
        fullName: form.fullName,
        email: form.email,
        storeName: form.storeName,
      },
      customDomain: plan.hasCustomDomain ? form.customDomain : null,
    });

    const result = await initiateCheckoutSession(payload);
    setSessionResult(result);
    onOrderStatusChange(result.status || ORDER_STATUSES.PENDING);
    setProcessing(false);

    if (result.checkoutUrl) {
      window.location.href = result.checkoutUrl;
    }
  };

  const handleSimulateWebhookPaid = () => {
    onOrderStatusChange(ORDER_STATUSES.PAID);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-display font-bold text-xl text-white">
            5. Checkout y Método de Pago
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Selecciona tu pasarela preferida. Todos los pagos se procesan mediante integración automatizada sin exponer datos bancarios ni personales.
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border self-start sm:self-auto ${statusMeta.badgeClass}`}
        >
          <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
          {statusMeta.label}
        </span>
      </div>

      {/* Resumen financiero transparente de la orden */}
      <div className="rounded-2xl bg-[#060B19]/90 border border-purple-500/25 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-purple-300">
              Orden #{orderId}
            </p>
            <h4 className="font-display font-bold text-lg text-white mt-0.5">
              {plan.name}
            </h4>
            {form.storeName && (
              <p className="text-xs text-slate-400 mt-0.5">
                Tienda: <span className="text-slate-200 font-semibold">{form.storeName}</span>
              </p>
            )}
          </div>
          <div className="text-left sm:text-right">
            <p className="text-[11px] uppercase tracking-wider text-slate-400">
              Implementación inicial (pago único)
            </p>
            <p className="font-display font-bold text-2xl text-[#FACC15]">
              {plan.setupPrice}{' '}
              <span className="text-xs font-medium text-slate-400">USD</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-3.5 py-2.5 flex items-center justify-between gap-2">
            <span className="text-slate-400">Mantenimiento mensual (referencia)</span>
            <span className="font-bold text-white">{plan.monthlyPrice} USD/mes</span>
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-3.5 py-2.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <Globe className="w-3.5 h-3.5 text-[#FACC15]" />
              Dominio web
            </span>
            <span
              className={`font-bold text-right ${
                plan.hasCustomDomain ? 'text-[#FACC15]' : 'text-slate-200'
              }`}
            >
              {plan.hasCustomDomain
                ? form.customDomain || 'Dominio .com (1er año incluido)'
                : 'Subdominio Nexovia Apps'}
            </span>
          </div>
        </div>
      </div>

      {/* 3 Pasarelas profesionales de pago */}
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
          Elige cómo deseas pagar tu implementación inicial:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PAYMENT_PROVIDERS.map((provider) => {
            const Icon = PROVIDER_ICONS[provider.icon] || CreditCard;
            const isSelected = activeProvider.id === provider.id;
            const isGold = provider.accent === 'gold';

            return (
              <button
                key={provider.id}
                type="button"
                onClick={() => {
                  onSelectProvider(provider.id);
                  setSessionResult(null);
                  setValidationAlert('');
                }}
                aria-pressed={isSelected}
                className={`relative text-left rounded-2xl p-5 border transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-gradient-to-b from-purple-500/18 to-[#09122B] border-[#FACC15]/75 shadow-[0_0_30px_-10px_rgba(250,204,21,0.45)]'
                    : 'bg-[#060B19]/75 border-white/10 hover:border-purple-400/45 hover:bg-white/[0.03]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3.5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                        isGold
                          ? 'bg-yellow-400/15 border-yellow-400/35 text-[#FACC15]'
                          : 'bg-purple-500/15 border-purple-400/35 text-[#C084FC]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                        isGold
                          ? 'bg-yellow-400/10 text-[#FACC15] border-yellow-400/30'
                          : 'bg-purple-500/15 text-purple-200 border-purple-400/30'
                      }`}
                    >
                      {provider.currencyBadge}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-base text-white leading-snug">
                    {provider.name}
                  </h4>
                  <p className="text-[11px] font-semibold text-[#C084FC] mt-1">
                    {provider.gatewayTag}
                  </p>
                  <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
                    {provider.description}
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-white/[0.07] space-y-1.5">
                  {provider.highlights.map((item) => (
                    <p
                      key={item}
                      className="flex items-center gap-1.5 text-[11px] text-slate-300"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FACC15] shrink-0" />
                      <span>{item}</span>
                    </p>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Aviso de seguridad — cero datos bancarios personales */}
      <div className="flex items-start gap-2.5 rounded-xl bg-emerald-500/[0.07] border border-emerald-400/25 px-4 py-3 text-xs text-emerald-200">
        <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <span>
          <strong>Checkout blindado:</strong> no mostramos cuentas bancarias ni teléfonos personales en la página. Cada pasarela valida el pago automáticamente vía API y webhook seguro.
        </span>
      </div>

      {validationAlert && (
        <div className="rounded-xl bg-amber-500/10 border border-amber-400/35 px-4 py-3 text-xs text-amber-200">
          {validationAlert}
        </div>
      )}

      {/* Resultado de sesión creada / estado de orden */}
      {sessionResult && (
        <div
          className={`rounded-2xl p-5 border space-y-4 ${
            orderStatus === ORDER_STATUSES.PAID
              ? 'bg-emerald-500/10 border-emerald-400/40'
              : 'bg-[#081129] border-purple-400/40'
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                  orderStatus === ORDER_STATUSES.PAID
                    ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                    : 'bg-purple-500/20 border-purple-400/40 text-[#C084FC]'
                }`}
              >
                {orderStatus === ORDER_STATUSES.PAID ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <Webhook className="w-5 h-5" />
                )}
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#FACC15]">
                  {orderStatus === ORDER_STATUSES.PAID
                    ? `Pago confirmado · Orden ${sessionResult.orderId}`
                    : `Sesión iniciada · Orden ${sessionResult.orderId}`}
                </p>
                <h4 className="font-display font-bold text-base text-white mt-0.5">
                  {activeProvider.name}
                </h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {orderStatus === ORDER_STATUSES.PAID
                    ? '¡Excelente! Tu orden pasó de estado pendiente a pagado. Ya puedes descargar o enviar tu brief de onboarding para iniciar el montaje.'
                    : sessionResult.message}
                </p>
              </div>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${statusMeta.badgeClass}`}
            >
              Estado: {orderStatus}
            </span>
          </div>

          <div className="rounded-xl bg-[#060B19] border border-white/[0.08] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 font-mono">
            <span>Webhook listo: {activeProvider.webhookPath}</span>
            <span>Modo: {activeProvider.enabled ? 'Producción activa' : 'Preparado para credenciales'}</span>
          </div>

          {orderStatus !== ORDER_STATUSES.PAID && (
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleSimulateWebhookPaid}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/35 hover:bg-emerald-500/25 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Simular confirmación de webhook (pendiente → pagado)
              </button>
            </div>
          )}

          {/* Resumen y acciones del brief completo */}
          <div className="pt-3 border-t border-white/[0.08] space-y-3">
            <details className="group">
              <summary className="cursor-pointer text-xs font-semibold text-purple-300 hover:text-white select-none">
                Ver resumen estructurado del Onboarding y Orden ({orderId})
              </summary>
              <pre className="mt-3 rounded-xl bg-[#060B19] border border-white/10 p-3.5 text-[11px] text-slate-300 overflow-x-auto whitespace-pre-wrap leading-relaxed font-mono">
                {summaryText}
              </pre>
            </details>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nx-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enviar Brief por WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onCopySummary}
                className="nx-btn-secondary inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 text-[#FACC15]" />
                )}
                <span>{copied ? '¡Copiado!' : 'Copiar resumen'}</span>
              </button>
              <button
                type="button"
                onClick={onDownloadJson}
                className="nx-btn-secondary inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold"
              >
                <Download className="w-4 h-4 text-[#C084FC]" />
                <span>Descargar JSON</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Controles inferiores del Checkout */}
      <div className="pt-5 border-t border-white/[0.08] flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackStep}
          className="nx-btn-secondary inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al paso 4</span>
        </button>

        <button
          type="button"
          disabled={processing}
          onClick={handleStartPayment}
          className="nx-btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold disabled:opacity-60"
        >
          {processing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Generando sesión segura...</span>
            </>
          ) : (
            <>
              <ShieldCheck className="w-4 h-4" />
              <span>Continuar con {activeProvider.shortName}</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
