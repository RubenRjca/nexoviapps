import React, { useState } from 'react';
import {
  ArrowUpRight,
  Smartphone,
  ShieldCheck,
  Globe,
  Download,
  Share2,
  Check,
} from 'lucide-react';
import { NAV_LINKS, BRAND_CONFIG } from '../config/plans.js';
import { MEDIA } from '../config/mediaManifest.js';

export default function Footer() {
  const year = new Date().getFullYear();
  const [linkCopied, setLinkCopied] = useState(false);

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_CONFIG.siteUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2400);
    } catch {}
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#040813] pt-16 pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[1px] bg-gradient-to-r from-transparent via-[#A855F7]/70 to-transparent"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.07]">
          <div className="md:col-span-5 space-y-4">
            <a href="#inicio" className="inline-block" aria-label="Nexovia Apps">
              <img
                src={MEDIA.logo}
                alt="Logotipo oficial de Nexovia Apps"
                className="h-24 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {BRAND_CONFIG.tagline}. Tiendas virtuales instalables tipo App (PWA), autoadaptables a cualquier pantalla y listas para conectar con distribuidores operativos en Venezuela.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full bg-purple-500/10 border border-purple-400/25 text-purple-200">
                <Smartphone className="w-3.5 h-3.5 text-[#FACC15]" />
                PWA Instalable
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/25 text-[#FACC15]">
                <Globe className="w-3.5 h-3.5" />
                Dropshipping VE
              </span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white">
              Navegación
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-[#FACC15] transition-colors inline-flex items-center gap-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  className="text-slate-400 hover:text-[#FACC15] transition-colors"
                >
                  Preguntas Frecuentes
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <div className="nx-card rounded-2xl p-5 border-purple-500/25 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FACC15]">
                <ShieldCheck className="w-4 h-4" />
                <span>Listo para comenzar</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Dedica tu tiempo a vender y atender clientes. Nosotros montamos tu tienda virtual Web App (PWA) sobre una arquitectura probada.
              </p>
              <a
                href="#onboarding"
                className="nx-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold"
              >
                <span>Iniciar Onboarding y Pago</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Recurso discreto para compartir en WhatsApp / Instagram */}
            <div className="rounded-2xl bg-white/[0.025] border border-white/[0.07] px-4 py-3.5 space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Share2 className="w-3.5 h-3.5 text-[#C084FC]" />
                <span>Recursos para compartir</span>
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="/miniatura-2.jpg"
                  download="miniatura-2.jpg"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-lg bg-purple-500/12 border border-purple-400/25 text-purple-200 hover:border-[#FACC15]/50 hover:text-white transition-colors"
                >
                  <Download className="w-3 h-3 text-[#FACC15]" />
                  <span>Historia 9:16 (WhatsApp / IG)</span>
                </a>
                <a
                  href="/miniatura-3.jpg"
                  download="miniatura-3.jpg"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-slate-300 hover:border-purple-400/40 hover:text-white transition-colors"
                >
                  <Download className="w-3 h-3 text-[#C084FC]" />
                  <span>Formato Cuadrado 1:1</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-slate-300 hover:border-yellow-400/40 hover:text-white transition-colors"
                >
                  {linkCopied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-300">Enlace copiado</span>
                    </>
                  ) : (
                    <span>Copiar enlace</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {year} Nexovia Apps. Todos los derechos reservados.</p>
          <p>
            Plataforma independiente · Web App (PWA) 100% autoadaptable para Venezuela.
          </p>
        </div>
      </div>
    </footer>
  );
}
