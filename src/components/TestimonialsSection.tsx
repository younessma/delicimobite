import React from 'react';
import { Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_TESTIMONIALS } from '../data/menuCatalog';

export function TestimonialsSection() {
  const { language, t } = useApp();

  return (
    <section className="py-16 sm:py-24 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs sm:text-sm font-medium text-[#FF6B35] mb-2">
            {t.testimonials.kicker}
          </p>
          <h2
            className="font-display font-extrabold text-[#171717] tracking-tight"
            style={{ fontSize: 'clamp(1.65rem, 3vw, 2.4rem)', textWrap: 'balance' }}
          >
            {t.testimonials.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#242424]/75">
            {t.testimonials.subtitle}
          </p>
          <p className="mt-2 text-xs font-mono font-semibold text-[#171717]/65">
            {t.testimonials.demoTag}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEMO_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl bg-white border border-[#171717]/10 p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div
                  className="flex items-center gap-1"
                  aria-label={`${item.rating} / 5`}
                >
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#FFC857] text-[#FFC857]"
                    />
                  ))}
                </div>
                <p className="text-sm text-[#242424]/85 leading-relaxed">
                  “{item.quote[language]}”
                </p>
              </div>

              <div className="pt-4 border-t border-[#171717]/8">
                <p className="font-display font-bold text-sm text-[#171717]">
                  {item.name}
                </p>
                <p className="text-xs text-[#242424]/60 mt-0.5">{item.city}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
