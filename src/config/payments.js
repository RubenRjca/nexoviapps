/**
 * Configuración modular y centralizada de pasarelas de pago para Nexovia Apps.
 *
 * REGLA DE SEGURIDAD:
 * - Nunca colocar aquí claves secretas, tokens privados, cuentas bancarias personales
 *   ni teléfonos de Pago Móvil personales.
 * - Las credenciales reales se configuran exclusivamente en variables de entorno de Vercel
 *   (ver `.env.example`) y se consumen en `/api/payments/*` y `/api/webhooks/*`.
 */

export const ORDER_STATUSES = {
  PENDING: 'pendiente',
  PROCESSING: 'procesando',
  PAID: 'pagado',
  EXPIRED: 'expirado',
  FAILED: 'fallido',
};

export const ORDER_STATUS_META = {
  pendiente: {
    label: 'Pendiente de pago',
    badgeClass: 'bg-amber-500/15 text-[#FACC15] border-amber-400/35',
  },
  procesando: {
    label: 'Procesando confirmación',
    badgeClass: 'bg-purple-500/15 text-[#C084FC] border-purple-400/35',
  },
  pagado: {
    label: 'Pagado · Confirmado',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
  },
  expirado: {
    label: 'Sesión expirada',
    badgeClass: 'bg-slate-500/15 text-slate-300 border-slate-400/30',
  },
  fallido: {
    label: 'Pago no completado',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-400/35',
  },
};

export const PAYMENT_ENDPOINTS = {
  createSession: '/api/payments/create-session',
  webhooks: {
    'ubii-pagomovil': '/api/webhooks/ubii',
    'binance-pay': '/api/webhooks/binance-pay',
    'international-card': '/api/webhooks/card-gateway',
  },
};

const env = import.meta.env || {};

export const PAYMENT_PROVIDERS = [
  {
    id: 'ubii-pagomovil',
    name: 'Pago Móvil Automático (Bolívares)',
    shortName: 'Pago Móvil C2P',
    currencyBadge: 'VES · Bs.',
    gatewayTag: 'Ubii Pagos / C2P Automático',
    icon: 'Smartphone',
    accent: 'purple',
    description:
      'Paga en bolívares desde tu banco en Venezuela mediante pasarela C2P automatizada con confirmación inmediata sin enviar capturas.',
    highlights: [
      'Confirmación automática vía webhook',
      'Sin exponer datos bancarios personales',
      'Cálculo actualizado en bolívares al pagar',
    ],
    webhookPath: PAYMENT_ENDPOINTS.webhooks['ubii-pagomovil'],
    enabled: env.VITE_UBII_ENABLED === 'true',
    requiredEnvVars: ['UBII_API_KEY', 'UBII_MERCHANT_ID', 'UBII_WEBHOOK_SECRET'],
  },
  {
    id: 'binance-pay',
    name: 'Binance Pay (USDT / Cripto)',
    shortName: 'Binance Pay',
    currencyBadge: 'USDT · 0% red',
    gatewayTag: 'Binance Pay Merchant API',
    icon: 'Coins',
    accent: 'gold',
    description:
      'Paga directamente desde tu app de Binance en USDT con código QR o autorización directa y verificación automática por webhook.',
    highlights: [
      'Confirmación instantánea por Binance Pay API',
      'Sin comisiones de red blockchain',
      'Validación criptográfica de webhook',
    ],
    webhookPath: PAYMENT_ENDPOINTS.webhooks['binance-pay'],
    enabled: env.VITE_BINANCE_PAY_ENABLED === 'true',
    requiredEnvVars: ['BINANCE_PAY_API_KEY', 'BINANCE_PAY_SECRET_KEY', 'BINANCE_PAY_WEBHOOK_SECRET'],
  },
  {
    id: 'international-card',
    name: 'Tarjeta Internacional (Visa / Mastercard)',
    shortName: 'Visa / Mastercard',
    currencyBadge: 'USD · Tarjeta',
    gatewayTag: 'Lemon Squeezy / Paddle',
    icon: 'CreditCard',
    accent: 'purple',
    description:
      'Paga con tarjeta de crédito o débito internacional en USD mediante checkout cifrado con recibo digital inmediato.',
    highlights: [
      'Checkout internacional cifrado PCI-DSS',
      'Compatible con Visa, Mastercard y Apple/Google Pay',
      'Activación automática vía webhook',
    ],
    webhookPath: PAYMENT_ENDPOINTS.webhooks['international-card'],
    enabled: env.VITE_CARD_GATEWAY_ENABLED === 'true',
    requiredEnvVars: ['CARD_GATEWAY_PROVIDER', 'CARD_GATEWAY_API_KEY', 'CARD_GATEWAY_WEBHOOK_SECRET'],
  },
];

export function generateOrderId() {
  const year = new Date().getFullYear();
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `NX-${year}-${rand}`;
}

export function buildCheckoutOrder({ orderId, plan, providerId, customer, customDomain }) {
  return {
    orderId: orderId || generateOrderId(),
    status: ORDER_STATUSES.PENDING,
    createdAt: new Date().toISOString(),
    provider: providerId,
    plan: {
      id: plan.id,
      name: plan.name,
      setupDisplay: plan.setupPrice,
      setupAmountUsd: plan.setupReferenceUsd,
      monthlyDisplay: plan.monthlyPrice,
      monthlyAmountUsd: plan.monthlyReferenceUsd,
      domainIncluded: plan.domainIncluded,
    },
    customer: {
      fullName: customer?.fullName || '',
      email: customer?.email || '',
      storeName: customer?.storeName || '',
      customDomain: customDomain || null,
    },
  };
}

/**
 * Llama al endpoint serverless modular `/api/payments/create-session`.
 * Si la app corre solo en modo estático local sin funciones serverless,
 * retorna una respuesta estructurada equivalente para pruebas de interfaz.
 */
export async function initiateCheckoutSession(orderPayload) {
  try {
    const response = await fetch(PAYMENT_ENDPOINTS.createSession, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload),
    });

    if (response.ok) {
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        return await response.json();
      }
    }
  } catch {
    // Fallback controlado para entorno local Vite sin runtime serverless
  }

  const provider = PAYMENT_PROVIDERS.find((p) => p.id === orderPayload.provider);
  return {
    ok: true,
    mode: 'integration_ready',
    status: ORDER_STATUSES.PENDING,
    orderId: orderPayload.orderId,
    provider: orderPayload.provider,
    providerName: provider?.name || orderPayload.provider,
    webhookEndpoint: provider?.webhookPath || null,
    checkoutUrl: null,
    message:
      'Orden registrada en estado pendiente. Conecta las variables de entorno de esta pasarela en Vercel para redirigir automáticamente al cobro en vivo.',
  };
}
