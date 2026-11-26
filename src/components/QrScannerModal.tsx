import React, { useCallback, useEffect, useRef, useState } from 'react';
import jsQR from 'jsqr';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  Camera,
  Check,
  Loader2,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Upload,
  UtensilsCrossed,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { qrSoundPlayer } from '../utils/qrAudio';
import { triggerErrorHaptic, triggerSuccessHaptic } from '../utils/qrHaptics';
import {
  getAuthorizedMenuQrUrl,
  getUnauthorizedDemoQrUrl,
  validateDeliciMobiteQr,
} from '../utils/qrValidation';

type ScannerStatus =
  | 'idle'
  | 'requesting'
  | 'scanning'
  | 'success'
  | 'error'
  | 'denied';

export function QrScannerModal() {
  const {
    t,
    isQrScannerOpen,
    setIsQrScannerOpen,
    isSoundMuted,
    toggleSoundMute,
    setActivePhoneScreen,
  } = useApp();

  const [status, setStatus] = useState<ScannerStatus>('idle');
  const [errorDetail, setErrorDetail] = useState<string>('');
  const [verifiedUrl, setVerifiedUrl] = useState<string>('');
  const [targetSection, setTargetSection] = useState<'menu' | 'app'>('menu');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const scanLockRef = useRef<boolean>(false);
  const transitionTimerRef = useRef<number | null>(null);

  const stopCamera = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const clearTransitionTimer = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  }, []);

  const handleClose = useCallback(() => {
    stopCamera();
    clearTransitionTimer();
    scanLockRef.current = false;
    setStatus('idle');
    setErrorDetail('');
    setVerifiedUrl('');
    setIsQrScannerOpen(false);
  }, [clearTransitionTimer, setIsQrScannerOpen, stopCamera]);

  useEffect(() => {
    if (!isQrScannerOpen) {
      stopCamera();
      clearTransitionTimer();
    }
    return () => {
      stopCamera();
      clearTransitionTimer();
    };
  }, [clearTransitionTimer, isQrScannerOpen, stopCamera]);

  const navigateToDestination = useCallback(
    (dest: 'menu' | 'app') => {
      clearTransitionTimer();
      stopCamera();
      setIsQrScannerOpen(false);
      setStatus('idle');
      scanLockRef.current = false;

      if (dest === 'app') {
        setActivePhoneScreen('menu');
      }

      const targetId = dest === 'app' ? 'app-preview' : 'menu-preview';
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    },
    [clearTransitionTimer, setActivePhoneScreen, setIsQrScannerOpen, stopCamera]
  );

  const processDecodedPayload = useCallback(
    (payload: string) => {
      if (scanLockRef.current) return;
      scanLockRef.current = true;

      const validation = validateDeliciMobiteQr(payload);

      if (validation.valid) {
        stopCamera();
        setVerifiedUrl(validation.normalizedUrl);
        setTargetSection(validation.destination);
        setErrorDetail('');
        setStatus('success');

        qrSoundPlayer.play('success', isSoundMuted);
        triggerSuccessHaptic();

        clearTransitionTimer();
        transitionTimerRef.current = window.setTimeout(() => {
          navigateToDestination(validation.destination);
        }, 2600);
      } else {
        stopCamera();
        setErrorDetail(
          validation.normalizedUrl
            ? `${t.qrScanner.errorUnauthorizedHint} (${validation.normalizedUrl})`
            : t.qrScanner.errorUnauthorizedHint
        );
        setStatus('error');

        qrSoundPlayer.play('error', isSoundMuted);
        triggerErrorHaptic();
      }
    },
    [
      clearTransitionTimer,
      isSoundMuted,
      navigateToDestination,
      stopCamera,
      t.qrScanner.errorUnauthorizedHint,
    ]
  );

  const scanVideoFrame = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || scanLockRef.current) return;

    if (video.readyState === video.HAVE_ENOUGH_DATA && video.videoWidth > 0) {
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (ctx) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: 'attemptBoth',
        });
        if (code && code.data) {
          processDecodedPayload(code.data);
          return;
        }
      }
    }

    rafRef.current = requestAnimationFrame(scanVideoFrame);
  }, [processDecodedPayload]);

  const startCameraScan = async () => {
    qrSoundPlayer.unlockFromUserGesture();
    clearTransitionTimer();
    scanLockRef.current = false;
    setErrorDetail('');

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setStatus('denied');
      setErrorDetail(t.qrScanner.statusCameraUnavailable);
      qrSoundPlayer.play('error', isSoundMuted);
      return;
    }

    setStatus('requesting');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      streamRef.current = stream;
      setStatus('scanning');
      qrSoundPlayer.play('scan', isSoundMuted);

      window.requestAnimationFrame(() => {
        const video = videoRef.current;
        if (!video) return;
        video.srcObject = stream;
        video.setAttribute('playsinline', 'true');
        video.muted = true;
        video
          .play()
          .then(() => {
            rafRef.current = requestAnimationFrame(scanVideoFrame);
          })
          .catch(() => {
            setStatus('denied');
            setErrorDetail(t.qrScanner.statusDeniedHint);
            stopCamera();
          });
      });
    } catch {
      setStatus('denied');
      setErrorDetail(t.qrScanner.statusDeniedHint);
      qrSoundPlayer.play('error', isSoundMuted);
      triggerErrorHaptic();
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    qrSoundPlayer.unlockFromUserGesture();
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    clearTransitionTimer();
    stopCamera();
    scanLockRef.current = false;
    qrSoundPlayer.play('scan', isSoundMuted);

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current || document.createElement('canvas');
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;

        const maxDim = 1024;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const decoded = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: 'attemptBoth',
        });

        if (decoded && decoded.data) {
          processDecodedPayload(decoded.data);
        } else {
          setStatus('error');
          setErrorDetail(t.qrScanner.errorUnreadableImage);
          qrSoundPlayer.play('error', isSoundMuted);
          triggerErrorHaptic();
        }
      };
      img.onerror = () => {
        setStatus('error');
        setErrorDetail(t.qrScanner.errorUnreadableImage);
        qrSoundPlayer.play('error', isSoundMuted);
        triggerErrorHaptic();
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDemoTrigger = (valid: boolean) => {
    qrSoundPlayer.unlockFromUserGesture();
    clearTransitionTimer();
    stopCamera();
    scanLockRef.current = false;
    qrSoundPlayer.play('scan', isSoundMuted);

    const samplePayload = valid
      ? getAuthorizedMenuQrUrl()
      : getUnauthorizedDemoQrUrl();

    window.setTimeout(() => {
      processDecodedPayload(samplePayload);
    }, 260);
  };

  if (!isQrScannerOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-scanner-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-lg rounded-3xl bg-[#171717] text-[#FFF8F0] border border-white/15 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header with Mute Toggle & Close */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-[#FF6B35]/15 text-[#FF6B35] flex items-center justify-center shrink-0">
              <QrCode className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h3
                id="qr-scanner-title"
                className="font-display font-bold text-base sm:text-lg text-[#FFF8F0] truncate"
              >
                {t.qrScanner.title}
              </h3>
              <p className="text-xs text-[#FFF8F0]/65 truncate">
                {t.qrScanner.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                qrSoundPlayer.unlockFromUserGesture();
                toggleSoundMute();
              }}
              aria-label={isSoundMuted ? t.qrScanner.unmuteLabel : t.qrScanner.muteLabel}
              title={isSoundMuted ? t.qrScanner.unmuteLabel : t.qrScanner.muteLabel}
              className={`min-h-[40px] px-3 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                isSoundMuted
                  ? 'bg-white/5 border-white/15 text-[#FFF8F0]/65 hover:text-white'
                  : 'bg-[#FF6B35]/15 border-[#FF6B35]/40 text-[#FFC857] hover:bg-[#FF6B35]/25'
              }`}
            >
              {isSoundMuted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">
                {isSoundMuted ? t.qrScanner.unmuteLabel : t.qrScanner.muteLabel}
              </span>
            </button>

            <button
              type="button"
              onClick={handleClose}
              aria-label={t.modals.closeBtn}
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-[#FFF8F0] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scanner Viewport Body */}
        <div className="p-5 overflow-y-auto space-y-5">
          <div className="relative rounded-2xl overflow-hidden bg-black border border-white/15 aspect-[4/3] flex items-center justify-center">
            {/* Hidden Offscreen Canvas for Frame & File Decoding */}
            <canvas ref={canvasRef} className="hidden" />

            {/* Live Video Feed */}
            <video
              ref={videoRef}
              playsInline
              muted
              autoPlay
              className={`w-full h-full object-cover ${
                status === 'scanning' ? 'block' : 'hidden'
              }`}
            />

            {/* Idle View */}
            {status === 'idle' && (
              <div className="p-6 text-center space-y-4 max-w-xs">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FF6B35]/15 border border-[#FF6B35]/40 flex items-center justify-center shadow-[0_0_24px_rgba(255,107,53,0.25)]">
                  <Camera className="w-8 h-8 text-[#FF6B35]" />
                </div>
                <div className="space-y-1.5">
                  <p className="font-display font-bold text-base text-[#FFF8F0]">
                    {t.qrScanner.statusIdleTitle}
                  </p>
                  <p className="text-xs text-[#FFF8F0]/70 leading-relaxed">
                    {t.qrScanner.statusIdleHint}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={startCameraScan}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FF6B35] hover:bg-[#E55520] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                  <span>{t.qrScanner.requestCameraBtn}</span>
                </button>
              </div>
            )}

            {/* Requesting Camera Permission Loading State */}
            {status === 'requesting' && (
              <div className="p-6 text-center space-y-3">
                <Loader2 className="w-10 h-10 text-[#FF6B35] animate-spin mx-auto" />
                <p className="text-xs font-medium text-[#FFF8F0]/85">
                  {t.qrScanner.statusRequesting}
                </p>
              </div>
            )}

            {/* Active Scanning Laser & Glowing Corner Reticle */}
            {status === 'scanning' && (
              <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center p-6">
                <div className="relative w-56 h-56 rounded-2xl border-2 border-[#FF6B35]/80 shadow-[0_0_28px_rgba(255,107,53,0.45)] overflow-hidden">
                  {/* Animated Laser Line */}
                  <div className="animate-qr-laser w-full h-1 bg-gradient-to-r from-transparent via-[#FFC857] to-transparent shadow-[0_0_12px_#FFC857]" />
                  {/* Glowing Corner Markers */}
                  <span className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-[#FFC857] rounded-tl-xl" />
                  <span className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-[#FFC857] rounded-tr-xl" />
                  <span className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-[#FFC857] rounded-bl-xl" />
                  <span className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-[#FFC857] rounded-br-xl" />
                </div>

                <p className="mt-4 px-3 py-1.5 rounded-xl bg-black/75 text-[11px] font-medium text-[#FFF8F0] text-center">
                  {t.qrScanner.statusScanning}
                </p>
              </div>
            )}

            {/* Camera Denied / Unavailable Fallback State */}
            {status === 'denied' && (
              <div className="p-6 text-center space-y-3 max-w-sm">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-[#FFC857]/15 text-[#FFC857] flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <p className="font-display font-bold text-sm text-[#FFF8F0]">
                  {t.qrScanner.statusDeniedTitle}
                </p>
                <p className="text-xs text-[#FFF8F0]/70 leading-relaxed">
                  {errorDetail || t.qrScanner.statusDeniedHint}
                </p>
                <button
                  type="button"
                  onClick={startCameraScan}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{t.qrScanner.retryBtn}</span>
                </button>
              </div>
            )}

            {/* Error / Unauthorized QR Overlay */}
            {status === 'error' && (
              <div className="p-6 text-center space-y-3 max-w-sm">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-[#E55520]/20 border border-[#E55520]/60 text-[#FF6B35] flex items-center justify-center">
                  <AlertTriangle className="w-7 h-7" />
                </div>
                <p className="font-display font-bold text-base text-[#FFF8F0]">
                  {t.qrScanner.errorUnauthorizedTitle}
                </p>
                <p className="text-xs text-[#FFF8F0]/75 leading-relaxed break-words">
                  {errorDetail}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    scanLockRef.current = false;
                    setStatus('idle');
                    setErrorDetail('');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#FF6B35] hover:bg-[#E55520] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{t.qrScanner.retryBtn}</span>
                </button>
              </div>
            )}

            {/* Green Success Confirmation Overlay */}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 text-center space-y-4 w-full h-full flex flex-col items-center justify-center bg-[#0F2417]"
              >
                <motion.div
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                  className="w-16 h-16 rounded-full bg-[#22C55E] text-white flex items-center justify-center shadow-[0_0_28px_rgba(34,197,94,0.55)]"
                >
                  <Check className="w-8 h-8 stroke-[3]" />
                </motion.div>

                <div className="space-y-1.5 max-w-sm">
                  <h4 className="font-display font-extrabold text-xl text-[#4ADE80] tracking-tight">
                    {t.qrScanner.successTitle}
                  </h4>
                  <p className="text-sm text-[#FFF8F0] leading-relaxed">
                    {t.qrScanner.successMessage}
                  </p>
                  {verifiedUrl && (
                    <p className="text-[11px] font-mono text-[#86EFAC] pt-1 break-all">
                      {t.qrScanner.authorizedDomainPrefix} {verifiedUrl}
                    </p>
                  )}
                </div>

                <p className="text-[11px] text-[#FFF8F0]/65">
                  {t.qrScanner.transitionNotice}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => navigateToDestination('menu')}
                    className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                      targetSection === 'menu'
                        ? 'bg-[#22C55E] text-[#052E16] hover:bg-[#4ADE80]'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    <UtensilsCrossed className="w-4 h-4" />
                    <span>{t.qrScanner.goToMenuBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateToDestination('app')}
                    className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                      targetSection === 'app'
                        ? 'bg-[#22C55E] text-[#052E16] hover:bg-[#4ADE80]'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>{t.qrScanner.goToAppBtn}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Camera Stop Button while actively scanning */}
          {status === 'scanning' && (
            <button
              type="button"
              onClick={() => {
                stopCamera();
                setStatus('idle');
              }}
              className="w-full py-2.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-semibold text-[#FFF8F0] cursor-pointer"
            >
              {t.qrScanner.stopCameraBtn}
            </button>
          )}

          {/* Desktop & Camera-Free Fallback: Image Upload + Valid / Invalid Demo Test */}
          {status !== 'success' && (
            <div className="space-y-3 pt-1 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-2.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-[#FFF8F0] inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <Upload className="w-4 h-4 text-[#FFC857]" />
                  <span>{t.qrScanner.uploadImageBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDemoTrigger(true)}
                  className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#22C55E]/15 hover:bg-[#22C55E]/25 border border-[#22C55E]/40 text-[#86EFAC] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t.qrScanner.testValidBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDemoTrigger(false)}
                  className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#E55520]/15 hover:bg-[#E55520]/25 border border-[#E55520]/40 text-[#FCA5A5] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>{t.qrScanner.testInvalidBtn}</span>
                </button>
              </div>

              <p className="text-[11px] text-[#FFF8F0]/55 text-center">
                {t.qrScanner.hapticsSupportedNote}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
