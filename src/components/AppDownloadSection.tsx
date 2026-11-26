import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download, QrCode, ScanLine, ShieldCheck, Smartphone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MENU_ITEMS } from '../data/menuCatalog';
import { qrSoundPlayer } from '../utils/qrAudio';
import { getAuthorizedMenuQrUrl } from '../utils/qrValidation';
import { ResilientImage } from './ResilientImage';

export function AppDownloadSection() {
  const { language, t, setStoreModalPlatform, setIsQrScannerOpen } = useApp();
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(getAuthorizedMenuQrUrl(), {
      width: 240,
      margin: 2,
      color: {
        dark: '#171717',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, []);

  const handleOpenScanner = () => {
    qrSoundPlayer.unlockFromUserGesture();
    setIsQrScannerOpen(true);
  };

  return (
    <section
      id="download"
      className="py-16 sm:py-24 bg-[#171717] text-[#FFF8F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Download Copy, Store Config Buttons & Interactive QR Code Banner */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs sm:text-sm font-medium text-[#FFC857]">
              {t.download.kicker}
            </p>
            <h2
              className="font-display font-extrabold text-[#FFF8F0] tracking-tight leading-tight"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 3rem)', textWrap: 'balance' }}
            >
              {t.download.headline}
            </h2>
            <p className="text-base text-[#FFF8F0]/80 leading-relaxed max-w-xl">
              {t.download.subtitle}
            </p>

            {/* Platform Buttons (honest store config triggers) */}
            <div className="flex flex-wrap gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => setStoreModalPlatform('ios')}
                className="min-h-[56px] px-5 py-3 rounded-2xl bg-white text-[#171717] hover:bg-[#FFF8F0] inline-flex items-center gap-3 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
              >
                <Smartphone className="w-6 h-6 text-[#FF6B35] shrink-0" />
                <div>
                  <p className="text-xs font-bold leading-tight">{t.download.iosTitle}</p>
                  <p className="text-[11px] text-[#242424]/70">{t.download.iosSubtitle}</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setStoreModalPlatform('android')}
                className="min-h-[56px] px-5 py-3 rounded-2xl bg-[#FF6B35] text-white hover:bg-[#E55520] inline-flex items-center gap-3 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC857]"
              >
                <Smartphone className="w-6 h-6 text-[#FFF8F0] shrink-0" />
                <div>
                  <p className="text-xs font-bold leading-tight">{t.download.androidTitle}</p>
                  <p className="text-[11px] text-white/85">{t.download.androidSubtitle}</p>
                </div>
              </button>
            </div>

            {/* Upgraded Interactive QR Code Banner */}
            <div className="mt-6 rounded-3xl bg-white/5 border border-[#FF6B35]/35 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6 max-w-xl shadow-[0_0_32px_rgba(255,107,53,0.12)]">
              <button
                type="button"
                onClick={handleOpenScanner}
                aria-label={t.download.qrLaunchBtn}
                className="group relative w-32 h-32 rounded-2xl bg-white text-[#171717] flex items-center justify-center shrink-0 p-2 border-2 border-[#FF6B35]/70 shadow-[0_0_20px_rgba(255,107,53,0.35)] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC857]"
              >
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt={t.download.qrTitle}
                    className="w-full h-full object-contain rounded-lg transition-transform duration-200 group-hover:scale-105"
                  />
                ) : (
                  <QrCode className="w-20 h-20 stroke-[1.5]" />
                )}
                {/* Subtle Interactive Laser Bar */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-2 top-3 h-0.5 bg-gradient-to-r from-transparent via-[#FF6B35] to-transparent opacity-80 group-hover:opacity-100"
                />
              </button>

              <div className="space-y-2.5 flex-1 min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#FFC857]">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.download.qrAuthorizedLabel}</span>
                </div>
                <p className="font-display font-bold text-base text-[#FFF8F0]">
                  {t.download.qrTitle}
                </p>
                <p className="text-xs text-[#FFF8F0]/75 leading-relaxed">
                  {t.download.qrCaption}
                </p>
                <p className="text-[11px] font-mono text-[#FFF8F0]/55 truncate">
                  {t.download.qrPlaceholderNote}
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleOpenScanner}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FF6B35] hover:bg-[#E55520] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ScanLine className="w-4 h-4" />
                    <span>{t.download.qrLaunchBtn}</span>
                  </button>

                  {qrDataUrl && (
                    <a
                      href={qrDataUrl}
                      download="delicimobite-menu-qr.png"
                      className="min-h-[42px] px-3.5 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/15 text-[#FFF8F0] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 text-[#FFC857]" />
                      <span>{t.download.qrDownloadBtn}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            <p className="text-xs text-[#FFF8F0]/55 max-w-xl">
              {t.download.badgeNotice}
            </p>
          </div>

          {/* Right Smartphone Preview */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[295px] rounded-[2.5rem] bg-[#242424] p-3 border border-white/15 shadow-2xl">
              <div className="rounded-[2rem] bg-[#FFF8F0] text-[#242424] overflow-hidden">
                <div className="px-5 py-2.5 bg-[#171717] text-[#FFF8F0] flex items-center justify-between text-[10px] font-mono">
                  <span>09:41</span>
                  <div className="w-16 h-3.5 rounded-full bg-black border border-white/10" />
                  <span>DeliciMobite</span>
                </div>

                <div className="p-4 space-y-3">
                  <div className="h-36 rounded-2xl overflow-hidden">
                    <ResilientImage
                      src={MENU_ITEMS[4].image}
                      alt={MENU_ITEMS[4].name[language]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-medium text-[#FF6B35]">
                      {language === 'fr' ? 'Plat du jour' : "Today's Special"}
                    </p>
                    <p className="font-display font-bold text-base text-[#171717]">
                      {MENU_ITEMS[4].name[language]}
                    </p>
                    <p className="text-xs text-[#242424]/70 line-clamp-2">
                      {MENU_ITEMS[4].description[language]}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#171717]/10 flex items-center justify-between">
                    <span className="font-mono font-bold text-sm text-[#171717]">
                      {MENU_ITEMS[4].defaultPriceMad} MAD
                    </span>
                    <a
                      href="#app-preview"
                      className="px-3.5 py-2 rounded-xl bg-[#FF6B35] text-white text-xs font-semibold hover:bg-[#E55520] transition-colors"
                    >
                      {language === 'fr' ? 'Aperçu' : 'Preview'}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
