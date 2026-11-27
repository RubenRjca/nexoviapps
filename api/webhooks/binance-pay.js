import crypto from 'node:crypto';

function verifyBinanceSignature({ timestamp, nonce, rawBody, signature, secret }) {
  if (!timestamp || !nonce || !signature || !secret) return false;
  const payload = `${timestamp}\n${nonce}\n${rawBody}\n`;
  const expected = crypto.createHmac('sha512', secret).update(payload).digest('hex').toUpperCase();
  const provided = String(signature).trim().toUpperCase();
  if (expected.length !== provided.length) return false;
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(provided));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ returnCode: 'FAIL', returnMessage: 'Method Not Allowed' });
  }

  const secret = process.env.BINANCE_PAY_WEBHOOK_SECRET;
  const rawBody = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});

  if (secret) {
    const valid = verifyBinanceSignature({
      timestamp: req.headers['binancepay-timestamp'],
      nonce: req.headers['binancepay-nonce'],
      signature: req.headers['binancepay-signature'],
      rawBody,
      secret,
    });
    if (!valid) {
      return res.status(401).json({ returnCode: 'FAIL', returnMessage: 'Invalid signature' });
    }
  }

  try {
    const event = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const bizStatus = String(event.bizStatus || '').toUpperCase();
    const orderData = typeof event.data === 'string' ? JSON.parse(event.data) : event.data || {};
    const orderId = orderData.merchantTradeNo || event.orderId || null;

    const mappedStatus =
      bizStatus === 'PAY_SUCCESS'
        ? 'pagado'
        : bizStatus === 'PAY_CLOSED'
          ? 'expirado'
          : 'pendiente';

    // Aquí puedes actualizar el estado de la orden (`pendiente` -> `pagado`) en tu base de datos.
    return res.status(200).json({
      returnCode: 'SUCCESS',
      returnMessage: null,
      gateway: 'binance-pay',
      orderId,
      status: mappedStatus,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return res.status(400).json({ returnCode: 'FAIL', returnMessage: 'Invalid payload' });
  }
}
