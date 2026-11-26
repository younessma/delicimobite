import React from 'react';
import { motion } from 'motion/react';
import {
  Clock,
  MapPin,
  ShieldCheck,
  SlidersHorizontal,
  UtensilsCrossed,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const FEATURE_ICONS = [
  Zap,
  UtensilsCrossed,
  ShieldCheck,
  Clock,
  MapPin,
  SlidersHorizontal,
];

export function FeaturesSection() {
  const { t } = useApp();

  return (
    <section id="features" className="py-16 sm:py-24 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium text-[#FF6B35] mb-2">
            {t.features.kicker}
          </p>
          <h2
            className="font-display font-extrabold text-[#171717] tracking-tight"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
          >
            {t.features.title}
          </h2>
          <p className="mt-3 text-base text-[#242424]/75 leading-relaxed">
            {t.features.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.features.items.map((item, idx) => {
            const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-2xl bg-white border border-[#171717]/10 p-6 transition-transform duration-200 hover:-translate-y-1 hover:border-[#FF6B35]/40"
              >
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#FF6B35]/10 text-[#FF6B35] flex items-center justify-center transition-colors duration-200 group-hover:bg-[#FF6B35] group-hover:text-white">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-medium text-[#242424]/55">
                    0{idx + 1} · {item.tag}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#242424]/75 leading-relaxed">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-[#242424]/60 max-w-3xl">
          {t.features.disclaimer}
        </p>
      </div>
    </section>
  );
}
