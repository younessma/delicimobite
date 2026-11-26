import React, { useEffect, useState } from 'react';
import { Menu, QrCode, ShoppingBag, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { qrSoundPlayer } from '../utils/qrAudio';
import { BrandLogo } from './BrandLogo';
import { LanguageToggle } from './LanguageToggle';

export function Navbar() {
  const { t, cartCount, setIsCartOpen, setIsQrScannerOpen } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#features', label: t.nav.features },
    { href: '#how-it-works', label: t.nav.howItWorks },
    { href: '#app-preview', label: t.nav.appPreview },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#FFF8F0]/95 backdrop-blur-md border-[#171717]/10 shadow-xs'
          : 'bg-[#FFF8F0]/85 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <a
          href="#home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] rounded-lg"
        >
          <BrandLogo variant="light" />
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#242424]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#FF6B35] transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#FF6B35] after:transition-all after:duration-150 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: Language Toggle + Scan QR + Cart + Download CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <LanguageToggle />

          <button
            type="button"
            onClick={() => {
              qrSoundPlayer.unlockFromUserGesture();
              setIsQrScannerOpen(true);
            }}
            aria-label={t.nav.scanQr}
            className="min-h-[40px] px-3 py-2 rounded-xl border border-[#171717]/10 bg-white/80 hover:bg-white hover:border-[#FF6B35] text-[#171717] inline-flex items-center justify-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
          >
            <QrCode className="w-4 h-4 text-[#FF6B35]" />
            <span className="hidden xl:inline text-xs font-semibold">
              {t.nav.scanQr}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`${t.nav.cartLabel} (${cartCount})`}
            className="relative min-h-[40px] min-w-[40px] px-2.5 py-2 rounded-xl border border-[#171717]/10 bg-white/80 hover:bg-white text-[#171717] inline-flex items-center justify-center gap-1.5 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
          >
            <ShoppingBag className="w-4 h-4 text-[#FF6B35]" />
            <span className="text-xs font-mono font-semibold tabular-nums">
              {cartCount}
            </span>
          </button>

          <a
            href="#download"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold rounded-xl bg-[#FF6B35] text-white hover:bg-[#E55520] transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]"
          >
            {t.nav.downloadCta}
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={t.nav.menuToggle}
            className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#171717]/10 bg-white/80 text-[#171717] hover:bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#171717]/10 bg-[#FFF8F0] px-4 py-4 space-y-2">
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="min-h-[44px] px-3 flex items-center rounded-xl text-sm font-medium text-[#242424] hover:bg-[#171717]/5 hover:text-[#FF6B35] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#171717]/10 space-y-2">
            <button
              type="button"
              onClick={() => {
                qrSoundPlayer.unlockFromUserGesture();
                setMobileOpen(false);
                setIsQrScannerOpen(true);
              }}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl border border-[#171717]/15 bg-white text-[#171717] hover:border-[#FF6B35] transition-colors cursor-pointer"
            >
              <QrCode className="w-4 h-4 text-[#FF6B35]" />
              <span>{t.nav.scanQr}</span>
            </button>
            <a
              href="#download"
              onClick={handleLinkClick}
              className="w-full min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold rounded-xl bg-[#FF6B35] text-white hover:bg-[#E55520] transition-colors"
            >
              {t.nav.downloadCta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
