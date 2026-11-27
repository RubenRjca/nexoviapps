import React from 'react';
import {
  ArrowRight,
  PlayCircle,
  CheckCircle2,
  Smartphone,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { MEDIA } from '../config/mediaManifest.js';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden"
    >
      {/* Ambient Radial Glows matching Dark-Tech Style */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-[#A855F7]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-24 w-[460px] h-[460px] rounded-full bg-[#FACC15]/10 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 xl:col-span-6 space-y-7 text-left">
            {/* Brand & Positioning Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-400/30 text-xs sm:text-sm font-semibold text-purple-200 shadow-[0_0_24px_-6px_rgba(168,85,247,0.45)]">
              <span className="inline-block w-2 h-2 rounded-full bg-[#FACC15] animate-pulse" />
              <span>Tiendas Virtuales + Web App (PWA) · Venezuela</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-bold text-4xl sm:text-5xl xl:text-[3.55rem] leading-[1.08] tracking-tight text-white">
              Tu tienda virtual{' '}
              <span className="nx-text-gradient">Web App (PWA)</span> lista para
              vender en Venezuela
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Montamos tu tienda virtual instalable en cualquier dispositivo —{' '}
              <strong className="text-white font-semibold">
                celular, tablet, laptop, PC y Smart TV
              </strong>{' '}
              — conectada a{' '}
              <strong className="text-[#FACC15] font-semibold">
                Dropanas, Dropi
              </strong>{' '}
              u otros distribuidores en Venezuela, sobre una arquitectura real
              probada y con tu portal controlado de carga de productos.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <a
                href="#planes"
                className="nx-btn-primary inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold tracking-wide"
              >
                <span>Ver Planes y Empezar</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#demo-dashboard"
                className="nx-btn-secondary inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold"
              >
                <PlayCircle className="w-4 h-4 text-[#FACC15]" />
                <span>Ver Demo del Dashboard</span>
              </a>
            </div>

            {/* Key Value Pillars Strip */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/[0.08]">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                <div className="w-7 h-7 rounded-lg bg-purple-500/15 border border-purple-400/30 flex items-center justify-center shrink-0">
                  <Smartphone className="w-3.5 h-3.5 text-[#C084FC]" />
                </div>
                <span>Instalable sin App Store</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                <div className="w-7 h-7 rounded-lg bg-yellow-500/15 border border-yellow-400/30 flex items-center justify-center shrink-0">
                  <Zap className="w-3.5 h-3.5 text-[#FACC15]" />
                </div>
                <span>Base real nexoviastore</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                <div className="w-7 h-7 rounded-lg bg-purple-500/15 border border-purple-400/30 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C084FC]" />
                </div>
                <span>Guía PDF + Asesoría VE</span>
              </div>
            </div>
          </div>

          {/* Right Holographic Visual Column */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex items-center justify-center">
            {/* Soft Neon Aura behind the 3D artwork */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#A855F7]/25 via-transparent to-[#FACC15]/20 blur-[70px] animate-pulse-glow"
            />

            <div className="relative w-full max-w-[460px] lg:max-w-[500px] mx-auto">
              <img
                src={MEDIA.heroEcosystem}
                alt="Ecosistema 3D de tienda virtual y Web App PWA de Nexovia Apps"
                className="w-full h-auto object-contain nx-visual-blend animate-float-slow select-none drop-shadow-[0_24px_45px_rgba(0,0,0,0.8)]"
                loading="eager"
              />

              {/* Subtle Floating Status Badge Top-Left */}
              <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl nx-card border-purple-400/30 absolute top-8 -left-4 lg:-left-6 shadow-2xl">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#A855F7]/30 to-[#FACC15]/20 border border-purple-400/40 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-[#FACC15]" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-white leading-tight">
                    Dropshipping VE Activo
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Dropanas · Dropi · Otros
                  </p>
                </div>
              </div>

              {/* Subtle Floating Badge Bottom-Right */}
              <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl nx-card border-yellow-400/30 absolute bottom-10 -right-2 lg:-right-4 shadow-2xl">
                <img
                  src={MEDIA.isotipo}
                  alt="Ícono PWA Nexovia Apps"
                  className="w-8 h-8 object-contain"
                />
                <div>
                  <p className="text-[11px] font-bold text-white leading-tight">
                    Web App 100% Responsive
                  </p>
                  <p className="text-[10px] text-[#FACC15] font-medium">
                    Móvil · Tablet · PC · Smart TV
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
