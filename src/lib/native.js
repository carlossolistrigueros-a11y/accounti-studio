import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { StatusBar, Style } from '@capacitor/status-bar';

let audioCtx = null;

export function isNativeAndroid() {
  return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
}

export async function updateNativeStatusBarColor(hexColor) {
  if (!Capacitor.isNativePlatform()) return;
  try {
    await StatusBar.setStyle({ style: Style.Dark });
    await StatusBar.setBackgroundColor({ color: hexColor || '#0f766e' });
  } catch {
    // StatusBar unavailable on some setups
  }
}

export async function initNativeShell(onBackPress, initialColor = '#0f766e') {
  if (Capacitor.isNativePlatform()) {
    await updateNativeStatusBarColor(initialColor);

    try {
      App.addListener('backButton', ({ canGoBack }) => {
        const handled = onBackPress?.();
        if (!handled) {
          if (canGoBack) {
            window.history.back();
          } else {
            App.exitApp();
          }
        }
      });
    } catch {
      // ignore
    }
  }

  // Register PWA service worker when running on web
  if (!Capacitor.isNativePlatform() && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
}

export async function triggerFeedback(type, settings) {
  if (settings?.haptics && Capacitor.isNativePlatform()) {
    try {
      if (type === 'correct' || type === 'complete') {
        await Haptics.notification({ type: NotificationType.Success });
      } else if (type === 'wrong') {
        await Haptics.notification({ type: NotificationType.Error });
      } else {
        await Haptics.impact({ style: ImpactStyle.Light });
      }
    } catch {
      // ignore on unsupported devices
    }
  }

  if (!settings?.sound || type === 'tap') return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    if (type === 'correct') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.start(now);
      osc.stop(now + 0.24);
    } else if (type === 'wrong') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.setValueAtTime(190, now + 0.09);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === 'complete') {
      osc.type = 'sine';
      [523.25, 659.25, 783.99].forEach((f, i) => osc.frequency.setValueAtTime(f, now + i * 0.09));
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.start(now);
      osc.stop(now + 0.36);
    }
  } catch {
    // ignore audio block
  }
}
