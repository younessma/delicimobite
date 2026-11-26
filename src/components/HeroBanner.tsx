import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COMBO_MEAL_IMAGE } from '../data/menuCatalog';
import { BrandLogo } from './BrandLogo';
import { ResilientImage } from './ResilientImage';

export function HeroBanner() {
  const { t, setActivePhoneScreen } = useApp();

  return (
    <section className="py-10 sm:py-14 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl bg-[#171717] border border-[#171717]/15 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Copy & Brand Identity */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 relative z-10">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <BrandLogo variant="dark" size="sm" />
                  <span className="text-xs font-medium text-[#FFC857]">
                    {t.heroBanner.kicker}
                  </span>
                </div>

                <h2
                  className="font-display font-extrabold text-[#FFF8F0] tracking-tight leading-[1.06]"
                  style={{
                    fontSize: 'clamp(1.85rem, 3.4vw, 3rem)',
                    textWrap: 'balance',
                  }}
                >
                  {t.heroBanner.headline}
                </h2>

                <p className="text-sm sm:text-base text-[#FFF8F0]/80 leading-relaxed max-w-lg">
                  {t.heroBanner.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#menu-preview"
                  className="min-h-[48px] px-5 py-3 rounded-xl bg-[#FF6B35] hover:bg-[#E55520] text-white text-xs sm:text-sm font-bold tracking-wide inline-flex items-center gap-2 transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC857]"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{t.heroBanner.orderNowBtn}</span>
                </a>

                <a
                  href="#app-preview"
                  onClick={() => setActivePhoneScreen('home')}
                  className="min-h-[48px] px-5 py-3 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 text-[#FFF8F0] text-xs sm:text-sm font-bold tracking-wide inline-flex items-center gap-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
                >
                  <span>{t.heroBanner.discoverAppBtn}</span>
                  <ArrowRight className="w-4 h-4 text-[#FFC857]" />
                </a>
              </div>
            </div>

            {/* Right Full-Bleed Culinary Photography */}
            <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] overflow-hidden group">
              <ResilientImage
                src={COMBO_MEAL_IMAGE}
                alt="DeliciMobite complete gourmet meal combo"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#171717] via-[#171717]/20 to-transparent lg:block hidden"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#171717]/70 via-transparent to-transparent lg:hidden"
                aria-hidden="true"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
