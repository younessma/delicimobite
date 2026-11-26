export function isVibrationSupported(): boolean {
  return (
    typeof navigator !== 'undefined' &&
    typeof navigator.vibrate === 'function'
  );
}

export function triggerSuccessHaptic(): void {
  if (!isVibrationSupported()) return;
  try {
    navigator.vibrate(90);
  } catch {
    // Gracefully continue if blocked by browser policy
  }
}

export function triggerErrorHaptic(): void {
  if (!isVibrationSupported()) return;
  try {
    navigator.vibrate([70, 60, 70]);
  } catch {
    // Gracefully continue if blocked by browser policy
  }
}
