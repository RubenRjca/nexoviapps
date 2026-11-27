import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import jpeg from 'jpeg-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.join(projectRoot, 'public');

/**
 * Convierte un archivo .woff a .ttf en memoria usando zlib (sin dependencias externas)
 * para que @resvg/resvg-js renderice tipografía Plus Jakarta Sans nítida en cualquier servidor.
 */
function woffToTtf(buf) {
  const flavor = buf.readUInt32BE(4);
  const numTables = buf.readUInt16BE(12);
  const entrySel = Math.floor(Math.log2(numTables));
  const searchRange = 2 ** entrySel * 16;
  const rangeShift = numTables * 16 - searchRange;

  const tables = [];
  for (let i = 0; i < numTables; i += 1) {
    const off = 44 + i * 20;
    const tag = buf.subarray(off, off + 4);
    const srcOff = buf.readUInt32BE(off + 4);
    const compLen = buf.readUInt32BE(off + 8);
    const origLen = buf.readUInt32BE(off + 12);
    const checksum = buf.readUInt32BE(off + 16);
    const raw = buf.subarray(srcOff, srcOff + compLen);
    const data = compLen < origLen ? zlib.inflateSync(raw) : raw;
    tables.push({ tag, checksum, data });
  }

  let dataOffset = 12 + numTables * 16;
  const header = Buffer.alloc(dataOffset);
  header.writeUInt32BE(flavor, 0);
  header.writeUInt16BE(numTables, 4);
  header.writeUInt16BE(searchRange, 6);
  header.writeUInt16BE(entrySel, 8);
  header.writeUInt16BE(rangeShift, 10);

  const chunks = [header];
  tables.forEach((t, i) => {
    const rec = 12 + i * 16;
    t.tag.copy(header, rec);
    header.writeUInt32BE(t.checksum, rec + 4);
    header.writeUInt32BE(dataOffset, rec + 8);
    header.writeUInt32BE(t.data.length, rec + 12);
    chunks.push(t.data);
    const pad = (4 - (t.data.length % 4)) % 4;
    if (pad) chunks.push(Buffer.alloc(pad));
    dataOffset += t.data.length + pad;
  });
  return Buffer.concat(chunks);
}

let cachedFontFiles = null;
function getFontFiles() {
  if (cachedFontFiles) return cachedFontFiles;
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'nx-fonts-'));
  const fontDir = path.join(projectRoot, 'node_modules', '@fontsource', 'plus-jakarta-sans', 'files');
  const weights = [
    'plus-jakarta-sans-latin-400-normal.woff',
    'plus-jakarta-sans-latin-600-normal.woff',
    'plus-jakarta-sans-latin-700-normal.woff',
    'plus-jakarta-sans-latin-800-normal.woff',
  ];
  const out = [];
  for (const file of weights) {
    const src = path.join(fontDir, file);
    if (fs.existsSync(src)) {
      const dst = path.join(tmpDir, file.replace(/\.woff$/, '.ttf'));
      fs.writeFileSync(dst, woffToTtf(fs.readFileSync(src)));
      out.push(dst);
    }
  }
  cachedFontFiles = out;
  return out;
}

const ISOTIPO_MARK_SVG = `
  <defs>
    <linearGradient id="nxP" x1="28" y1="220" x2="180" y2="36" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#9333EA"/>
      <stop offset="55%" stop-color="#A855F7"/>
      <stop offset="100%" stop-color="#C084FC"/>
    </linearGradient>
    <linearGradient id="nxG" x1="88" y1="224" x2="218" y2="56" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="50%" stop-color="#FACC15"/>
      <stop offset="100%" stop-color="#FDE047"/>
    </linearGradient>
    <linearGradient id="nxB" x1="76" y1="214" x2="206" y2="214" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#A855F7"/>
      <stop offset="55%" stop-color="#D99B78"/>
      <stop offset="100%" stop-color="#FACC15"/>
    </linearGradient>
    <radialGradient id="nxOrb" cx="48%" cy="46%" r="55%">
      <stop offset="0%" stop-color="#C084FC"/>
      <stop offset="45%" stop-color="#D88AB8"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </radialGradient>
    <filter id="nxGlow" x="-45%" y="-45%" width="190%" height="190%">
      <feGaussianBlur stdDeviation="9" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="nxSoft" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="16" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <g id="isotipo-group">
    <path d="M 74 214 H 66 C 48 214 38 204 38 186 V 66 C 38 48 48 38 66 38 H 176" stroke="url(#nxP)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" filter="url(#nxGlow)"/>
    <path d="M 94 214 H 184 C 202 214 212 204 212 186 V 100" stroke="url(#nxB)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" filter="url(#nxGlow)"/>
    <path d="M 46 206 L 120 96 L 135 125 L 185 68 L 136 144 L 118 118 L 62 206 Z" fill="url(#nxP)"/>
    <path d="M 75 198 L 122 134 L 139 156 L 201 64 L 213 73 L 141 180 L 121 155 L 75 198 Z" fill="url(#nxG)"/>
    <circle cx="209" cy="54" r="24" fill="#A855F7" opacity="0.34" filter="url(#nxSoft)"/>
    <circle cx="209" cy="54" r="16" fill="url(#nxOrb)" filter="url(#nxGlow)"/>
  </g>
`;

