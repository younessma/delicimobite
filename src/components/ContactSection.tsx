import React, { useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Pencil,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ContactSection() {
  const {
    t,
    contactPlaceholders,
    setContactPlaceholders,
    updateWhatsAppNumber,
    showToast,
  } = useApp();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const [isEditingInfo, setIsEditingInfo] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim()) nextErrors.fullName = t.contact.validationName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t.contact.validationEmail;
    }
    if (!subject.trim()) nextErrors.subject = t.contact.validationSubject;
    if (message.trim().length < 10) nextErrors.message = t.contact.validationMessage;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const resetForm = () => {
    setFullName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-white border-t border-[#171717]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs sm:text-sm font-medium text-[#FF6B35] mb-2">
            {t.contact.kicker}
          </p>
          <h2
            className="font-display font-extrabold text-[#171717] tracking-tight"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
          >
            {t.contact.title}
          </h2>
          <p className="mt-3 text-base text-[#242424]/75 leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-3xl bg-[#FFF8F0] border border-[#171717]/10 p-6 sm:p-8">
            <h3 className="font-display font-bold text-xl text-[#171717] mb-6">
              {t.contact.formTitle}
            </h3>

            {submitted ? (
              <div className="rounded-2xl bg-white border border-[#171717]/10 p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#FF6B35]/15 text-[#FF6B35] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-display font-bold text-lg text-[#171717]">
                  {t.contact.successTitle}
                </h4>
                <p className="text-sm text-[#242424]/75 max-w-md mx-auto">
                  {t.contact.successBody}
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-2.5 rounded-xl bg-[#171717] text-[#FFF8F0] text-xs font-semibold hover:bg-[#FF6B35] transition-colors cursor-pointer"
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#171717] mb-1.5"
                    >
                      {t.contact.fullName}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.contact.fullNamePlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#171717]/15 text-sm text-[#171717] focus:outline-none focus:border-[#FF6B35]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#E55520]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#171717] mb-1.5"
                    >
                      {t.contact.email}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#171717]/15 text-sm text-[#171717] focus:outline-none focus:border-[#FF6B35]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#E55520]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#171717] mb-1.5"
                  >
                    {t.contact.subject}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t.contact.subjectPlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#171717]/15 text-sm text-[#171717] focus:outline-none focus:border-[#FF6B35]"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-[#E55520]">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#171717] mb-1.5"
                  >
                    {t.contact.message}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#171717]/15 text-sm text-[#171717] focus:outline-none focus:border-[#FF6B35] resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#E55520]">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="min-h-[48px] px-6 py-3 rounded-xl bg-[#FF6B35] hover:bg-[#E55520] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.contact.submitBtn}</span>
                </button>
              </form>
            )}
          </div>

          {/* Editable Placeholders & WhatsApp Project Config */}
          <div className="lg:col-span-5 rounded-3xl bg-[#171717] text-[#FFF8F0] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <h3 className="font-display font-bold text-lg text-[#FFF8F0]">
                  {t.contact.infoTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    if (isEditingInfo) {
                      showToast(t.contact.doneEditingBtn);
                    }
                    setIsEditingInfo((prev) => !prev);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#FF6B35] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>
                    {isEditingInfo
                      ? t.contact.doneEditingBtn
                      : t.contact.editPlaceholdersBtn}
                  </span>
                </button>
              </div>
              <p className="text-xs text-[#FFF8F0]/60 mb-6">
                {t.contact.placeholderHint}
              </p>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#FF6B35] mt-1 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#FFF8F0]/60">{t.contact.emailLabel}</p>
                    {isEditingInfo ? (
                      <input
                        type="email"
                        value={contactPlaceholders.email}
                        onChange={(e) =>
                          setContactPlaceholders((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        className="mt-1 w-full px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs text-white focus:outline-none focus:border-[#FF6B35]"
                      />
                    ) : (
                      <p className="font-medium text-[#FFF8F0] break-all">
                        {contactPlaceholders.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#FF6B35] mt-1 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#FFF8F0]/60">{t.contact.phoneLabel}</p>
                    {isEditingInfo ? (
                      <input
                        type="text"
                        value={contactPlaceholders.phone}
                        onChange={(e) =>
                          setContactPlaceholders((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        className="mt-1 w-full px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs text-white focus:outline-none focus:border-[#FF6B35]"
                      />
                    ) : (
                      <p className="font-mono font-medium text-[#FFF8F0]">
                        {contactPlaceholders.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-[#25D366] mt-1 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#FFF8F0]/60">{t.whatsapp.numberLabel}</p>
                    {isEditingInfo ? (
                      <input
                        type="text"
                        value={contactPlaceholders.whatsappNumber}
                        placeholder={t.whatsapp.numberPlaceholder}
                        onChange={(e) => updateWhatsAppNumber(e.target.value)}
                        className="mt-1 w-full px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs font-mono text-white focus:outline-none focus:border-[#25D366]"
                      />
                    ) : (
                      <p className="font-mono text-xs text-[#FFF8F0]/85">
                        {contactPlaceholders.whatsappNumber || t.whatsapp.numberPlaceholder}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FF6B35] mt-1 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#FFF8F0]/60">{t.contact.addressLabel}</p>
                    {isEditingInfo ? (
                      <input
                        type="text"
                        value={contactPlaceholders.address}
                        onChange={(e) =>
                          setContactPlaceholders((prev) => ({
                            ...prev,
                            address: e.target.value,
                          }))
                        }
                        className="mt-1 w-full px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs text-white focus:outline-none focus:border-[#FF6B35]"
                      />
                    ) : (
                      <p className="font-medium text-[#FFF8F0]">
                        {contactPlaceholders.address}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Share2 className="w-4 h-4 text-[#FFC857] mt-1 shrink-0" />
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <p className="text-xs text-[#FFF8F0]/60">{t.contact.socialsLabel}</p>
                    {isEditingInfo ? (
                      <div className="space-y-1.5">
                        <input
                          type="text"
                          value={contactPlaceholders.instagram}
                          onChange={(e) =>
                            setContactPlaceholders((prev) => ({
                              ...prev,
                              instagram: e.target.value,
                            }))
                          }
                          aria-label="Instagram"
                          className="w-full px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={contactPlaceholders.facebook}
                          onChange={(e) =>
                            setContactPlaceholders((prev) => ({
                              ...prev,
                              facebook: e.target.value,
                            }))
                          }
                          aria-label="Facebook"
                          className="w-full px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={contactPlaceholders.tiktok}
                          onChange={(e) =>
                            setContactPlaceholders((prev) => ({
                              ...prev,
                              tiktok: e.target.value,
                            }))
                          }
                          aria-label="TikTok"
                          className="w-full px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs text-white"
                        />
                      </div>
                    ) : (
                      <div className="text-xs text-[#FFF8F0]/85 space-y-1">
                        <p>Instagram: {contactPlaceholders.instagram}</p>
                        <p>Facebook: {contactPlaceholders.facebook}</p>
                        <p>TikTok: {contactPlaceholders.tiktok}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
