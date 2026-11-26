import React from 'react';
import { useApp } from '../context/AppContext';
import { PhoneScreenId } from '../types/delicimobite';
import { PhoneMockupFrame } from './PhoneMockupFrame';

const SCREEN_ORDER: PhoneScreenId[] = [
  'splash',
  'auth',
  'home',
  'menu',
  'categories',
  'details',
  'cart',
  'checkout',
  'tracking',
  'profile',
];

export function MobileAppPreviewSection() {
  const { t, activePhoneScreen, setActivePhoneScreen } = useApp();

  return (
    <section
      id="app-preview"
      className="py-16 sm:py-24 bg-[#171717] text-[#FFF8F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Heading + 10-Screen Selector Grid */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#FFC857] mb-2">
                {t.appPreview.kicker}
              </p>
              <h2
                className="font-display font-extrabold text-[#FFF8F0] tracking-tight"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
              >
                {t.appPreview.title}
              </h2>
              <p className="mt-3 text-base text-[#FFF8F0]/75 leading-relaxed max-w-2xl">
                {t.appPreview.subtitle}
              </p>
            </div>

            {/* 10 Screen Switcher Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
              {SCREEN_ORDER.map((screenId) => {
                const screenMeta = t.appPreview.screens[screenId];
                const isActive = activePhoneScreen === screenId;

                return (
                  <button
                    key={screenId}
                    type="button"
                    onClick={() => setActivePhoneScreen(screenId)}
                    className={`text-left rounded-2xl p-3.5 border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] ${
                      isActive
                        ? 'bg-[#FF6B35] text-white border-[#FF6B35]'
                        : 'bg-white/5 text-[#FFF8F0] border-white/10 hover:bg-white/10 hover:border-white/25'
                    }`}
                  >
                    <p
                      className={`text-xs font-mono font-semibold ${
                        isActive ? 'text-[#FFF8F0]' : 'text-[#FFC857]'
                      }`}
                    >
                      {screenMeta.label}
                    </p>
                    <p className="font-display font-bold text-sm mt-0.5">
                      {screenMeta.shortTitle}
                    </p>
                    <p
                      className={`mt-1 text-xs leading-snug line-clamp-2 ${
                        isActive ? 'text-white/90' : 'text-[#FFF8F0]/65'
                      }`}
                    >
                      {screenMeta.caption}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side: Interactive Smartphone Frame */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <PhoneMockupFrame />
            <p className="mt-4 text-xs text-[#FFF8F0]/60 text-center">
              {t.appPreview.interactiveHint}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
