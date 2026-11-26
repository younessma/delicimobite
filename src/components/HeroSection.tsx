import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, CheckCircle2, Clock, Plus, Search, Smartphone, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HERO_SPREAD_IMAGE, MENU_ITEMS } from '../data/menuCatalog';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const { language, t, setStoreModalPlatform, addToCart, getItemPrice, setActivePhoneScreen } =
    useApp();

  const featuredDish = MENU_ITEMS[0];
  const secondaryDish = MENU_ITEMS[1];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FFF8F0] pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-[#171717]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-xs sm:text-sm font-medium text-[#FF6B35] tracking-wide">
              {t.hero.kicker}
            </p>

            <h1
              className="font-display font-extrabold text-[#171717] tracking-tight leading-[1.05]"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
                textWrap: 'balance',
              }}
            >
              {t.hero.headline}
            </h1>

            <p className="text-base sm:text-lg text-[#242424]/80 leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>

            {/* Primary & Platform Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStoreModalPlatform('ios')}
                className="min-h-[48px] px-5 py-3 rounded-xl bg-[#171717] text-[#FFF8F0] hover:bg-[#242424] text-sm font-semibold inline-flex items-center gap-2.5 transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
              >
                <Smartphone className="w-4 h-4 text-[#FFC857]" />
                <span>{t.hero.iosBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => setStoreModalPlatform('android')}
                className="min-h-[48px] px-5 py-3 rounded-xl bg-[#FF6B35] text-white hover:bg-[#E55520] text-sm font-semibold inline-flex items-center gap-2.5 transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]"
              >
                <Smartphone className="w-4 h-4" />
                <span>{t.hero.androidBtn}</span>
              </button>

              <a
                href="#app-preview"
                onClick={() => setActivePhoneScreen('home')}
                className="min-h-[48px] px-5 py-3 rounded-xl border border-[#171717]/15 bg-white text-[#171717] hover:border-[#FF6B35] hover:text-[#FF6B35] text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
              >
                <span>{t.hero.discoverBtn}</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </div>

            <p className="text-xs text-[#242424]/60 pt-1">
              {t.hero.platformNote}
            </p>
          </motion.div>

          {/* Right Visual Stage: Gourmet Photography + Realistic Smartphone Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#171717]/10 bg-[#171717] shadow-xl aspect-[16/11] sm:aspect-[16/10]">
              <ResilientImage
                src={HERO_SPREAD_IMAGE}
                alt="DeliciMobite gourmet burgers, pizza, salad, and dessert spread"
                className="w-full h-full object-cover"
                fallbackTitle="DeliciMobite Culinary Spread"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/20 to-transparent"
                aria-hidden="true"
              />

              {/* Subtle food highlight caption at bottom-left of backdrop */}
              <div className="absolute bottom-5 left-5 right-5 sm:right-auto max-w-xs text-[#FFF8F0]">
                <div className="flex items-center gap-2 text-xs font-medium text-[#FFC857] mb-1">
                  <Star className="w-3.5 h-3.5 fill-[#FFC857]" />
                  <span>DeliciMobite Kitchen Preview</span>
                </div>
                <p className="text-sm font-medium text-[#FFF8F0]/90">
                  {language === 'fr'
                    ? 'Burgers briochés, pizzas au feu de bois, salades fraîches et pâtisseries.'
                    : 'Brioche burgers, wood-fired pizza, crisp salads, and artisan desserts.'}
                </p>
              </div>
            </div>

            {/* Floating Realistic Smartphone Mockup */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-6 sm:mt-0 sm:absolute sm:-bottom-8 sm:right-6 w-full max-w-[290px] mx-auto sm:mx-0 rounded-[2.2rem] bg-[#171717] p-2.5 shadow-2xl border border-white/15"
            >
              <div className="rounded-[1.7rem] bg-[#FFF8F0] overflow-hidden text-[#242424]">
                {/* Dynamic Island / Status Bar */}
                <div className="px-4 pt-2.5 pb-2 flex items-center justify-between bg-[#171717] text-[#FFF8F0]">
                  <span className="text-[10px] font-mono tabular-nums">09:41</span>
                  <div className="w-16 h-3.5 rounded-full bg-black border border-white/10" />
                  <span className="text-[10px] font-mono">5G</span>
                </div>

                {/* App Header inside Hero Phone */}
                <div className="px-3.5 pt-3 pb-2.5 bg-[#171717] text-[#FFF8F0]">
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-sm">
                      Delici<span className="text-[#FF6B35]">Mobite</span>
                    </span>
                    <span className="text-[10px] text-[#FFC857] font-medium">
                      {t.hero.mockupTag}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-white/10 px-2.5 py-1.5 text-[11px] text-[#FFF8F0]/75">
                    <Search className="w-3.5 h-3.5 text-[#FF6B35] shrink-0" />
                    <span className="truncate">{t.appPreview.phoneUi.homeSearchPlaceholder}</span>
                  </div>
                </div>

                {/* Featured Dish Card inside Hero Phone */}
                <div className="p-3 space-y-2.5">
                  <div className="rounded-2xl bg-white border border-[#171717]/10 overflow-hidden shadow-xs">
                    <div className="h-24 w-full overflow-hidden">
                      <ResilientImage
                        src={featuredDish.image}
                        alt={featuredDish.name[language]}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-display font-bold text-xs text-[#171717] leading-tight">
                            {featuredDish.name[language]}
                          </p>
                          <div className="mt-1 flex items-center gap-1.5 text-[10px] text-[#242424]/65">
                            <Clock className="w-3 h-3 text-[#FF6B35]" />
                            <span>{t.hero.mockupDeliveryEta}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => addToCart(featuredDish)}
                          aria-label={t.foodMenu.addToCart}
                          className="w-7 h-7 rounded-lg bg-[#FF6B35] text-white flex items-center justify-center hover:bg-[#E55520] transition-colors shrink-0 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="mt-2 pt-1.5 border-t border-[#171717]/8 flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#171717]">
                          {getItemPrice(featuredDish)} MAD
                        </span>
                        <span className="text-[10px] text-[#242424]/55">
                          {language === 'fr' ? 'Tarif démo' : 'Demo price'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Mini Secondary Row */}
                  <div className="flex items-center gap-2.5 rounded-xl bg-white border border-[#171717]/10 p-2">
                    <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                      <ResilientImage
                        src={secondaryDish.image}
                        alt={secondaryDish.name[language]}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold text-[#171717] truncate">
                        {secondaryDish.name[language]}
                      </p>
                      <p className="text-[10px] font-mono tabular-nums text-[#FF6B35] font-medium">
                        {getItemPrice(secondaryDish)} MAD
                      </p>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#171717]/30 shrink-0" />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
