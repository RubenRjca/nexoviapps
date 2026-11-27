/**
 * Configuración centralizada de planes, precios referenciales, dominio y textos comerciales
 * de Nexovia Apps. Ajusta aquí precios, límites y beneficios sin tocar los componentes.
 */

export const BRAND_CONFIG = {
  name: 'Nexovia Apps',
  siteUrl: 'https://nexovia-apps.vercel.app',
  tagline: 'Tiendas Virtuales & Web Apps (PWA) listas para vender en Venezuela',
  referenceStoreName: 'nexoviastore',
  salesWhatsAppPlaceholder: '584120000000',
  pricingDisclaimer:
    'Precios referenciales de mercado para la versión inicial. Pueden ajustarse directamente desde la configuración central antes del lanzamiento público.',
};

export const NAV_LINKS = [
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Comparativa', href: '#comparativa' },
  { label: 'Planes', href: '#planes' },
  { label: 'Demo Dashboard', href: '#demo-dashboard' },
  { label: 'Onboarding y Pago', href: '#onboarding' },
];

export const CAPABILITIES = [
  {
    id: 'pwa',
    icon: 'Smartphone',
    accent: 'purple',
    title: 'Web App Instalable (PWA)',
    description:
      'Tus clientes instalan tu tienda directo en la pantalla de inicio con tu ícono oficial, sin depender de Play Store ni App Store.',
    badge: 'Sin comisiones de tiendas',
  },
  {
    id: 'responsive',
    icon: 'MonitorSmartphone',
    accent: 'gold',
    title: '100% Autoadaptable',
    description:
      'Interfaz fluida diseñada para verse impecable en celulares, tablets, laptops, PC de escritorio y Smart TV.',
    badge: '5 tipos de pantalla',
  },
  {
    id: 'portal',
    icon: 'Sparkles',
    accent: 'purple',
    title: 'Portal Controlado con IA Comercial',
    description:
      'Sube productos respetando tu cupo diario y mensual. El sistema redacta fichas persuasivas y publica sin tocar el resto de tu tienda.',
    badge: 'Cero riesgo técnico',
  },
  {
    id: 'guia',
    icon: 'BookOpenCheck',
    accent: 'gold',
    title: 'Dropshipping VE + Guía PDF',
    description:
      'Integración o asesoría para Dropanas, Dropi u otros distribuidores operativos en Venezuela, junto a una Guía PDF práctica paso a paso.',
    badge: 'Operación real probada',
  },
];

export const COMPARISON_ROWS = [
  {
    dimension: 'Tiempo para salir a vender',
    diyAi: 'Semanas peleando con prompts, errores de diseño, deploys fallidos y código roto.',
    nexovia: 'Montaje rápido sobre una arquitectura real probada (base nexoviastore) personalizada con tu marca.',
  },
  {
    dimension: 'Integración de dropshipping VE',
    diyAi: 'Sin conexión real a distribuidores locales, webhooks rotos o sin saber cómo configurar tu cuenta.',
    nexovia: 'Conexión o asesoría guiada con Dropanas, Dropi u otro proveedor operativo en Venezuela.',
  },
  {
    dimension: 'Estabilidad, seguridad y caídas',
    diyAi: 'Cualquier ajuste puede tumbar el carrito, exponer credenciales o dañar la vista móvil.',
    nexovia: 'Instancia aislada, mantenimiento mensual continuo y entorno blindado sin exponer herramientas internas.',
  },
  {
    dimension: 'Carga y presentación de productos',
    diyAi: 'Editar código a mano o publicar fichas genéricas que no convencen al comprador.',
    nexovia: 'Portal del cliente con cupos controlados y enriquecimiento comercial orientado a convertir ventas.',
  },
  {
    dimension: 'Enfoque del emprendedor',
    diyAi: 'Pierdes horas resolviendo fallas técnicas en lugar de vender.',
    nexovia: 'Te enfocas 100% en elegir buenos productos, atender WhatsApp, cerrar ventas y gestionar pedidos.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Envías tus datos de Onboarding y Checkout',
    description:
      'Seleccionas tu plan, completas tus datos de marca, logotipo, isotipo, distribuidor y primer producto, y confirmas tu pago mediante pasarela automatizada.',
    highlight: 'Formulario guiado + pago seguro en 5 minutos',
  },
  {
    step: '02',
    title: 'Montaje de tu instancia aislada',
    description:
      'Preparamos tu tienda virtual + Web App (PWA) 100% personalizada con tu subdominio profesional (o tu dominio propio .com incluido el 1er año en Plan Escala VIP).',
    highlight: 'Identidad propia y 100% responsive',
  },
  {
    step: '03',
    title: 'Conexión o asesoría con distribuidor',
    description:
      'Enlazamos tu tienda con Dropanas, Dropi u otro proveedor en Venezuela — o te asesoramos en la apertura de tu cuenta si aún no la tienes.',
    highlight: 'Listo para operar en Venezuela',
  },
  {
    step: '04',
    title: 'Entrega con Guía PDF y Portal de Carga',
    description:
      'Recibes tu tienda operativa, tu Guía PDF práctica (elección de productos, control de stock y atención al cliente) y acceso a tu panel de carga controlada.',
    highlight: 'Operación simple y sostenible',
  },
];

