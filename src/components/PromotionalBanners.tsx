import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  MENU_ITEMS,
  TRADITIONAL_DISH_IMAGE,
} from '../data/menuCatalog';
import { ResilientImage } from './ResilientImage';

export function PromotionalBanners() {
  const { t, setActivePhoneScreen } = useApp();

  const banners = [
    {
      id: 'promo-1',
      title: t.promoBanners.banner1Title,
      subtitle: t.promoBanners.banner1Subtitle,
      cta: t.promoBanners.banner1Cta,
      href: '#menu-preview',
      image: TRADITIONAL_DISH_IMAGE,
      onClick: undefined,
      spanClass: 'lg:col-span-6',
    },
    {
      id: 'promo-2',
      title: t.promoBanners.banner2Title,
      subtitle: t.promoBanners.banner2Subtitle,
      cta: t.promoBanners.banner2Cta,
      href: '#app-preview',
      image: MENU_ITEMS[1].image,
      onClick: () => setActivePhoneScreen('menu'),
      spanClass: 'lg:col-span-6',
    },
    {
      id: 'promo-3',
      title: t.promoBanners.banner3Title,
      subtitle: t.promoBanners.banner3Subtitle,
      cta: t.promoBanners.banner3Cta,
      href: '#download',
      image: MENU_ITEMS[7].image,
      onClick: undefined,
      spanClass: 'lg:col-span-12',
    },
  ];

  return (
    <section aria-label="Promotions" className="py-8 sm:py-12 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {banners.map((banner, idx) => (
            <div
              key={banner.id}
              className={`${banner.spanClass} group relative overflow-hidden rounded-3xl border border-[#171717]/10 bg-[#171717] ${
                idx === 2 ? 'min-h-[240px] sm:min-h-[270px]' : 'min-h-[260px] sm:min-h-[300px]'
              }`}
            >
              <ResilientImage
                src={banner.image}
                alt={banner.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#171717]/90 via-[#171717]/65 to-[#171717]/20"
                aria-hidden="true"
              />

              <div className="relative z-10 h-full p-7 sm:p-9 flex flex-col justify-between max-w-xl">
                <div>
                  <h3
                    className="font-display font-extrabold text-[#FFF8F0] tracking-tight leading-tight"
                    style={{
                      fontSize: 'clamp(1.35rem, 2.4vw, 2rem)',
                      textWrap: 'balance',
                    }}
                  >
                    {banner.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#FFF8F0]/85 leading-relaxed">
                    {banner.subtitle}
                  </p>
                </div>

                <div className="pt-6">
                  <a
                    href={banner.href}
                    onClick={banner.onClick}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FF6B35] hover:bg-[#E55520] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC857]"
                  >
                    <span>{banner.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
