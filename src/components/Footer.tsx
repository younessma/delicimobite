import React from 'react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const {
    t,
    contactPlaceholders,
    setStoreModalPlatform,
    setLegalModalType,
    showToast,
  } = useApp();

  const handleSocialClick = () => {
    showToast(t.modals.socialPlaceholderMsg);
  };

  return (
    <footer className="bg-[#171717] text-[#FFF8F0] pt-14 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="dark" />
            <p className="text-sm text-[#FFF8F0]/70 leading-relaxed max-w-sm">
              {t.footer.description}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display font-bold text-sm text-[#FFF8F0]">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2 text-xs text-[#FFF8F0]/70">
              <li>
                <a href="#home" className="hover:text-[#FF6B35] transition-colors">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FF6B35] transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#FF6B35] transition-colors">
                  {t.nav.features}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#FF6B35] transition-colors">
                  {t.nav.howItWorks}
                </a>
              </li>
              <li>
                <a href="#app-preview" className="hover:text-[#FF6B35] transition-colors">
                  {t.nav.appPreview}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FF6B35] transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* App Download Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display font-bold text-sm text-[#FFF8F0]">
              {t.footer.platformsTitle}
            </h3>
            <ul className="space-y-2 text-xs text-[#FFF8F0]/70">
              <li>
                <button
                  type="button"
                  onClick={() => setStoreModalPlatform('ios')}
                  className="hover:text-[#FF6B35] transition-colors cursor-pointer"
                >
                  {t.hero.iosBtn}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setStoreModalPlatform('android')}
                  className="hover:text-[#FF6B35] transition-colors cursor-pointer"
                >
                  {t.hero.androidBtn}
                </button>
              </li>
            </ul>
          </div>

          {/* Social Accounts */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display font-bold text-sm text-[#FFF8F0]">
              {t.footer.socialsTitle}
            </h3>
            <ul className="space-y-2 text-xs text-[#FFF8F0]/70">
              <li>
                <button
                  type="button"
                  onClick={handleSocialClick}
                  className="hover:text-[#FF6B35] transition-colors cursor-pointer text-left"
                >
                  Instagram ({contactPlaceholders.instagram})
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleSocialClick}
                  className="hover:text-[#FF6B35] transition-colors cursor-pointer text-left"
                >
                  Facebook ({contactPlaceholders.facebook})
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleSocialClick}
                  className="hover:text-[#FF6B35] transition-colors cursor-pointer text-left"
                >
                  TikTok ({contactPlaceholders.tiktok})
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display font-bold text-sm text-[#FFF8F0]">
              {t.footer.legalTitle}
            </h3>
            <ul className="space-y-2 text-xs text-[#FFF8F0]/70">
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModalType('privacy')}
                  className="hover:text-[#FF6B35] transition-colors cursor-pointer text-left"
                >
                  {t.footer.privacyLink}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModalType('terms')}
                  className="hover:text-[#FF6B35] transition-colors cursor-pointer text-left"
                >
                  {t.footer.termsLink}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF8F0]/55">
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
