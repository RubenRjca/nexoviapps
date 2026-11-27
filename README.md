# Nexovia Apps — Tiendas Virtuales y Web Apps (PWA) en Venezuela (v1.1)

Plataforma independiente de tiendas virtuales y Web Apps instalables (**PWA**), 100% autoadaptables (celular, tablet, laptop, PC y Smart TV), conectadas a **Dropanas**, **Dropi** u otros distribuidores operativos en Venezuela.

> **Nota de aislamiento:** Este repositorio y el proyecto de Vercel `nexovia-apps` son completamente independientes de `nexoviastore`.

---

## Novedades en la versión 1.1

1. **Dominio Propio en Plan Escala VIP:**
   - **Plan Escala VIP** incluye **Dominio propio (`.com`) el 1er año** + SSL automático.
   - **Plan Nicho / Catálogo** y **Plan Dropshipping Pro** operan con subdominio profesional incluido de Nexovia Apps (con posibilidad de subir a VIP en cualquier momento).
   - Módulo interactivo **Dominio Personalizado** en `#demo-dashboard`: bloqueado con candado en Nicho y Dropshipping Pro (`Disponible en Plan Escala VIP`) y activo en Escala VIP con auto-limpieza (`https://`, `www.`, espacios y mayúsculas) y validación estricta de formato (`src/utils/domainValidator.js`).
2. **Flujo Selección de Plan + Checkout Profesional de Pagos:**
   - Al elegir cualquiera de los 3 planes se preselecciona en Onboarding con resumen financiero claro (**Implementación inicial** + referencia de **Mantenimiento mensual**) y acceso al paso 5 **Checkout / Pago** (`src/components/CheckoutPanel.jsx`).
   - 3 pasarelas modulares sin exponer datos bancarios ni personales (`src/config/payments.js`):
     1. **Pago Móvil Automático (Bolívares)** — Ubii Pagos / C2P (`/api/webhooks/ubii`)
     2. **Binance Pay (USDT / Cripto)** — Binance Pay Merchant API (`/api/webhooks/binance-pay`)
     3. **Tarjeta Internacional (Visa / Mastercard)** — Lemon Squeezy / Paddle (`/api/webhooks/card-gateway`)
   - Endpoint de sesión `/api/payments/create-session` + `.env.example` listo para conectar credenciales paso a paso en Vercel.
3. **Vistas Previas Sociales (Open Graph + Historias):**
   - `public/og-preview.jpg` (16:9 horizontal, `1200×670`) enlazado con metaetiquetas Open Graph y Twitter Card (`summary_large_image`) en `index.html`.
   - `public/story-preview.jpg` (9:16 vertical) descargable desde el footer para historias de WhatsApp e Instagram.
   - `public/square-preview.jpg` (1:1 cuadrado) para publicaciones en redes.

---

## Desarrollo local

```bash
npm install
npm run dev
```

Compilación de producción:

```bash
npm run build
npm run preview
```

---

## Configuración de credenciales de pago en Vercel

1. Copia `.env.example` como referencia.
2. En Vercel, abre el proyecto **`nexovia-apps`** → **Settings** → **Environment Variables**.
3. Agrega las claves de cada pasarela a medida que las actives (Ubii Pagos, Binance Pay, Lemon Squeezy / Paddle) y configura las URLs de webhook:
   - `https://nexovia-apps.vercel.app/api/webhooks/ubii`
   - `https://nexovia-apps.vercel.app/api/webhooks/binance-pay`
   - `https://nexovia-apps.vercel.app/api/webhooks/card-gateway`

---

## Conectar repositorio en GitHub con Vercel (`nexovia-apps`)

```bash
git remote add origin https://github.com/RubenRjca/nexovia-apps.git
git branch -M main
git push -u origin main
```

Luego en Vercel vincula **únicamente** el proyecto **`nexovia-apps`** a `RubenRjca/nexovia-apps`.
