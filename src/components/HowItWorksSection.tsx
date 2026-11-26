import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  LayoutGrid,
  ShoppingBag,
  Utensils,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MENU_ITEMS } from '../data/menuCatalog';
import { ResilientImage } from './ResilientImage';

const STEP_ICONS = [Download, LayoutGrid, Utensils, CheckCircle2];

export function HowItWorksSection() {
  const { language, t, setActivePhoneScreen } = useApp();
  const [activeStep, setActiveStep] = useState(0);

  const stepPreviewScreens: ('splash' | 'categories' | 'details' | 'tracking')[] = [
    'splash',
    'categories',
    'details',
    'tracking',
  ];

  const handleStepSelect = (idx: number) => {
    setActiveStep(idx);
  };

  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-24 bg-white border-y border-[#171717]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#FF6B35] mb-2">
              {t.howItWorks.kicker}
            </p>
            <h2
              className="font-display font-extrabold text-[#171717] tracking-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              {t.howItWorks.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#242424]/75 max-w-md">
            {t.howItWorks.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Four Interactive Steps */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.howItWorks.steps.map((step, idx) => {
              const Icon = STEP_ICONS[idx];
              const isActive = activeStep === idx;

              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => handleStepSelect(idx)}
                  className={`text-left rounded-2xl p-5 border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] ${
                    isActive
                      ? 'bg-[#171717] text-[#FFF8F0] border-[#171717] shadow-md'
                      : 'bg-[#FFF8F0]/60 text-[#242424] border-[#171717]/10 hover:border-[#FF6B35]/50 hover:bg-[#FFF8F0]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isActive ? 'text-[#FFC857]' : 'text-[#FF6B35]'
                      }`}
                    >
                      {t.howItWorks.stepLabel} {step.number}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        isActive
                          ? 'bg-[#FF6B35] text-white'
                          : 'bg-white text-[#171717] border border-[#171717]/10'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>
                  <h3
                    className={`font-display font-bold text-base ${
                      isActive ? 'text-[#FFF8F0]' : 'text-[#171717]'
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                      isActive ? 'text-[#FFF8F0]/80' : 'text-[#242424]/75'
                    }`}
                  >
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Synchronized Step Smartphone UI Illustration */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[310px] rounded-[2.4rem] bg-[#171717] p-3 shadow-2xl border border-[#171717]/20">
              <div className="rounded-[1.85rem] bg-[#FFF8F0] overflow-hidden min-h-[420px] flex flex-col">
                {/* Hardware Top Bar */}
                <div className="px-5 py-2.5 bg-[#171717] text-[#FFF8F0] flex items-center justify-between text-[10px] font-mono">
                  <span>{t.howItWorks.stepLabel} {t.howItWorks.steps[activeStep].number}</span>
                  <div className="w-14 h-3 rounded-full bg-black border border-white/10" />
                  <span>iOS · Android</span>
                </div>

                {/* Step Dynamic Screen Body */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-medium text-[#FF6B35]">
                      {t.howItWorks.steps[activeStep].previewCaption}
                    </p>
                    <h4 className="font-display font-bold text-lg text-[#171717] mt-0.5">
                      {t.howItWorks.steps[activeStep].previewTitle}
                    </h4>

                    {activeStep === 0 && (
                      <div className="mt-5 rounded-2xl bg-[#171717] text-[#FFF8F0] p-5 text-center space-y-4">
                        <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FF6B35] flex items-center justify-center text-white shadow-md">
                          <Download className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-display font-bold text-base">DeliciMobite</p>
                          <p className="text-xs text-[#FFF8F0]/70 mt-1">
                            {t.appPreview.phoneUi.splashTagline}
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] font-semibold">
                          <span className="py-2 rounded-xl bg-white/10">App Store</span>
                          <span className="py-2 rounded-xl bg-white/10">Google Play</span>
                        </div>
                      </div>
                    )}

                    {activeStep === 1 && (
                      <div className="mt-4 grid grid-cols-2 gap-2.5">
                        {MENU_ITEMS.slice(0, 4).map((dish) => (
                          <div
                            key={dish.id}
                            className="rounded-xl bg-white border border-[#171717]/10 overflow-hidden"
                          >
                            <div className="h-16 w-full">
                              <ResilientImage
                                src={dish.image}
                                alt={dish.name[language]}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <p className="p-2 text-[11px] font-semibold text-[#171717] truncate">
                              {dish.name[language]}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeStep === 2 && (
                      <div className="mt-4 rounded-2xl bg-white border border-[#171717]/10 overflow-hidden">
                        <div className="h-32 w-full">
                          <ResilientImage
                            src={MENU_ITEMS[0].image}
                            alt={MENU_ITEMS[0].name[language]}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-3 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-display font-bold text-sm text-[#171717]">
                              {MENU_ITEMS[0].name[language]}
                            </span>
                            <span className="font-mono text-xs font-bold text-[#FF6B35]">
                              85 MAD
                            </span>
                          </div>
                          <p className="text-[11px] text-[#242424]/70 line-clamp-2">
                            {MENU_ITEMS[0].description[language]}
                          </p>
                          <div className="pt-1 flex items-center justify-between text-[11px] font-semibold text-[#171717]">
                            <span>+ {t.foodMenu.addToCart}</span>
                            <ShoppingBag className="w-4 h-4 text-[#FF6B35]" />
                          </div>
                        </div>
                      </div>
                    )}

                    {activeStep === 3 && (
                      <div className="mt-4 rounded-2xl bg-white border border-[#171717]/10 p-4 space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="font-semibold text-[#171717]">
                            {t.appPreview.phoneUi.trackingOrderCode}
                          </span>
                          <span className="text-[#FF6B35] font-semibold">14 min</span>
                        </div>
                        <div className="space-y-2.5 pt-1">
                          {t.appPreview.phoneUi.trackingSteps.map((label, sIdx) => (
                            <div key={label} className="flex items-center gap-2.5 text-xs">
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 ${
                                  sIdx <= 1 ? 'text-[#FF6B35]' : 'text-[#171717]/20'
                                }`}
                              />
                              <span
                                className={
                                  sIdx <= 1
                                    ? 'font-medium text-[#171717]'
                                    : 'text-[#242424]/55'
                                }
                              >
                                {label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <a
                    href="#app-preview"
                    onClick={() => setActivePhoneScreen(stepPreviewScreens[activeStep])}
                    className="mt-4 w-full py-2.5 rounded-xl bg-[#FF6B35] text-white text-xs font-semibold text-center hover:bg-[#E55520] transition-colors block"
                  >
                    {language === 'fr'
                      ? 'Tester cet écran dans l’aperçu'
                      : 'Test this screen in App Preview'}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