export const PLANS = [
  {
    id: 'nicho',
    name: 'Plan Nicho / Catálogo',
    shortName: 'Nicho / Catálogo',
    badge: 'Ideal para catálogo propio',
    popular: false,
    clientType:
      'Emprendimientos de un solo género o línea de productos (productos naturales, artesanía, línea cerrada).',
    setupPrice: '$120 – $150',
    setupReferenceUsd: 135,
    setupUnit: 'USD · pago único',
    monthlyPrice: '$15 – $20',
    monthlyReferenceUsd: 18,
    monthlyUnit: 'USD / mes',
    dailyLimit: 1,
    monthlyLimit: 10,
    initialProducts: 'Hasta 3 productos de su línea',
    dropshippingSupport: 'No (venta directa / WhatsApp)',
    visualChanges: 'No incluidos',
    supportAndGuide: 'Soporte estándar + Guía PDF base',
    pwaMultiDevice: 'Sí (celular, tablet, laptop, PC, TV)',
    hasCustomDomain: false,
    domainShortLabel: 'Subdominio profesional Nexovia Apps incluido',
    domainIncluded:
      'Subdominio profesional de Nexovia Apps incluido (puedes subir a Escala VIP en cualquier momento)',
    ctaLabel: 'Elegir Plan Nicho',
    included: [
      'Tienda virtual + Web App instalable (PWA) autoadaptable',
      'Subdominio profesional de Nexovia Apps incluido (actualizable a VIP)',
      'Personalización completa con tu marca, colores y WhatsApp',
      'Hasta 3 productos iniciales cargados de tu línea',
      'Portal de carga: hasta 1 producto/día (máx. 10/mes)',
      'Soporte estándar + Guía PDF base de operación',
    ],
    lockedPreview: [
      'Integración / asesoría Dropanas o Dropi (en Dropshipping Pro)',
      'Dominio propio (.com) incluido el 1er año (en Escala VIP)',
      'Cambios visuales / banners mensuales (en Escala VIP)',
    ],
  },
  {
    id: 'dropshipping-pro',
    name: 'Plan Dropshipping Pro',
    shortName: 'Dropshipping Pro',
    badge: 'Más Popular',
    popular: true,
    clientType:
      'Comercios que trabajan o quieren trabajar con Dropanas, Dropi u otras plataformas de dropshipping (estilo nexoviastore).',
    setupPrice: '$220 – $260',
    setupReferenceUsd: 240,
    setupUnit: 'USD · pago único',
    monthlyPrice: '$29 – $35',
    monthlyReferenceUsd: 32,
    monthlyUnit: 'USD / mes',
    dailyLimit: 2,
    monthlyLimit: 25,
    initialProducts: '1 producto inicial optimizado',
    dropshippingSupport: 'Sí (Dropanas, Dropi u otro + asesoría apertura)',
    visualChanges: 'Ajustes básicos de mantenimiento',
    supportAndGuide: 'Soporte operativo + Guía PDF Dropshipping VE',
    pwaMultiDevice: 'Sí (celular, tablet, laptop, PC, TV)',
    hasCustomDomain: false,
    domainShortLabel: 'Subdominio profesional Nexovia Apps incluido',
    domainIncluded:
      'Subdominio profesional de Nexovia Apps incluido (puedes subir a Escala VIP en cualquier momento)',
    ctaLabel: 'Elegir Dropshipping Pro',
    included: [
      'Web App (PWA) multi-dispositivo (celular, tablet, PC y Smart TV)',
      'Subdominio profesional de Nexovia Apps incluido (actualizable a VIP)',
      'Conexión con Dropanas, Dropi u otro + asesoría de apertura',
      '1 producto inicial optimizado listo para convertir',
      'Portal de carga: hasta 2 productos/día (máx. 25/mes)',
      'Soporte operativo + Guía PDF Dropshipping Venezuela',
    ],
    lockedPreview: [
      'Dominio propio (.com) incluido el 1er año (en Escala VIP)',
      'Hasta 4 productos/día y 50/mes + 2 banners/mes (en Escala VIP)',
    ],
  },
  {
    id: 'escala-vip',
    name: 'Plan Escala VIP',
    shortName: 'Escala VIP',
    badge: 'Dominio .com + Mayor volumen',
    popular: false,
    clientType:
      'Comercios con mayor movimiento o campañas activas que buscan marca propia con dominio .com, más carga diaria y ajustes visuales.',
    setupPrice: '$350 – $420',
    setupReferenceUsd: 385,
    setupUnit: 'USD · pago único',
    monthlyPrice: '$59 – $75',
    monthlyReferenceUsd: 65,
    monthlyUnit: 'USD / mes',
    dailyLimit: 4,
    monthlyLimit: 50,
    initialProducts: 'Hasta 5 productos iniciales optimizados',
    dropshippingSupport: 'Sí + revisión periódica de conexión',
    visualChanges: 'Hasta 2 cambios visuales o banners/mes',
    supportAndGuide: 'Soporte prioritario + Guía PDF + revisión mensual',
    pwaMultiDevice: 'Sí (celular, tablet, laptop, PC, TV)',
    hasCustomDomain: true,
    domainShortLabel: 'Dominio propio (.com) incluido el 1er año',
    domainIncluded: 'Dominio propio (.com) incluido el 1er año',
    ctaLabel: 'Elegir Escala VIP',
    included: [
      'Dominio propio (.com) incluido el 1er año + SSL automático',
      'Web App (PWA) multi-dispositivo de alto rendimiento',
      'Integración Dropanas/Dropi + revisión periódica de conexión',
      'Hasta 5 productos iniciales optimizados en el montaje',
      'Portal de carga ampliado: hasta 4 productos/día (máx. 50/mes)',
      'Hasta 2 cambios visuales o banners/mes + soporte prioritario',
    ],
    lockedPreview: [],
  },
];

