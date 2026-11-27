export const PLAN_DEMO_STATE = {
  nicho: {
    initialDailyUsed: 0,
    initialMonthlyUsed: 4,
    activeStoreStatus: 'Operativa · Venta Directa / WhatsApp',
    connectedProvider: 'Catálogo Directo (sin distribuidor)',
    visualEditsRemaining: '0 / 0 este mes',
    domainMode: 'Subdominio profesional Nexovia Apps',
    defaultSubdomain: 'mi-nicho.nexoviaapps.com',
  },
  'dropshipping-pro': {
    initialDailyUsed: 1,
    initialMonthlyUsed: 11,
    activeStoreStatus: 'Operativa · Sincronizada con Dropanas VE',
    connectedProvider: 'Dropanas / Dropi VE (Activa)',
    visualEditsRemaining: 'Mantenimiento técnico incluido',
    domainMode: 'Subdominio profesional Nexovia Apps',
    defaultSubdomain: 'mi-tienda-pro.nexoviaapps.com',
  },
  'escala-vip': {
    initialDailyUsed: 1,
    initialMonthlyUsed: 18,
    activeStoreStatus: 'Operativa · Prioridad Alta + Dominio .com',
    connectedProvider: 'Dropanas + Dropi VE (Revisión mensual)',
    visualEditsRemaining: '2 / 2 banners disponibles',
    domainMode: 'Dominio propio (.com) incluido el 1er año',
    defaultSubdomain: 'mitienda.com',
  },
};

export const PORTAL_MODULES = [
  {
    id: 'catalog-upload',
    title: 'Carga Segura de Productos',
    description: 'Publica productos individuales con enriquecimiento comercial automático sin alterar el diseño.',
    icon: 'UploadCloud',
    requiredPlans: ['nicho', 'dropshipping-pro', 'escala-vip'],
    unlockLabel: 'Incluido en todos los planes',
  },
  {
    id: 'pwa-monitor',
    title: 'Estado Web App (PWA) Multi-Pantalla',
    description: 'Verificación activa de instalación móvil, rendimiento y respuesta en 5 dispositivos.',
    icon: 'Smartphone',
    requiredPlans: ['nicho', 'dropshipping-pro', 'escala-vip'],
    unlockLabel: 'Incluido en todos los planes',
  },
  {
    id: 'pdf-guide',
    title: 'Guía PDF Operativa',
    description: 'Manual práctico de selección de productos ganadores, control de stock y cierre por WhatsApp.',
    icon: 'FileText',
    requiredPlans: ['nicho', 'dropshipping-pro', 'escala-vip'],
    unlockLabel: 'Incluido en todos los planes',
  },
  {
    id: 'dropshipping-sync',
    title: 'Conexión Dropanas / Dropi VE',
    description: 'Enlace con distribuidor local, validación de catálogo y asesoría de apertura operativa.',
    icon: 'Link2',
    requiredPlans: ['dropshipping-pro', 'escala-vip'],
    unlockLabel: 'Desbloqueado en Dropshipping Pro y Escala VIP',
  },
  {
    id: 'custom-domain',
    title: 'Dominio Personalizado',
    description: 'Activa tu dominio propio (.com) incluido el 1er año con validación de formato, DNS guiado y SSL.',
    icon: 'Globe',
    requiredPlans: ['escala-vip'],
    unlockLabel: 'Disponible en Plan Escala VIP',
  },
  {
    id: 'visual-banners',
    title: 'Banners y Revisión Mensual VIP',
    description: 'Hasta 2 cambios visuales/banners al mes, revisión periódica de conexión y soporte prioritario.',
    icon: 'Palette',
    requiredPlans: ['escala-vip'],
    unlockLabel: 'Disponible en Plan Escala VIP',
  },
];

export const SAMPLE_PRODUCT_PRESETS = [
  {
    id: 'audifonos',
    name: 'Audífonos Inalámbricos Pro ANC',
    price: '$29',
    category: 'Tecnología',
    notes: 'Cancelación activa de ruido, 30h de batería, estuche de carga rápida USB-C, resistentes al sudor.',
  },
  {
    id: 'serum',
    name: 'Sérum Facial Vitamina C + Ácido Hialurónico',
    price: '$18',
    category: 'Belleza y Cuidado',
    notes: 'Ilumina manchas, hidratación profunda 24h, absorción ligera sin sensación grasa, apto uso diario.',
  },
  {
    id: 'licuadora',
    name: 'Mini Licuadora Portátil Recargable USB',
    price: '$24',
    category: 'Hogar y Fitness',
    notes: '6 cuchillas de acero inoxidable, prepara batidos en 30 segundos en oficina o gimnasio, vaso libre de BPA.',
  },
];

export function generateCommercialEnrichment({ name, price, category, notes }) {
  const cleanName = (name || 'Producto Destacado').trim();
  const cleanPrice = (price || '$25').trim();
  const cleanCategory = (category || 'Comercio Digital').trim();
  const rawNotes = (notes || 'Diseño práctico, materiales resistentes y envío rápido en Venezuela.').trim();

  const noteFragments = rawNotes
    .split(/[,.;]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    headline: `${cleanName} — Solución práctica lista para tu día a día`,
    priceTag: cleanPrice,
    category: cleanCategory,
    paraQueSirve: `Diseñado dentro de la categoría ${cleanCategory}, ${cleanName} resuelve una necesidad real de forma rápida, intuitiva y sin complicaciones desde el primer uso.`,
    comoMejoraTuDia: `Ahorra tiempo y eleva tu comodidad diaria gracias a su enfoque práctico: ${
      noteFragments[0] ? noteFragments[0].toLowerCase() : 'rendimiento confiable en cada jornada'
    }, ideal para quienes buscan resultados inmediatos en casa, trabajo o movimiento.`,
    beneficios: [
      noteFragments[0]
        ? `Beneficio clave: ${noteFragments[0].charAt(0).toUpperCase() + noteFragments[0].slice(1)}.`
        : 'Alto rendimiento comprobado para uso diario continuo.',
      noteFragments[1]
        ? `Calidad y respaldo: ${noteFragments[1].charAt(0).toUpperCase() + noteFragments[1].slice(1)}.`
        : 'Acabados duraderos y presentación lista para entregar o regalar.',
      noteFragments[2]
        ? `Ventaja práctica: ${noteFragments[2].charAt(0).toUpperCase() + noteFragments[2].slice(1)}.`
        : 'Atención directa por WhatsApp y despacho coordinado en Venezuela.',
    ],
    isolationGuarantee:
      'Publicado de forma aislada únicamente en tu catálogo activo. El diseño global, checkout y configuración técnica permanecen intactos.',
  };
}

export const DEVICE_PREVIEWS = [
  { id: 'mobile', label: 'Celular', ratio: '390px', tag: 'PWA Instalable' },
  { id: 'tablet', label: 'Tablet', ratio: '768px', tag: 'Catálogo táctil' },
  { id: 'laptop', label: 'Laptop', ratio: '1280px', tag: 'Navegación rápida' },
  { id: 'desktop', label: 'PC', ratio: '1440px', tag: 'Vista amplia' },
  { id: 'tv', label: 'Smart TV', ratio: '1920px+', tag: 'Exhibición HD' },
];
