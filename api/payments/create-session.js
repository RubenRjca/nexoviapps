import crypto from 'node:crypto';

const PROVIDER_CONFIG = {
  'ubii-pagomovil': {
    name: 'Pago Móvil Automático (Bolívares)',
    webhookPath: '/api/webhooks/ubii',
    requiredEnv: ['UBII_MERCHANT_ID', 'UBII_API_KEY'],
  },
  'binance-pay': {
    name: 'Binance Pay (USDT / Cripto)',
    webhookPath: '/api/webhooks/binance-pay',
    requiredEnv: ['BINANCE_PAY_API_KEY', 'BINANCE_PAY_SECRET_KEY'],
  },
  'international-card': {
    name: 'Tarjeta Internacional (Visa / Mastercard)',
    webhookPath: '/api/webhooks/card-gateway',
    requiredEnv: ['CARD_GATEWAY_API_KEY', 'CARD_GATEWAY_STORE_ID'],
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const providerId = body.provider;
    const providerMeta = PROVIDER_CONFIG[providerId];

    if (!providerMeta) {
      return res.status(400).json({
        ok: false,
        error: 'Pasarela de pago no soportada.',
      });
    }

    const orderId =
      typeof body.orderId === 'string' && body.orderId.trim()
        ? body.orderId.trim()
        : `NX-${new Date().getFullYear()}-${crypto.randomInt(100000, 999999)}`;

    const missingEnv = providerMeta.requiredEnv.filter((key) => !process.env[key]);

    // Modo modular preparado para conectar credenciales una por una en Vercel
    if (missingEnv.length > 0) {
      return res.status(200).json({
        ok: true,
        mode: 'integration_ready',
        status: 'pendiente',
        orderId,
        provider: providerId,
        providerName: providerMeta.name,
        webhookEndpoint: providerMeta.webhookPath,
        checkoutUrl: null,
        configured: false,
        message:
          'Orden creada en estado pendiente. La pasarela está lista para operar en vivo al agregar sus credenciales en las variables de entorno de Vercel.',
      });
    }

    // Punto de extensión para llamada real a la pasarela cuando las credenciales estén activas:
    // - ubii-pagomovil: POST `${process.env.UBII_API_BASE_URL}/c2p/orders`
    // - binance-pay: POST `${process.env.BINANCE_PAY_API_BASE_URL}/binancepay/openapi/v3/order`
    // - international-card: POST Lemon Squeezy `/v1/checkouts` o Paddle `/transactions`
    const successUrl =
      process.env.PAYMENT_SUCCESS_URL || 'https://nexovia-apps.vercel.app/#onboarding?checkout=success';

    return res.status(200).json({
      ok: true,
      mode: 'live_ready',
      status: 'pendiente',
      orderId,
      provider: providerId,
      providerName: providerMeta.name,
      webhookEndpoint: providerMeta.webhookPath,
      configured: true,
      checkoutUrl: null,
      returnUrl: successUrl,
      message:
        'Credenciales detectadas correctamente. Conecta el payload final del comercio para redirigir al checkout hospedado de la pasarela.',
    });
  } catch {
    return res.status(400).json({
      ok: false,
      error: 'Payload JSON inválido al crear la sesión de pago.',
    });
  }
}
