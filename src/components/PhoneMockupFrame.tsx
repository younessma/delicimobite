import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  Globe,
  Heart,
  Home,
  LayoutGrid,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  User,
  Utensils,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuCatalog';
import { MenuCategoryId, PhoneScreenId } from '../types/delicimobite';
import { BrandLogo } from './BrandLogo';
import { ResilientImage } from './ResilientImage';

export function PhoneMockupFrame() {
  const {
    language,
    toggleLanguage,
    t,
    activePhoneScreen,
    setActivePhoneScreen,
    selectedProduct,
    setSelectedProduct,
    cart,
    cartCount,
    cartSubtotalMad,
    addToCart,
    updateQuantity,
    getItemPrice,
  } = useApp();

  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [phoneSearch, setPhoneSearch] = useState('');
  const [phoneCategory, setPhoneCategory] = useState<MenuCategoryId | 'all'>('all');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('card');
  const [trackingStage, setTrackingStage] = useState(1);

  const ui = t.appPreview.phoneUi;
  const serviceFeeMad = cart.length > 0 ? 15 : 0;
  const totalMad = cartSubtotalMad + serviceFeeMad;

  const filteredPhoneItems = MENU_ITEMS.filter((item) => {
    const matchCategory = phoneCategory === 'all' || item.category === phoneCategory;
    const query = phoneSearch.trim().toLowerCase();
    const matchQuery =
      !query ||
      item.name[language].toLowerCase().includes(query) ||
      item.description[language].toLowerCase().includes(query);
    return matchCategory && matchQuery;
  });

  const showBottomTabs = activePhoneScreen !== 'splash' && activePhoneScreen !== 'auth';

  const openProduct = (item: (typeof MENU_ITEMS)[number]) => {
    setSelectedProduct(item);
    setActivePhoneScreen('details');
  };

  return (
    <div className="mx-auto w-full max-w-[340px] rounded-[2.8rem] bg-[#242424] p-3 shadow-2xl border border-white/15">
      <div className="rounded-[2.2rem] bg-[#FFF8F0] text-[#242424] overflow-hidden flex flex-col h-[640px] relative">
        {/* Hardware Status Bar */}
        <div className="px-5 pt-3 pb-2 bg-[#171717] text-[#FFF8F0] flex items-center justify-between text-[11px] font-mono shrink-0">
          <span className="tabular-nums">09:41</span>
          <div className="w-20 h-4 rounded-full bg-black border border-white/10" />
          <span>5G · 98%</span>
        </div>

        {/* Active Screen Viewport */}
        <div className="flex-1 overflow-y-auto scrollbar-none flex flex-col">
          {/* 1. WELCOME / SPLASH SCREEN */}
          {activePhoneScreen === 'splash' && (
            <div className="flex-1 bg-[#171717] text-[#FFF8F0] p-6 flex flex-col justify-between text-center">
              <div className="pt-8 flex flex-col items-center">
                <div className="w-20 h-20 rounded-3xl bg-[#FF6B35]/15 border border-[#FF6B35]/40 flex items-center justify-center mb-5">
                  <Utensils className="w-10 h-10 text-[#FF6B35]" />
                </div>
                <BrandLogo variant="dark" />
                <p className="mt-4 text-sm text-[#FFF8F0]/75 leading-relaxed max-w-[230px]">
                  {ui.splashTagline}
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden border border-white/10 h-40 my-4">
                <ResilientImage
                  src={MENU_ITEMS[0].image}
                  alt={MENU_ITEMS[0].name[language]}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-3 pb-2">
                <button
                  type="button"
                  onClick={() => setActivePhoneScreen('auth')}
                  className="w-full py-3.5 rounded-xl bg-[#FF6B35] hover:bg-[#E55520] text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  {ui.splashCta}
                </button>
                <p className="text-[11px] text-[#FFF8F0]/50">iOS & Android · FR / EN</p>
              </div>
            </div>
          )}

          {/* 2. LOGIN & REGISTRATION */}
          {activePhoneScreen === 'auth' && (
            <div className="flex-1 p-5 flex flex-col justify-between bg-[#FFF8F0]">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <BrandLogo variant="light" size="sm" />
                  <button
                    type="button"
                    onClick={() => setActivePhoneScreen('splash')}
                    className="text-xs text-[#242424]/60 hover:text-[#171717] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>

                {/* Login / Register Segmented Control */}
                <div className="grid grid-cols-2 p-1 rounded-xl bg-[#171717]/8 mb-5">
                  <button
                    type="button"
                    onClick={() => setAuthTab('login')}
                    className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      authTab === 'login'
                        ? 'bg-[#171717] text-[#FFF8F0]'
                        : 'text-[#242424]/70'
                    }`}
                  >
                    {ui.authLoginTab}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthTab('register')}
                    className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      authTab === 'register'
                        ? 'bg-[#171717] text-[#FFF8F0]'
                        : 'text-[#242424]/70'
                    }`}
                  >
                    {ui.authRegisterTab}
                  </button>
                </div>

                <div className="space-y-3">
                  {authTab === 'register' && (
                    <div>
                      <label className="block text-[11px] font-medium text-[#242424]/75 mb-1">
                        {ui.authNameLabel}
                      </label>
                      <input
                        type="text"
                        readOnly
                        value="Amine Benali (Demo)"
                        className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#171717]/15 text-xs text-[#171717]"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-[11px] font-medium text-[#242424]/75 mb-1">
                      {ui.authEmailLabel}
                    </label>
                    <input
                      type="email"
                      readOnly
                      value="demo@delicimobite.example"
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#171717]/15 text-xs text-[#171717]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#242424]/75 mb-1">
                      {ui.authPasswordLabel}
                    </label>
                    <input
                      type="password"
                      readOnly
                      value="••••••••••••"
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#171717]/15 text-xs text-[#171717]"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-4">
                <button
                  type="button"
                  onClick={() => setActivePhoneScreen('home')}
                  className="w-full py-3 rounded-xl bg-[#FF6B35] hover:bg-[#E55520] text-white font-semibold text-xs transition-colors cursor-pointer"
                >
                  {authTab === 'login' ? ui.authSubmitLogin : ui.authSubmitRegister}
                </button>
                <button
                  type="button"
                  onClick={() => setActivePhoneScreen('home')}
                  className="w-full py-2.5 rounded-xl border border-[#171717]/15 bg-white text-[#171717] font-medium text-xs hover:border-[#FF6B35] transition-colors cursor-pointer"
                >
                  {ui.authGuestHint}
                </button>
              </div>
            </div>
          )}

          {/* 3. HOME SCREEN */}
          {activePhoneScreen === 'home' && (
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-[#242424]/60">Casablanca · Demo</p>
                  <h4 className="font-display font-bold text-base text-[#171717]">
                    {ui.homeGreeting}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePhoneScreen('profile')}
                  className="w-9 h-9 rounded-full bg-[#171717] text-[#FFF8F0] flex items-center justify-center cursor-pointer"
                  aria-label={ui.profileTitle}
                >
                  <User className="w-4 h-4" />
                </button>
              </div>

              {/* Search Bar */}
              <div className="flex items-center gap-2 rounded-xl bg-white border border-[#171717]/10 px-3 py-2">
                <Search className="w-4 h-4 text-[#FF6B35] shrink-0" />
                <input
                  type="text"
                  value={phoneSearch}
                  onChange={(e) => {
                    setPhoneSearch(e.target.value);
                  }}
                  placeholder={ui.homeSearchPlaceholder}
                  className="w-full bg-transparent text-xs text-[#171717] placeholder:text-[#242424]/45 focus:outline-none"
                />
              </div>

              {/* Quick Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
                <button
                  type="button"
                  onClick={() => setActivePhoneScreen('categories')}
                  className="px-3 py-1.5 rounded-lg bg-[#171717] text-[#FFF8F0] text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {ui.categoriesTitle}
                </button>
                {MENU_CATEGORIES.slice(0, 4).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setPhoneCategory(cat.id);
                      setActivePhoneScreen('menu');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-white border border-[#171717]/10 text-[11px] font-medium text-[#242424] hover:border-[#FF6B35] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {cat.label[language]}
                  </button>
                ))}
              </div>

              {/* Hero Promo Banner inside Phone */}
              <div
                onClick={() => openProduct(MENU_ITEMS[1])}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && openProduct(MENU_ITEMS[1])}
                className="relative rounded-2xl overflow-hidden h-32 cursor-pointer group"
              >
                <ResilientImage
                  src={MENU_ITEMS[1].image}
                  alt={MENU_ITEMS[1].name[language]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-semibold text-[#FFC857]">
                    {ui.homePopular}
                  </span>
                  <p className="font-display font-bold text-sm leading-tight">
                    {MENU_ITEMS[1].name[language]}
                  </p>
                </div>
              </div>

              {/* Popular Dishes List */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-xs text-[#171717]">
                    {ui.menuTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActivePhoneScreen('menu')}
                    className="text-[11px] font-semibold text-[#FF6B35] cursor-pointer"
                  >
                    {t.foodMenu.allCategories} →
                  </button>
                </div>

                {(phoneSearch ? filteredPhoneItems : MENU_ITEMS.slice(0, 3)).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-[#171717]/10"
                  >
                    <button
                      type="button"
                      onClick={() => openProduct(item)}
                      className="w-12 h-12 rounded-lg overflow-hidden shrink-0 cursor-pointer"
                    >
                      <ResilientImage
                        src={item.image}
                        alt={item.name[language]}
                        className="w-full h-full object-cover"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => openProduct(item)}
                      className="flex-1 min-w-0 text-left cursor-pointer"
                    >
                      <p className="text-xs font-semibold text-[#171717] truncate">
                        {item.name[language]}
                      </p>
                      <p className="text-[11px] font-mono tabular-nums text-[#FF6B35] font-semibold">
                        {getItemPrice(item)} MAD
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => addToCart(item)}
                      aria-label={t.foodMenu.addToCart}
                      className="w-8 h-8 rounded-lg bg-[#FF6B35] text-white flex items-center justify-center hover:bg-[#E55520] shrink-0 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. RESTAURANT MENU */}
          {activePhoneScreen === 'menu' && (
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-display font-bold text-base text-[#171717]">
                  {ui.menuTitle}
                </h4>
                <button
                  type="button"
                  onClick={() => setActivePhoneScreen('categories')}
                  className="text-[11px] font-semibold text-[#FF6B35] cursor-pointer"
                >
                  {ui.categoriesTitle}
                </button>
              </div>

              <div className="flex gap-1.5 overflow-x-auto scrollbar-none pb-1">
                <button
                  type="button"
                  onClick={() => setPhoneCategory('all')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                    phoneCategory === 'all'
                      ? 'bg-[#FF6B35] text-white'
                      : 'bg-white border border-[#171717]/10 text-[#242424]'
                  }`}
                >
                  {t.foodMenu.allCategories}
                </button>
                {MENU_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setPhoneCategory(cat.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                      phoneCategory === cat.id
                        ? 'bg-[#FF6B35] text-white'
                        : 'bg-white border border-[#171717]/10 text-[#242424]'
                    }`}
                  >
                    {cat.label[language]}
                  </button>
                ))}
              </div>

              <div className="space-y-2.5">
                {filteredPhoneItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white border border-[#171717]/10 p-2.5 flex gap-3 items-center"
                  >
                    <button
                      type="button"
                      onClick={() => openProduct(item)}
                      className="w-16 h-16 rounded-xl overflow-hidden shrink-0 cursor-pointer"
                    >
                      <ResilientImage
                        src={item.image}
                        alt={item.name[language]}
                        className="w-full h-full object-cover"
                      />
                    </button>
                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => openProduct(item)}
                        className="text-left w-full cursor-pointer"
                      >
                        <p className="font-display font-bold text-xs text-[#171717] truncate">
                          {item.name[language]}
                        </p>
                        <p className="text-[10px] text-[#242424]/65 line-clamp-2 mt-0.5">
                          {item.description[language]}
                        </p>
                      </button>
                      <div className="mt-1.5 flex items-center justify-between">
                        <span className="font-mono text-xs font-bold tabular-nums text-[#FF6B35]">
                          {getItemPrice(item)} MAD
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(item)}
                          className="px-2.5 py-1 rounded-lg bg-[#171717] text-[#FFF8F0] text-[10px] font-semibold hover:bg-[#FF6B35] transition-colors cursor-pointer"
                        >
                          + {t.foodMenu.addToCart}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. FOOD CATEGORIES */}
          {activePhoneScreen === 'categories' && (
            <div className="p-4 space-y-3">
              <h4 className="font-display font-bold text-base text-[#171717]">
                {ui.categoriesTitle}
              </h4>
              <div className="grid grid-cols-2 gap-2.5">
                {MENU_CATEGORIES.map((cat) => {
                  const previewDish =
                    MENU_ITEMS.find((m) => m.category === cat.id) || MENU_ITEMS[0];
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setPhoneCategory(cat.id);
                        setActivePhoneScreen('menu');
                      }}
                      className="rounded-2xl bg-white border border-[#171717]/10 overflow-hidden text-left hover:border-[#FF6B35] transition-colors cursor-pointer group"
                    >
                      <div className="h-20 w-full overflow-hidden">
                        <ResilientImage
                          src={previewDish.image}
                          alt={cat.label[language]}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                      </div>
                      <div className="p-2.5">
                        <p className="font-display font-bold text-xs text-[#171717]">
                          {cat.label[language]}
                        </p>
                        <p className="text-[10px] text-[#FF6B35] font-medium">
                          {language === 'fr' ? 'Explorer →' : 'Explore →'}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 6. PRODUCT DETAILS */}
          {activePhoneScreen === 'details' && (
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="relative h-48 w-full">
                  <ResilientImage
                    src={selectedProduct.image}
                    alt={selectedProduct.name[language]}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setActivePhoneScreen('menu')}
                    aria-label="Back"
                    className="absolute top-3 left-3 w-8 h-8 rounded-full bg-[#171717]/80 text-white flex items-center justify-center cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display font-bold text-base text-[#171717]">
                      {selectedProduct.name[language]}
                    </h4>
                    <span className="font-mono font-bold text-sm tabular-nums text-[#FF6B35] shrink-0">
                      {getItemPrice(selectedProduct)} MAD
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-[#242424]/65">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#FF6B35]" />
                      {ui.detailsPrep} {selectedProduct.prepMinutes} min
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{selectedProduct.calories} kcal</span>
                  </div>
                  <p className="text-xs text-[#242424]/80 leading-relaxed">
                    {selectedProduct.description[language]}
                  </p>
                  <div className="pt-1">
                    <p className="text-[11px] font-semibold text-[#171717] mb-1.5">
                      {ui.detailsIngredients}
                    </p>
                    <div className="flex flex-wrap gap-x-2 gap-y-1 text-[11px] text-[#242424]/70">
                      {selectedProduct.ingredients[language].map((ing, i) => (
                        <span key={ing}>
                          {ing}
                          {i < selectedProduct.ingredients[language].length - 1 ? ' ·' : ''}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(selectedProduct);
                    setActivePhoneScreen('cart');
                  }}
                  className="w-full py-3 rounded-xl bg-[#FF6B35] hover:bg-[#E55520] text-white font-semibold text-xs transition-colors cursor-pointer"
                >
                  {ui.detailsAddToCart} · {getItemPrice(selectedProduct)} MAD
                </button>
              </div>
            </div>
          )}

          {/* 7. SHOPPING CART */}
          {activePhoneScreen === 'cart' && (
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <h4 className="font-display font-bold text-base text-[#171717]">
                  {ui.cartTitle}
                </h4>

                {cart.length === 0 ? (
                  <div className="rounded-2xl bg-white border border-[#171717]/10 p-6 text-center space-y-3">
                    <ShoppingBag className="w-8 h-8 text-[#FF6B35]/50 mx-auto" />
                    <p className="text-xs text-[#242424]/70">{ui.cartEmpty}</p>
                    <button
                      type="button"
                      onClick={() => setActivePhoneScreen('menu')}
                      className="px-4 py-2 rounded-xl bg-[#171717] text-white text-xs font-semibold cursor-pointer"
                    >
                      {ui.menuTitle}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {cart.map((ci) => (
                      <div
                        key={ci.item.id}
                        className="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-[#171717]/10"
                      >
                        <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0">
                          <ResilientImage
                            src={ci.item.image}
                            alt={ci.item.name[language]}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-[#171717] truncate">
                            {ci.item.name[language]}
                          </p>
                          <p className="text-[11px] font-mono tabular-nums text-[#FF6B35]">
                            {getItemPrice(ci.item) * ci.quantity} MAD
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(ci.item.id, -1)}
                            aria-label="Decrease"
                            className="w-6 h-6 rounded-md bg-[#171717]/8 flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-mono tabular-nums font-semibold">
                            {ci.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(ci.item.id, 1)}
                            aria-label="Increase"
                            className="w-6 h-6 rounded-md bg-[#171717]/8 flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="rounded-2xl bg-white border border-[#171717]/10 p-3.5 space-y-2 mt-4">
                  <div className="flex justify-between text-xs text-[#242424]/70">
                    <span>{ui.cartSubtotal}</span>
                    <span className="font-mono tabular-nums">{cartSubtotalMad} MAD</span>
                  </div>
                  <div className="flex justify-between text-xs text-[#242424]/70">
                    <span>{ui.cartServiceFee}</span>
                    <span className="font-mono tabular-nums">{serviceFeeMad} MAD</span>
                  </div>
                  <div className="pt-2 border-t border-[#171717]/10 flex justify-between text-sm font-bold text-[#171717]">
                    <span>{ui.cartTotal}</span>
                    <span className="font-mono tabular-nums text-[#FF6B35]">
                      {totalMad} MAD
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActivePhoneScreen('checkout')}
                    className="mt-2 w-full py-2.5 rounded-xl bg-[#FF6B35] hover:bg-[#E55520] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {ui.cartCheckoutBtn}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 8. CHECKOUT */}
          {activePhoneScreen === 'checkout' && (
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActivePhoneScreen('cart')}
                    className="w-7 h-7 rounded-lg bg-white border border-[#171717]/10 flex items-center justify-center cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <h4 className="font-display font-bold text-base text-[#171717]">
                    {ui.checkoutTitle}
                  </h4>
                </div>

                <div className="rounded-xl bg-white border border-[#171717]/10 p-3">
                  <p className="text-[11px] font-medium text-[#242424]/60">
                    {ui.checkoutAddressLabel}
                  </p>
                  <div className="mt-1 flex items-start gap-2 text-xs font-semibold text-[#171717]">
                    <MapPin className="w-4 h-4 text-[#FF6B35] shrink-0 mt-0.5" />
                    <span>{ui.checkoutAddressValue}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] font-medium text-[#242424]/70">
                    {ui.checkoutPaymentLabel}
                  </p>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between text-xs cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-white border-[#FF6B35] font-semibold text-[#171717]'
                        : 'bg-white/70 border-[#171717]/10 text-[#242424]/75'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-[#FF6B35]" />
                      {ui.checkoutPaymentCard}
                    </span>
                    {paymentMethod === 'card' && (
                      <Check className="w-4 h-4 text-[#FF6B35]" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between text-xs cursor-pointer ${
                      paymentMethod === 'cash'
                        ? 'bg-white border-[#FF6B35] font-semibold text-[#171717]'
                        : 'bg-white/70 border-[#171717]/10 text-[#242424]/75'
                    }`}
                  >
                    <span>{ui.checkoutPaymentCash}</span>
                    {paymentMethod === 'cash' && (
                      <Check className="w-4 h-4 text-[#FF6B35]" />
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-[#242424]/65 bg-[#FFC857]/25 rounded-xl p-2.5">
                  {ui.checkoutDemoNotice}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setTrackingStage(1);
                  setActivePhoneScreen('tracking');
                }}
                className="w-full py-3 rounded-xl bg-[#171717] hover:bg-[#FF6B35] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                {ui.checkoutConfirmBtn} · {totalMad} MAD
              </button>
            </div>
          )}

          {/* 9. ORDER TRACKING */}
          {activePhoneScreen === 'tracking' && (
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-display font-bold text-base text-[#171717]">
                    {ui.trackingTitle}
                  </h4>
                  <span className="font-mono text-[11px] font-semibold text-[#FF6B35]">
                    {ui.trackingOrderCode}
                  </span>
                </div>

                <div className="rounded-2xl bg-[#171717] text-[#FFF8F0] p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-[#FFF8F0]/65">{ui.trackingEtaLabel}</p>
                    <p className="font-display font-bold text-2xl tabular-nums text-[#FFC857]">
                      {trackingStage === 3 ? '0 min' : `${18 - trackingStage * 4} min`}
                    </p>
                  </div>
                  <Clock className="w-8 h-8 text-[#FF6B35]" />
                </div>

                <div className="rounded-2xl bg-white border border-[#171717]/10 p-4 space-y-3.5">
                  {ui.trackingSteps.map((step, idx) => {
                    const done = idx <= trackingStage;
                    return (
                      <div key={step} className="flex items-center gap-3">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                            done
                              ? 'bg-[#FF6B35] text-white'
                              : 'bg-[#171717]/10 text-[#242424]/40'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </div>
                        <span
                          className={`text-xs ${
                            done ? 'font-semibold text-[#171717]' : 'text-[#242424]/50'
                          }`}
                        >
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setTrackingStage((prev) => (prev + 1) % 4)}
                className="w-full py-2.5 rounded-xl border border-[#171717]/15 bg-white text-[#171717] text-xs font-semibold hover:border-[#FF6B35] transition-colors cursor-pointer"
              >
                {language === 'fr'
                  ? 'Avancer l’étape de démonstration'
                  : 'Advance Demo Status'}
              </button>
            </div>
          )}

          {/* 10. USER PROFILE */}
          {activePhoneScreen === 'profile' && (
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-display font-bold text-base text-[#171717]">
                  {ui.profileTitle}
                </h4>
                <span className="text-[11px] font-medium text-[#FF6B35]">
                  {ui.profileDemoBadge}
                </span>
              </div>

              <div className="rounded-2xl bg-white border border-[#171717]/10 p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#171717] text-[#FFF8F0] flex items-center justify-center font-display font-bold text-base">
                  AB
                </div>
                <div>
                  <p className="font-display font-bold text-sm text-[#171717]">
                    Amine Benali
                  </p>
                  <p className="text-[11px] text-[#242424]/65">{ui.profileRole}</p>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-[#171717]/10 divide-y divide-[#171717]/10 text-xs">
                <div className="p-3.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2.5 text-[#171717] font-medium">
                    <MapPin className="w-4 h-4 text-[#FF6B35]" />
                    {ui.profileSavedAddresses}
                  </span>
                </div>
                <div className="p-3.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2.5 text-[#171717] font-medium">
                    <Heart className="w-4 h-4 text-[#FF6B35]" />
                    {ui.profileFavorites}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={toggleLanguage}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-[#FFF8F0] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5 text-[#171717] font-medium">
                    <Globe className="w-4 h-4 text-[#FF6B35]" />
                    {ui.profileLanguageRow}
                  </span>
                  <span className="font-mono font-bold text-[#FF6B35] uppercase">
                    {language}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom App Tab Bar */}
        {showBottomTabs && (
          <nav
            aria-label="Mobile app preview navigation"
            className="grid grid-cols-4 border-t border-[#171717]/10 bg-white/95 backdrop-blur-sm h-14 shrink-0"
          >
            <button
              type="button"
              onClick={() => setActivePhoneScreen('home')}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium cursor-pointer ${
                activePhoneScreen === 'home' ? 'text-[#FF6B35]' : 'text-[#242424]/60'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>{language === 'fr' ? 'Accueil' : 'Home'}</span>
            </button>
            <button
              type="button"
              onClick={() => setActivePhoneScreen('menu')}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium cursor-pointer ${
                activePhoneScreen === 'menu' ||
                activePhoneScreen === 'categories' ||
                activePhoneScreen === 'details'
                  ? 'text-[#FF6B35]'
                  : 'text-[#242424]/60'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Menu</span>
            </button>
            <button
              type="button"
              onClick={() => setActivePhoneScreen('cart')}
              className={`relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium cursor-pointer ${
                activePhoneScreen === 'cart' ||
                activePhoneScreen === 'checkout' ||
                activePhoneScreen === 'tracking'
                  ? 'text-[#FF6B35]'
                  : 'text-[#242424]/60'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>
                {language === 'fr' ? 'Panier' : 'Cart'} ({cartCount})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActivePhoneScreen('profile')}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium cursor-pointer ${
                activePhoneScreen === 'profile' ? 'text-[#FF6B35]' : 'text-[#242424]/60'
              }`}
            >
              <User className="w-4 h-4" />
              <span>{language === 'fr' ? 'Profil' : 'Profile'}</span>
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
