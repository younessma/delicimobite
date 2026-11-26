import React, { useState } from 'react';
import { Check, Clock, Pencil, Plus, Smartphone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuCatalog';
import { MenuCategoryId } from '../types/delicimobite';
import { ResilientImage } from './ResilientImage';

export function FoodMenuSection() {
  const {
    language,
    t,
    addToCart,
    getItemPrice,
    updateItemPrice,
    setSelectedProduct,
    setActivePhoneScreen,
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId | 'all'>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftPrice, setDraftPrice] = useState<string>('');

  const filteredItems =
    selectedCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const startEditingPrice = (id: string, currentPrice: number) => {
    setEditingId(id);
    setDraftPrice(String(currentPrice));
  };

  const commitPriceEdit = (id: string) => {
    const parsed = Number(draftPrice);
    if (Number.isFinite(parsed) && parsed > 0) {
      updateItemPrice(id, parsed);
    }
    setEditingId(null);
  };

  return (
    <section id="menu-preview" className="py-16 sm:py-24 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#FF6B35] mb-2">
              {t.foodMenu.kicker}
            </p>
            <h2
              className="font-display font-extrabold text-[#171717] tracking-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              {t.foodMenu.title}
            </h2>
            <p className="mt-3 text-base text-[#242424]/75 leading-relaxed">
              {t.foodMenu.subtitle}
            </p>
          </div>
        </div>

        {/* Category Filter Tabs (all 7 required categories) */}
        <div
          role="tablist"
          aria-label={t.foodMenu.title}
          className="flex flex-wrap items-center gap-2 mb-10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] ${
              selectedCategory === 'all'
                ? 'bg-[#171717] text-[#FFF8F0]'
                : 'bg-white border border-[#171717]/10 text-[#242424] hover:border-[#FF6B35]'
            }`}
          >
            {t.foodMenu.allCategories}
          </button>
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] ${
                selectedCategory === cat.id
                  ? 'bg-[#FF6B35] text-white'
                  : 'bg-white border border-[#171717]/10 text-[#242424] hover:border-[#FF6B35]'
              }`}
            >
              {cat.label[language]}
            </button>
          ))}
        </div>

        {/* Food Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const categoryLabel =
              MENU_CATEGORIES.find((c) => c.id === item.category)?.label[language] ?? '';
            const currentPrice = getItemPrice(item);
            const isEditing = editingId === item.id;

            return (
              <article
                key={item.id}
                className="group rounded-2xl bg-white border border-[#171717]/10 overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 hover:border-[#FF6B35]/40"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#171717]/5">
                    <ResilientImage
                      src={item.image}
                      alt={item.name[language]}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      fallbackTitle={item.name[language]}
                    />
                    <a
                      href="#app-preview"
                      onClick={() => {
                        setSelectedProduct(item);
                        setActivePhoneScreen('details');
                      }}
                      title={
                        language === 'fr'
                          ? 'Inspecter dans le téléphone'
                          : 'Inspect inside phone preview'
                      }
                      className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-[#171717]/80 text-[#FFF8F0] hover:bg-[#FF6B35] flex items-center justify-center transition-colors"
                    >
                      <Smartphone className="w-4 h-4" />
                    </a>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-[#242424]/60 mb-1.5">
                      <span className="font-medium text-[#FF6B35]">{categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {item.prepMinutes} {t.foodMenu.prepUnit}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-[#171717]">
                      {item.name[language]}
                    </h3>
                    <p className="mt-2 text-sm text-[#242424]/75 leading-relaxed">
                      {item.description[language]}
                    </p>
                  </div>
                </div>

                {/* Price (Editable Placeholder MAD) & Add to Cart Footer */}
                <div className="px-5 pb-5 pt-3 border-t border-[#171717]/8 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-[#242424]/55">
                      {t.foodMenu.priceBadge}
                    </p>
                    {isEditing ? (
                      <div className="mt-1 flex items-center gap-1.5">
                        <input
                          type="number"
                          min={1}
                          value={draftPrice}
                          onChange={(e) => setDraftPrice(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && commitPriceEdit(item.id)}
                          aria-label={t.foodMenu.editPriceBtn}
                          className="w-20 px-2 py-1 rounded-lg border border-[#FF6B35] text-sm font-mono font-bold tabular-nums text-[#171717] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => commitPriceEdit(item.id)}
                          aria-label={t.foodMenu.savePriceBtn}
                          className="w-7 h-7 rounded-lg bg-[#171717] text-white flex items-center justify-center cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-lg tabular-nums text-[#171717]">
                          {currentPrice} {t.foodMenu.currency}
                        </span>
                        <button
                          type="button"
                          onClick={() => startEditingPrice(item.id, currentPrice)}
                          aria-label={t.foodMenu.editPriceBtn}
                          title={t.foodMenu.editPriceBtn}
                          className="p-1 rounded-md text-[#242424]/50 hover:text-[#FF6B35] hover:bg-[#FF6B35]/10 transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FF6B35] hover:bg-[#E55520] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t.foodMenu.addToCart}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-[#242424]/60 max-w-3xl">
          {t.foodMenu.demoNote}
        </p>
      </div>
    </section>
  );
}
