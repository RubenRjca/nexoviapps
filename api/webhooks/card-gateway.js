import crypto from 'node:crypto';

function verifyCardWebhook(rawPayload, signatureHeader, secret) {
  if (!signatureHeader || !secret) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawPayload).digest('hex');
  const provided = String(signatureHeader).replace(/^sha256=/i, '').trim();
  if (expected.length !== provided.length) return false;
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(provided));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  }

  const secret = process.env.CARD_GATEWAY_WEBHOOK_SECRET;
  const rawBody = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
  const signature = req.headers['x-signature'] || req.headers['paddle-signature'];

  if (secret && !verifyCardWebhook(rawBody, signature, secret)) {
    return res.status(401).json({ ok: false, error: 'Firma de webhook de tarjeta inválida.' });
  }

  try {
    const event = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const eventName = String(
      event.meta?.event_name || event.event_type || event.type || ''
    ).toLowerCase();

    const orderId =
      event.meta?.custom_data?.orderId ||
      event.data?.custom_data?.orderId ||
      event.orderId ||
      null;

    const mappedStatus =
      eventName.includes('order_created') ||
      eventName.includes('transaction.completed') ||
      eventName.includes('paid')
        ? 'pagado'
        : eventName.includes('failed') || eventName.includes('refunded')
          ? 'fallido'
          : 'pendiente';

    // Aquí puedes persistir el cambio de estado (`pendiente` -> `pagado`) en tu base de datos.
    return res.status(200).json({
      ok: true,
      gateway: process.env.CARD_GATEWAY_PROVIDER || 'international-card',
      orderId,
      status: mappedStatus,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return res.status(400).json({ ok: false, error: 'Evento JSON inválido.' });
  }
}
