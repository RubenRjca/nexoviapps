import React, { useEffect, useState } from 'react';
import { Menu, X, Download, Sparkles } from 'lucide-react';
import { NAV_LINKS } from '../config/plans.js';
import { MEDIA } from '../config/mediaManifest.js';

export default function Navbar({ onStartOnboarding }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    const onAppInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const handleInstallPwa = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstalled(true);
      setInstallPrompt(null);
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#060B19]/88 backdrop-blur-xl border-b border-purple-500/15 shadow-[0_8px_32px_rgba(0,0,0,0.55)]'
          : 'bg-gradient-to-b from-[#060B19]/90 via-[#060B19]/55 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[74px] flex items-center justify-between gap-4">
          {/* Official Isotipo + Brand Wordmark */}
          <a
            href="#inicio"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Nexovia Apps Inicio"
          >
            <div className="relative w-10 h-10 rounded-xl bg-[#0B132B] border border-purple-500/30 p-1 flex items-center justify-center shadow-[0_0_20px_-4px_rgba(168,85,247,0.45)] group-hover:border-yellow-400/50 transition-colors">
              <img
                src={MEDIA.isotipo}
                alt="Isotipo Nexovia Apps"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold tracking-wider text-base sm:text-lg">
                <span className="text-[#A855F7]">NEX</span>
                <span className="text-white">OVIA</span>
              </span>
              <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.28em] text-[#FACC15] uppercase mt-0.5">
                APPS
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gradient-to-r after:from-[#A855F7] after:to-[#FACC15] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            {installPrompt && !installed && (
              <button
                type="button"
                onClick={handleInstallPwa}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-yellow-300 bg-yellow-400/10 border border-yellow-400/30 hover:bg-yellow-400/20 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Instalar App
              </button>
            )}
            <a
              href="#onboarding"
              onClick={onStartOnboarding}
              className="nx-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold tracking-wide"
            >
              <Sparkles className="w-4 h-4" />
              Solicitar mi Tienda
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:border-purple-400/40"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-[#080F24]/98 backdrop-blur-2xl border-b border-purple-500/20 px-4 pt-3 pb-6 space-y-3 shadow-2xl">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-purple-500/10 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-white/10 flex flex-col gap-2.5">
            {installPrompt && !installed && (
              <button
                type="button"
                onClick={handleInstallPwa}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-yellow-300 bg-yellow-400/10 border border-yellow-400/30"
              >
                <Download className="w-4 h-4" />
                Instalar Web App (PWA)
              </button>
            )}
            <a
              href="#onboarding"
              onClick={() => {
                setMenuOpen(false);
                onStartOnboarding?.();
              }}
              className="nx-btn-primary w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-bold"
            >
              <Sparkles className="w-4 h-4" />
              Solicitar mi Tienda
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
