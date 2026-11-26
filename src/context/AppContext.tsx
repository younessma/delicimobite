import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { MENU_ITEMS } from '../data/menuCatalog';
import { TRANSLATIONS, TranslationContent } from '../data/translations';
import {
  CartItem,
  ContactPlaceholders,
  Language,
  MenuItem,
  PhoneScreenId,
} from '../types/delicimobite';

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationContent;
  cart: CartItem[];
  cartCount: number;
  cartSubtotalMad: number;
  addToCart: (item: MenuItem) => void;
  updateQuantity: (itemId: string, delta: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  activePhoneScreen: PhoneScreenId;
  setActivePhoneScreen: (screen: PhoneScreenId) => void;
  selectedProduct: MenuItem;
  setSelectedProduct: (item: MenuItem) => void;
  menuPrices: Record<string, number>;
  updateItemPrice: (itemId: string, priceMad: number) => void;
  getItemPrice: (item: MenuItem) => number;
  storeModalPlatform: 'ios' | 'android' | null;
  setStoreModalPlatform: (platform: 'ios' | 'android' | null) => void;
  legalModalType: 'privacy' | 'terms' | null;
  setLegalModalType: (type: 'privacy' | 'terms' | null) => void;
  contactPlaceholders: ContactPlaceholders;
  setContactPlaceholders: React.Dispatch<React.SetStateAction<ContactPlaceholders>>;
  isWhatsAppModalOpen: boolean;
  setIsWhatsAppModalOpen: (open: boolean) => void;
  updateWhatsAppNumber: (num: string) => void;
  isQrScannerOpen: boolean;
  setIsQrScannerOpen: (open: boolean) => void;
  isSoundMuted: boolean;
  toggleSoundMute: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const STORAGE_LANG_KEY = 'delicimobite_lang';

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'fr' || saved === 'en') return saved;
    }
    return 'fr';
  });

  const [cart, setCart] = useState<CartItem[]>([
    { item: MENU_ITEMS[0], quantity: 1 },
    { item: MENU_ITEMS[6], quantity: 1 },
  ]);

  const [menuPrices, setMenuPrices] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const item of MENU_ITEMS) {
      initial[item.id] = item.defaultPriceMad;
    }
    return initial;
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activePhoneScreen, setActivePhoneScreen] = useState<PhoneScreenId>('home');
  const [selectedProduct, setSelectedProduct] = useState<MenuItem>(MENU_ITEMS[0]);
  const [storeModalPlatform, setStoreModalPlatform] = useState<'ios' | 'android' | null>(null);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [isQrScannerOpen, setIsQrScannerOpen] = useState(false);
  const [isSoundMuted, setIsSoundMuted] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem('delicimobite_qr_muted') === 'true';
    }
    return false;
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [contactPlaceholders, setContactPlaceholders] = useState<ContactPlaceholders>(() => {
    const envWhatsapp =
      typeof import.meta !== 'undefined' && import.meta.env?.VITE_WHATSAPP_NUMBER
        ? String(import.meta.env.VITE_WHATSAPP_NUMBER)
        : '';
    const savedWhatsapp =
      typeof window !== 'undefined'
        ? window.localStorage.getItem('delicimobite_whatsapp') || ''
        : '';
    return {
      email: 'contact@delicimobite.example',
      phone: '+212 6 00 00 00 00',
      whatsappNumber: savedWhatsapp || envWhatsapp,
      address: '123 Avenue Mohammed V, Casablanca',
      instagram: '@delicimobite.app',
      facebook: 'facebook.com/delicimobite',
      tiktok: '@delicimobite',
    };
  });

  const updateWhatsAppNumber = (num: string) => {
    const cleaned = num.replace(/[^\d+]/g, '');
    setContactPlaceholders((prev) => ({ ...prev, whatsappNumber: cleaned }));
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('delicimobite_whatsapp', cleaned);
    }
  };

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_LANG_KEY, language);
    }
  }, [language]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === 'fr' ? 'en' : 'fr'));
  };

  const toggleSoundMute = () => {
    setIsSoundMuted((prev) => {
      const next = !prev;
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('delicimobite_qr_muted', String(next));
      }
      return next;
    });
  };

  const getItemPrice = (item: MenuItem) => {
    return menuPrices[item.id] ?? item.defaultPriceMad;
  };

  const updateItemPrice = (itemId: string, priceMad: number) => {
    if (!Number.isFinite(priceMad) || priceMad <= 0) return;
    setMenuPrices((prev) => ({
      ...prev,
      [itemId]: Math.round(priceMad),
    }));
  };

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((ci) => ci.item.id === item.id);
      if (existing) {
        return prev.map((ci) =>
          ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    showToast(`${item.name[language]} — ${t.foodMenu.addedToast}`);
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((ci) =>
          ci.item.id === itemId ? { ...ci, quantity: ci.quantity + delta } : ci
        )
        .filter((ci) => ci.quantity > 0)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, ci) => sum + ci.quantity, 0),
    [cart]
  );

  const cartSubtotalMad = useMemo(
    () =>
      cart.reduce(
        (sum, ci) => sum + (menuPrices[ci.item.id] ?? ci.item.defaultPriceMad) * ci.quantity,
        0
      ),
    [cart, menuPrices]
  );

  const value: AppContextValue = {
    language,
    setLanguage,
    toggleLanguage,
    t,
    cart,
    cartCount,
    cartSubtotalMad,
    addToCart,
    updateQuantity,
    clearCart,
    isCartOpen,
    setIsCartOpen,
    activePhoneScreen,
    setActivePhoneScreen,
    selectedProduct,
    setSelectedProduct,
    menuPrices,
    updateItemPrice,
    getItemPrice,
    storeModalPlatform,
    setStoreModalPlatform,
    legalModalType,
    setLegalModalType,
    contactPlaceholders,
    setContactPlaceholders,
    isWhatsAppModalOpen,
    setIsWhatsAppModalOpen,
    updateWhatsAppNumber,
    isQrScannerOpen,
    setIsQrScannerOpen,
    isSoundMuted,
    toggleSoundMute,
    toastMessage,
    showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