function buildSocialSvg(variant) {
  if (variant === 'horizontal') {
    // miniatura-1.jpg (1200x670)
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="670" viewBox="0 0 1200 670" fill="none">
      <defs>
        <radialGradient id="bgH" cx="28%" cy="48%" r="72%">
          <stop offset="0%" stop-color="#131937"/>
          <stop offset="55%" stop-color="#080F22"/>
          <stop offset="100%" stop-color="#050A17"/>
        </radialGradient>
        <radialGradient id="auraP" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#A855F7" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#A855F7" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="auraG" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FACC15" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#FACC15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1200" height="670" fill="url(#bgH)"/>
      <circle cx="290" cy="335" r="280" fill="url(#auraP)"/>
      <circle cx="960" cy="180" r="240" fill="url(#auraG)"/>
      <!-- Sutil red de circuitos tech -->
      <g stroke="#94A3B8" stroke-opacity="0.11" stroke-width="1.4">
        <path d="M 860 35 L 990 120 L 1145 80 M 990 120 L 1060 245 L 1190 210"/>
        <path d="M 70 540 L 195 540 L 235 580 L 420 580"/>
        <path d="M 105 585 L 250 585 L 290 625 L 520 625"/>
      </g>
      <circle cx="990" cy="120" r="3" fill="#A855F7" opacity="0.45"/>
      <circle cx="1060" cy="245" r="3" fill="#FACC15" opacity="0.4"/>
      <circle cx="420" cy="580" r="3.5" fill="#A855F7" opacity="0.4"/>
      <g transform="translate(86, 130) scale(1.62)">${ISOTIPO_MARK_SVG}</g>
      <text x="515" y="346" font-family="Plus Jakarta Sans" font-weight="800" font-size="86" letter-spacing="-1.5">
        <tspan fill="#A855F7">Nex</tspan><tspan fill="#F8FAFC">ovia </tspan><tspan fill="#FACC15">Apps</tspan>
      </text>
      <text x="518" y="408" font-family="Plus Jakarta Sans" font-weight="400" font-size="27.5" fill="#CBD5E1" letter-spacing="0.2">
        Tiendas Virtuales y Web Apps en Venezuela
      </text>
    </svg>`;
  }

  if (variant === 'vertical') {
    // miniatura-2.jpg (768x1376) — Historia 9:16
    return `<svg xmlns="http://www.w3.org/2000/svg" width="768" height="1376" viewBox="0 0 768 1376" fill="none">
      <defs>
        <radialGradient id="bgV" cx="50%" cy="42%" r="65%">
          <stop offset="0%" stop-color="#111A36"/>
          <stop offset="60%" stop-color="#070E20"/>
          <stop offset="100%" stop-color="#050915"/>
        </radialGradient>
        <radialGradient id="vP" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#A855F7" stop-opacity="0.30"/>
          <stop offset="100%" stop-color="#A855F7" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="vG" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FACC15" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#FACC15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="768" height="1376" fill="url(#bgV)"/>
      <circle cx="384" cy="525" r="270" fill="url(#vP)"/>
      <circle cx="670" cy="240" r="240" fill="url(#vG)"/>
      <circle cx="120" cy="1160" r="260" fill="url(#vP)"/>
      <!-- Circuitos geométricos luminosos en esquinas -->
      <g stroke-width="2.2" stroke-linecap="round">
        <path d="M 560 0 L 560 205 L 668 295 L 768 215" stroke="#A855F7" stroke-opacity="0.55"/>
        <path d="M 622 0 L 622 155 L 768 35" stroke="#FACC15" stroke-opacity="0.6"/>
        <path d="M 0 1120 L 120 985 L 222 1130 L 222 1376" stroke="#A855F7" stroke-opacity="0.6"/>
        <path d="M 0 1235 L 145 1075 L 265 1245 L 265 1376" stroke="#C084FC" stroke-opacity="0.32"/>
      </g>
      <circle cx="560" cy="205" r="7" fill="#C084FC"/>
      <circle cx="668" cy="295" r="8" fill="#FACC15"/>
      <circle cx="120" cy="985" r="8" fill="#A855F7"/>
      <circle cx="222" cy="1130" r="6" fill="#C084FC"/>
      <g transform="translate(216, 362) scale(1.31)">${ISOTIPO_MARK_SVG}</g>
      <text x="384" y="758" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="78" letter-spacing="1.5">
        <tspan fill="#F8FAFC">NEXOVIA </tspan><tspan fill="#FACC15">APPS</tspan>
      </text>
      <text x="384" y="828" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="400" font-size="37" fill="#E2E8F0">
        Web App Lista en Venezuela
      </text>
    </svg>`;
  }

  // miniatura-3.jpg (1024x1024) — Cuadrada 1:1
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024" fill="none">
    <defs>
      <radialGradient id="bgS" cx="50%" cy="42%" r="65%">
        <stop offset="0%" stop-color="#111A36"/>
        <stop offset="62%" stop-color="#080F21"/>
        <stop offset="100%" stop-color="#050915"/>
      </radialGradient>
      <radialGradient id="sP" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#A855F7" stop-opacity="0.26"/>
        <stop offset="100%" stop-color="#A855F7" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1024" height="1024" fill="url(#bgS)"/>
    <circle cx="512" cy="390" r="300" fill="url(#sP)"/>
    <g transform="translate(320, 200) scale(1.50)">${ISOTIPO_MARK_SVG}</g>
    <text x="512" y="676" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="108" letter-spacing="-1.5">
      <tspan fill="#A855F7">Nexovia </tspan><tspan fill="#F8FAFC">Apps</tspan>
    </text>
    <text x="512" y="772" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="400" font-size="60" fill="#FACC15">
      Dropshipping y Web App
    </text>
  </svg>`;
}

function renderSvgToJpeg(svgString, quality = 88) {
  const resvg = new Resvg(svgString, {
    font: {
      fontFiles: getFontFiles(),
      loadSystemFonts: false,
    },
  });
  const rendered = resvg.render();
  return jpeg.encode(
    {
      data: Buffer.from(rendered.pixels),
      width: rendered.width,
      height: rendered.height,
    },
    quality
  ).data;
}

function renderIsotipoPng(size) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 256 256" fill="none">
    <rect width="256" height="256" rx="44" fill="#060B19"/>
    ${ISOTIPO_MARK_SVG}
  </svg>`;
  const resvg = new Resvg(svg, { font: { loadSystemFonts: false } });
  return resvg.render().asPng();
}

// 1. Generar íconos PNG de PWA solo si no existen en disco
const iconTargets = [
  { rel: 'favicon.png', size: 64 },
  { rel: 'icons/apple-touch-icon.png', size: 180 },
  { rel: 'icons/icon-192.png', size: 192 },
  { rel: 'icons/icon-512.png', size: 512 },
];
for (const { rel, size } of iconTargets) {
  const full = path.join(publicDir, rel);
  if (!fs.existsSync(full)) {
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, renderIsotipoPng(size));
  }
}

// 2. Garantizar las 3 miniaturas en /public/ (preserva tus imágenes originales si ya están en disco)
const socialPairs = [
  { primary: 'miniatura-1.jpg', alias: 'og-preview.jpg', variant: 'horizontal' },
  { primary: 'miniatura-2.jpg', alias: 'story-preview.jpg', variant: 'vertical' },
  { primary: 'miniatura-3.jpg', alias: 'square-preview.jpg', variant: 'square' },
];
for (const { primary, alias, variant } of socialPairs) {
  const primaryPath = path.join(publicDir, primary);
  const aliasPath = path.join(publicDir, alias);
  if (!fs.existsSync(primaryPath)) {
    if (fs.existsSync(aliasPath)) {
      fs.copyFileSync(aliasPath, primaryPath);
    } else {
      fs.writeFileSync(primaryPath, renderSvgToJpeg(buildSocialSvg(variant)));
    }
  }
  if (!fs.existsSync(aliasPath)) {
    fs.copyFileSync(primaryPath, aliasPath);
  }
}

// 3. Emitir manifiesto de medios eligiendo WebP oficiales cuando existen o SVG en despliegues de texto
const pickAsset = (webpRel, svgRel) =>
  fs.existsSync(path.join(publicDir, webpRel)) ? `/${webpRel}` : `/${svgRel}`;

const manifest = {
  isotipo: pickAsset('brand/isotipo-nexovia-apps.webp', 'brand/isotipo-nexovia-apps.svg'),
  logo: pickAsset('brand/logo-nexovia-apps.webp', 'brand/logo-nexovia-apps.svg'),
  heroEcosystem: pickAsset('visuals/hero-ecosystem.webp', 'visuals/hero-ecosystem.svg'),
  isometricInfra: pickAsset('visuals/isometric-infra.webp', 'visuals/isometric-infra.svg'),
};

const manifestOutPath = path.join(projectRoot, 'src', 'config', 'mediaManifest.js');
fs.mkdirSync(path.dirname(manifestOutPath), { recursive: true });
fs.writeFileSync(manifestOutPath, `export const MEDIA = ${JSON.stringify(manifest, null, 2)};\n`, 'utf-8');
