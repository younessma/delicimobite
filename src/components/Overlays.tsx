import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  Check,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { QrScannerModal } from './QrScannerModal';
import { ResilientImage } from './ResilientImage';

export function Overlays() {
  const {
    language,
    t,
    cart,
    cartSubtotalMad,
    updateQuantity,
    clearCart,
    getItemPrice,
    isCartOpen,
    setIsCartOpen,
    setActivePhoneScreen,
    storeModalPlatform,
    setStoreModalPlatform,
    legalModalType,
    setLegalModalType,
    contactPlaceholders,
    isWhatsAppModalOpen,
    setIsWhatsAppModalOpen,
    updateWhatsAppNumber,
    toastMessage,
    showToast,
  } = useApp();

  const [showTop, setShowTop] = useState(false);
  const [draftWhatsapp, setDraftWhatsapp] = useState(contactPlaceholders.whatsappNumber);

  useEffect(() => {
    setDraftWhatsapp(contactPlaceholders.whatsappNumber);
  }, [contactPlaceholders.whatsappNumber]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const sanitizedWhatsapp = contactPlaceholders.whatsappNumber.replace(/[^\d]/g, '');
  const whatsappLink = sanitizedWhatsapp
    ? `https://wa.me/${sanitizedWhatsapp}?text=${encodeURIComponent(
        t.whatsapp.prefilledMessage
      )}`
    : null;

  return (
    <>
      {/* Back-to-Top Floating Button (bottom-left to avoid WhatsApp collision) */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={t.footer.backToTop}
          title={t.footer.backToTop}
          className="fixed bottom-5 left-5 z-40 w-11 h-11 rounded-full bg-[#171717] text-[#FFF8F0] hover:bg-[#FF6B35] border border-white/15 shadow-lg flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 z-50 rounded-xl bg-[#171717] text-[#FFF8F0] px-4 py-3 text-xs font-semibold shadow-xl border border-white/10 flex items-center gap-2 max-w-xs"
        >
          <Check className="w-4 h-4 text-[#FFC857] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Slide-Over Demo Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-[#FFF8F0] text-[#242424] h-full flex flex-col shadow-2xl border-l border-[#171717]/10">
            <div className="p-5 border-b border-[#171717]/10 flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-lg text-[#171717]">
                  {t.modals.cartTitle}
                </h3>
                <p className="text-xs text-[#242424]/65">{t.modals.cartSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label={t.modals.closeBtn}
                className="w-9 h-9 rounded-xl bg-white border border-[#171717]/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {cart.length === 0 ? (
                <div className="rounded-2xl bg-white border border-[#171717]/10 p-8 text-center space-y-4">
                  <ShoppingBag className="w-10 h-10 text-[#FF6B35]/50 mx-auto" />
                  <p className="text-sm text-[#242424]/70">{t.modals.cartEmpty}</p>
                  <a
                    href="#menu-preview"
                    onClick={() => setIsCartOpen(false)}
                    className="inline-flex px-4 py-2.5 rounded-xl bg-[#FF6B35] text-white text-xs font-semibold"
                  >
                    {t.modals.cartBrowseBtn}
                  </a>
                </div>
              ) : (
                cart.map((ci) => (
                  <div
                    key={ci.item.id}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-[#171717]/10"
                  >
                    <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0">
                      <ResilientImage
                        src={ci.item.image}
                        alt={ci.item.name[language]}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-bold text-sm text-[#171717] truncate">
                        {ci.item.name[language]}
                      </p>
                      <p className="text-xs font-mono tabular-nums text-[#FF6B35] font-semibold">
                        {getItemPrice(ci.item) * ci.quantity} MAD
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(ci.item.id, -1)}
                        className="w-7 h-7 rounded-lg bg-[#171717]/8 flex items-center justify-center cursor-pointer"
                        aria-label="Decrease"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-5 text-center font-mono text-xs font-bold tabular-nums">
                        {ci.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(ci.item.id, 1)}
                        className="w-7 h-7 rounded-lg bg-[#171717]/8 flex items-center justify-center cursor-pointer"
                        aria-label="Increase"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-5 border-t border-[#171717]/10 bg-white space-y-3">
                <div className="flex items-center justify-between text-sm font-bold text-[#171717]">
                  <span>{t.appPreview.phoneUi.cartSubtotal}</span>
                  <span className="font-mono tabular-nums text-[#FF6B35]">
                    {cartSubtotalMad} MAD
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={clearCart}
                    className="py-2.5 px-3 rounded-xl border border-[#171717]/15 text-xs font-semibold text-[#242424] hover:border-[#E55520] hover:text-[#E55520] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.modals.cartClearBtn}</span>
                  </button>
                  <a
                    href="#app-preview"
                    onClick={() => {
                      setActivePhoneScreen('cart');
                      setIsCartOpen(false);
                    }}
                    className="py-2.5 px-3 rounded-xl bg-[#FF6B35] hover:bg-[#E55520] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>{t.modals.cartTestInPhoneBtn}</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Store Links Configuration Modal */}
      {storeModalPlatform && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-[#FFF8F0] text-[#242424] p-6 sm:p-7 border border-[#171717]/10 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#FF6B35]">
                  {storeModalPlatform === 'ios'
                    ? t.modals.storeIosLabel
                    : t.modals.storeAndroidLabel}
                </p>
                <h3 className="font-display font-bold text-lg text-[#171717] mt-1">
                  {t.modals.storeTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setStoreModalPlatform(null)}
                aria-label={t.modals.closeBtn}
                className="w-8 h-8 rounded-lg bg-white border border-[#171717]/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#242424]/80 leading-relaxed">
              {t.modals.storeBody}
            </p>
            <p className="text-xs text-[#242424]/65">{t.modals.storeNextStep}</p>

            <div className="pt-2 flex items-center justify-end gap-2.5">
              <a
                href="#app-preview"
                onClick={() => setStoreModalPlatform(null)}
                className="px-4 py-2.5 rounded-xl bg-[#FF6B35] text-white text-xs font-semibold hover:bg-[#E55520]"
              >
                {t.hero.discoverBtn}
              </a>
              <button
                type="button"
                onClick={() => setStoreModalPlatform(null)}
                className="px-4 py-2.5 rounded-xl bg-[#171717] text-[#FFF8F0] text-xs font-semibold cursor-pointer"
              >
                {t.modals.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp Configuration & Launch Modal */}
      {isWhatsAppModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-[#FFF8F0] text-[#242424] p-6 sm:p-7 border border-[#171717]/10 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#171717]">
                    {t.whatsapp.modalTitle}
                  </h3>
                  <p className="text-xs text-[#242424]/65">{t.whatsapp.modalSubtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsWhatsAppModalOpen(false)}
                aria-label={t.modals.closeBtn}
                className="w-8 h-8 rounded-lg bg-white border border-[#171717]/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="whatsapp-config-input"
                className="block text-xs font-semibold text-[#171717]"
              >
                {t.whatsapp.numberLabel}
              </label>
              <div className="flex gap-2">
                <input
                  id="whatsapp-config-input"
                  type="text"
                  value={draftWhatsapp}
                  onChange={(e) => setDraftWhatsapp(e.target.value)}
                  placeholder={t.whatsapp.numberPlaceholder}
                  className="flex-1 px-3 py-2.5 rounded-xl bg-white border border-[#171717]/15 text-sm font-mono text-[#171717] focus:outline-none focus:border-[#25D366]"
                />
                <button
                  type="button"
                  onClick={() => {
                    updateWhatsAppNumber(draftWhatsapp);
                    showToast(t.whatsapp.savedToast);
                  }}
                  className="px-3.5 py-2.5 rounded-xl bg-[#171717] text-[#FFF8F0] text-xs font-semibold hover:bg-[#FF6B35] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.whatsapp.saveNumberBtn}
                </button>
              </div>
              <p className="text-[11px] text-[#242424]/60">{t.whatsapp.configNote}</p>
            </div>

            <div className="rounded-2xl bg-white border border-[#171717]/10 p-3.5 space-y-1">
              <p className="text-[11px] font-semibold text-[#242424]/60">
                {t.whatsapp.messagePreviewLabel}
              </p>
              <p className="text-xs text-[#171717] italic">
                “{t.whatsapp.prefilledMessage}”
              </p>
            </div>

            {whatsappLink ? (
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>{t.whatsapp.openChatBtn}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <p className="text-xs text-[#E55520] bg-[#FF6B35]/10 rounded-xl p-3">
                {t.whatsapp.unconfiguredNotice}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Legal Policy / Terms Modal */}
      {legalModalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-[#FFF8F0] text-[#242424] p-6 sm:p-7 border border-[#171717]/10 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display font-bold text-lg text-[#171717]">
                {legalModalType === 'privacy'
                  ? t.modals.privacyTitle
                  : t.modals.termsTitle}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModalType(null)}
                aria-label={t.modals.closeBtn}
                className="w-8 h-8 rounded-lg bg-white border border-[#171717]/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-[#242424]/80 leading-relaxed">
              {(legalModalType === 'privacy'
                ? t.modals.privacyBody
                : t.modals.termsBody
              ).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModalType(null)}
                className="px-5 py-2.5 rounded-xl bg-[#171717] text-[#FFF8F0] text-xs font-semibold cursor-pointer"
              >
                {t.modals.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      <QrScannerModal />
    </>
  );
}