export const COMPARISON_TABLE_ROWS = [
  { label: 'Tipo de cliente', key: 'clientType' },
  { label: 'Montaje (pago único)', key: 'setupPrice', suffix: ' USD' },
  { label: 'Mantenimiento mensual', key: 'monthlyPrice', suffix: ' USD/mes' },
  { label: 'Dominio web', key: 'domainIncluded' },
  { label: 'Web App (PWA) + Multi-dispositivo', key: 'pwaMultiDevice' },
  { label: 'Integración / asesoría distribuidor', key: 'dropshippingSupport' },
  { label: 'Productos cargados en el montaje', key: 'initialProducts' },
  {
    label: 'Límite carga de productos (Dashboard)',
    render: (plan) => `Hasta ${plan.dailyLimit}/día (máx. ${plan.monthlyLimit}/mes)`,
  },
  { label: 'Cambios visuales / banners', key: 'visualChanges' },
  { label: 'Soporte y guía', key: 'supportAndGuide' },
];

export const FAQ_ITEMS = [
  {
    question: '¿Cómo funciona el dominio web según el plan que elija?',
    answer:
      'Los planes Nicho / Catálogo y Dropshipping Pro operan con un subdominio profesional incluido de Nexovia Apps para que salgas a vender de inmediato, con libertad de subir de plan cuando quieras. El Plan Escala VIP incluye tu dominio propio (.com) gratis durante el 1er año con certificado SSL y configuración desde tu panel.',
  },
  {
    question: '¿Qué métodos de pago aceptan para activar mi tienda?',
    answer:
      'Nuestro checkout soporta pagos automatizados con Pago Móvil Automático en bolívares (C2P / pasarela local), Binance Pay en USDT y Tarjeta Internacional (Visa / Mastercard), sin exponer datos bancarios personales y con confirmación automatizada por webhook.',
  },
  {
    question: '¿Necesito saber programar o diseñar para usar Nexovia Apps?',
    answer:
      'No. Nosotros nos encargamos del montaje completo, la configuración técnica y la personalización de tu marca. Tú operas tu catálogo desde un portal guiado, limpio y seguro sin tocar código.',
  },
  {
    question: '¿Qué pasa si todavía no tengo cuenta en Dropanas o Dropi?',
    answer:
      'En los planes Dropshipping Pro y Escala VIP incluimos asesoría práctica para abrir y configurar tu cuenta en Dropanas, Dropi u otro distribuidor operativo en Venezuela, además de nuestra Guía PDF paso a paso.',
  },
  {
    question: '¿Por qué existen límites diarios y mensuales para cargar productos?',
    answer:
      'Los cupos claros garantizan estabilidad técnica, tiempos rápidos de atención y calidad constante en el enriquecimiento comercial de cada producto. Así evitamos saturaciones y te ayudamos a publicar productos seleccionados con estrategia.',
  },
  {
    question: '¿Cómo funciona la Web App instalable (PWA) sin Play Store ni App Store?',
    answer:
      'Cuando tus clientes abren tu tienda desde el navegador en Android, iOS o computadora, pueden instalarla con un toque en su pantalla de inicio usando el isotipo de tu marca. Se abre a pantalla completa como una app real, sin pagar licencias ni esperar aprobaciones de tiendas de aplicaciones.',
  },
];

