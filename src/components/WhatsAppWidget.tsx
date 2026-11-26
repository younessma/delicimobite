import React from 'react';
import { useApp } from '../context/AppContext';

export function WhatsAppWidget() {
  const { t, contactPlaceholders, setIsWhatsAppModalOpen } = useApp();

  const sanitizedNumber = contactPlaceholders.whatsappNumber.replace(/[^\d]/g, '');
  const encodedMessage = encodeURIComponent(t.whatsapp.prefilledMessage);
  const whatsappUrl = sanitizedNumber
    ? `https://wa.me/${sanitizedNumber}?text=${encodedMessage}`
    : null;

  const iconSvg = (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className="w-7 h-7 text-white"
      aria-hidden="true"
    >
      <path d="M16.002 2.667C8.64 2.667 2.669 8.638 2.669 16c0 2.352.616 4.648 1.787 6.672L2.55 29.45l6.942-1.821A13.28 13.28 0 0 0 16.002 29.333c7.362 0 13.333-5.971 13.333-13.333S23.364 2.667 16.002 2.667Zm0 24.416c-2.208 0-4.365-.594-6.25-1.718l-.448-.266-4.12 1.08 1.1-4.017-.292-.464a10.97 10.97 0 0 1-1.691-5.864c0-6.085 4.95-11.035 11.034-11.035 6.084 0 11.034 4.95 11.034 11.035 0 6.084-4.95 11.035-11.034 11.035Zm6.053-8.264c-.332-.166-1.962-.968-2.266-1.079-.304-.111-.525-.166-.747.166-.221.332-.857 1.079-1.05 1.3-.194.222-.387.25-.719.084-.332-.166-1.401-.516-2.668-1.646-.986-.88-1.652-1.967-1.845-2.299-.194-.332-.02-.512.146-.677.15-.149.332-.387.498-.581.166-.194.221-.332.332-.554.111-.221.055-.415-.028-.581-.083-.166-.747-1.8-1.023-2.464-.269-.648-.542-.56-.747-.57-.193-.01-.415-.012-.636-.012-.221 0-.581.083-.885.415-.304.332-1.162 1.135-1.162 2.768s1.19 3.211 1.356 3.433c.166.221 2.341 3.574 5.672 5.012.792.342 1.411.546 1.893.699.796.253 1.52.217 2.092.132.638-.095 1.962-.802 2.238-1.577.277-.774.277-1.438.194-1.577-.083-.138-.304-.221-.636-.387Z" />
    </svg>
  );

  return (
    <div className="fixed bottom-5 right-5 z-40 group flex items-center gap-3">
      {/* Tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none hidden sm:inline-block opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 px-3 py-1.5 rounded-xl bg-[#171717] text-[#FFF8F0] text-xs font-semibold shadow-lg whitespace-nowrap"
      >
        {t.whatsapp.tooltip}
      </span>

      {whatsappUrl ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.whatsapp.tooltip}
          title={t.whatsapp.tooltip}
          className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-xl transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]"
        >
          {iconSvg}
        </a>
      ) : (
        <button
          type="button"
          onClick={() => setIsWhatsAppModalOpen(true)}
          aria-label={t.whatsapp.tooltip}
          title={t.whatsapp.tooltip}
          className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-xl transition-transform duration-200 hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]"
        >
          {iconSvg}
        </button>
      )}
    </div>
  );
}
