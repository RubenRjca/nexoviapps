import crypto from 'node:crypto';

function verifyHmacSignature(rawPayload, signatureHeader, secret) {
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

  const secret = process.env.UBII_WEBHOOK_SECRET;
  const rawBody = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
  const signature = req.headers['x-ubii-signature'] || req.headers['x-signature'];

  if (secret && !verifyHmacSignature(rawBody, signature, secret)) {
    return res.status(401).json({ ok: false, error: 'Firma de webhook Ubii inválida.' });
  }

  try {
    const event = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const orderId = event.orderId || event.reference || event.data?.reference || null;
    const rawState = String(event.status || event.event || '').toUpperCase();

    const mappedStatus =
      rawState.includes('APPROVED') || rawState.includes('PAID') || rawState.includes('COMPLETED')
        ? 'pagado'
        : rawState.includes('FAILED') || rawState.includes('REJECTED')
          ? 'fallido'
          : 'pendiente';

    // Aquí puedes persistir el cambio de estado (`pendiente` -> `pagado`) en tu base de datos (ej. Supabase).
    return res.status(200).json({
      ok: true,
      gateway: 'ubii-pagomovil',
      orderId,
      status: mappedStatus,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return res.status(400).json({ ok: false, error: 'Evento JSON inválido.' });
  }
}
