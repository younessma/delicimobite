import React from 'react';
import { useApp } from '../context/AppContext';
import { ABOUT_EDITORIAL_IMAGE } from '../data/menuCatalog';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  const { t } = useApp();

  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-white border-y border-[#171717]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Editorial Culinary Photograph */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] rounded-3xl overflow-hidden border border-[#171717]/10 group">
              <ResilientImage
                src={ABOUT_EDITORIAL_IMAGE}
                alt="Chef finishing a fresh gourmet plate in an open kitchen"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                fallbackTitle="DeliciMobite Culinary Vision"
              />
            </div>
          </div>

          {/* Editorial Brand Copy */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8 py-2">
            <div className="space-y-5">
              <p className="text-xs sm:text-sm font-medium text-[#FF6B35]">
                {t.about.kicker}
              </p>
              <h2
                className="font-display font-extrabold text-[#171717] tracking-tight leading-tight"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
              >
                {t.about.title}
              </h2>
              <p className="text-base text-[#242424]/85 leading-relaxed">
                {t.about.paragraph1}
              </p>
              <p className="text-base text-[#242424]/75 leading-relaxed">
                {t.about.paragraph2}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#171717]/10">
              {t.about.pillars.map((pillar, idx) => (
                <div key={pillar.title} className="space-y-1.5">
                  <span className="font-mono text-xs font-semibold text-[#FF6B35]">
                    0{idx + 1}.
                  </span>
                  <h3 className="font-display font-bold text-sm text-[#171717]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#242424]/70 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
