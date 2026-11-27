const MULTI_PART_TLDS = new Set([
  'com.ve',
  'org.ve',
  'net.ve',
  'info.ve',
  'co.ve',
  'com.co',
  'com.mx',
  'com.ar',
  'com.br',
  'co.uk',
]);

/**
 * Limpia automáticamente lo que escribe o pega el usuario:
 * - Convierte a minúsculas
 * - Elimina espacios en blanco
 * - Quita http:// o https://
 * - Quita www. inicial
 * - Quita rutas o parámetros después de /, ? o #
 */
export function sanitizeDomainInput(rawValue = '') {
  const original = String(rawValue);
  let value = original;

  const hadUppercase = /[A-Z]/.test(original);
  const hadSpaces = /\s/.test(original);

  value = value.toLowerCase().replace(/\s+/g, '');

  const hadProtocol = /^https?:\/\//i.test(value);
  value = value.replace(/^https?:\/\//i, '');

  const hadWww = /^www\./i.test(value);
  value = value.replace(/^www\./i, '');

  const hadPath = /[/?#]/.test(value);
  value = value.split(/[/?#]/)[0];

  // Permitir únicamente caracteres válidos de dominio (letras a-z, números, puntos y guiones)
  const hadInvalidChars = /[^a-z0-9.-]/.test(value);
  value = value.replace(/[^a-z0-9.-]/g, '');

  // Evitar múltiples puntos seguidos al escribir
  value = value.replace(/\.{2,}/g, '.');

  return {
    cleaned: value,
    wasSanitized: hadProtocol || hadWww || hadSpaces || hadUppercase || hadPath || hadInvalidChars,
    flags: {
      hadProtocol,
      hadWww,
      hadSpaces,
      hadUppercase,
      hadPath,
      hadInvalidChars,
    },
  };
}

/**
 * Valida estrictamente que el dominio tenga formato nombre + extensión válida (ej. mitienda.com).
 */
export function validateDomain(rawValue = '') {
  const { cleaned } = sanitizeDomainInput(rawValue);

  if (!cleaned) {
    return {
      valid: false,
      domain: '',
      isDotCom: false,
      tld: '',
      message: 'Escribe el nombre de tu dominio con su extensión (ejemplo: mitienda.com).',
    };
  }

  if (cleaned.startsWith('.') || cleaned.endsWith('.')) {
    return {
      valid: false,
      domain: cleaned,
      isDotCom: false,
      tld: '',
      message: 'El dominio no puede comenzar ni terminar con punto.',
    };
  }

  const labels = cleaned.split('.');
  if (labels.length < 2) {
    return {
      valid: false,
      domain: cleaned,
      isDotCom: false,
      tld: '',
      message: 'Falta la extensión del dominio (por ejemplo: .com, .shop, .store o .com.ve).',
    };
  }

  // Verificar cada etiqueta (1 a 63 caracteres, sin guion al inicio o al final)
  for (let i = 0; i < labels.length; i += 1) {
    const label = labels[i];
    if (!label || label.length > 63) {
      return {
        valid: false,
        domain: cleaned,
        isDotCom: false,
        tld: '',
        message: 'Cada parte del dominio debe tener entre 1 y 63 caracteres.',
      };
    }
    if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) {
      return {
        valid: false,
        domain: cleaned,
        isDotCom: false,
        tld: '',
        message: 'Usa solo letras, números y guiones internos (sin guion al inicio ni al final).',
      };
    }
  }

  const lastTwo = labels.slice(-2).join('.');
  const lastOne = labels[labels.length - 1];
  const tld = MULTI_PART_TLDS.has(lastTwo) ? lastTwo : lastOne;

  // La extensión final debe ser puramente alfabética y tener al menos 2 letras
  if (!/^[a-z]{2,24}$/.test(lastOne)) {
    return {
      valid: false,
      domain: cleaned,
      isDotCom: false,
      tld: '',
      message: 'La extensión del dominio no es válida. Ejemplo correcto: mitienda.com.',
    };
  }

  // El nombre raíz debe existir antes de la extensión
  const rootIndex = MULTI_PART_TLDS.has(lastTwo) ? labels.length - 3 : labels.length - 2;
  if (rootIndex < 0 || labels[rootIndex].length < 2) {
    return {
      valid: false,
      domain: cleaned,
      isDotCom: false,
      tld: '',
      message: 'El nombre principal del dominio debe tener al menos 2 caracteres (ej. mitienda.com).',
    };
  }

  const isDotCom = tld === 'com';

  return {
    valid: true,
    domain: cleaned,
    isDotCom,
    tld,
    message: isDotCom
      ? 'Formato válido. Dominio .com incluido el 1er año en Plan Escala VIP.'
      : `Formato válido (.${tld}). Recuerda que la extensión .com está incluida el 1er año en Escala VIP.`,
  };
}