export const ONBOARDING_OPTIONS = {
  distributors: [
    { id: 'dropanas', label: 'Dropanas' },
    { id: 'dropi', label: 'Dropi' },
    { id: 'otro', label: 'Otro distribuidor' },
    { id: 'ninguno', label: 'Ninguno (Venta directa / catálogo propio)' },
  ],
  accountStatuses: [
    { id: 'activa', label: 'Cuenta activa y lista' },
    { id: 'por-configurar', label: 'Creada, pero por configurar' },
    { id: 'asesoria', label: 'Aún no tengo cuenta — requiero asesoría para crearla' },
  ],
  niches: [
    'Tecnología y Gadgets',
    'Belleza y Cuidado Personal',
    'Hogar Inteligente y Cocina',
    'Moda, Calzado y Accesorios',
    'Salud, Fitness y Bienestar',
    'Productos Naturales / Artesanía',
    'Multi-categoría / Dropshipping General',
    'Otro nicho',
  ],
  colorPalettes: [
    { id: 'nexovia-dark', label: 'Oscuro Tech (Morado + Dorado)', colors: ['#060B19', '#A855F7', '#FACC15'] },
    { id: 'obsidian-cyan', label: 'Obsidiana + Azul Eléctrico', colors: ['#060B19', '#38BDF8', '#2563EB'] },
    { id: 'luxury-gold', label: 'Negro Lujo + Dorado Champagne', colors: ['#0B0B0F', '#F59E0B', '#FDE68A'] },
    { id: 'emerald-clean', label: 'Oscuro Esmeralda + Blanco', colors: ['#071412', '#10B981', '#F8FAFC'] },
    { id: 'rose-boutique', label: 'Boutique Oscuro + Rosa Coral', colors: ['#140914', '#EC4899', '#F472B6'] },
    { id: 'custom', label: 'Personalizado según mi logo', colors: ['#1E293B', '#A855F7', '#F8FAFC'] },
  ],
};
