import { useEffect, useState } from 'react';

export type DeviceTier = 'mobile' | 'tablet' | 'desktop' | 'wide';
export type WebGLQuality = 'off' | 'light' | 'medium' | 'high';

export interface DeviceProfile {
  tier: DeviceTier;
  isTouch: boolean;
  reducedMotion: boolean;
  lowPowerMode: boolean;
  pixelRatioCap: number;
  webglQuality: WebGLQuality;
}

function computeProfile(): DeviceProfile {
  if (typeof window === 'undefined') {
    return {
      tier: 'desktop',
      isTouch: false,
      reducedMotion: false,
      lowPowerMode: false,
      pixelRatioCap: 2,
      webglQuality: 'high',
    };
  }

  const width = window.innerWidth;
  const tier: DeviceTier =
    width < 640
      ? 'mobile'
      : width < 1024
        ? 'tablet'
        : width < 1440
          ? 'desktop'
          : 'wide';

  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };

  const lowCpu = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;
  const lowRam = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
  const saveData = Boolean(nav.connection?.saveData);
  const lowPowerMode = lowCpu || lowRam || saveData;

  let webglQuality: WebGLQuality = 'high';
  if (reducedMotion || saveData) {
    webglQuality = 'off';
  } else if (tier === 'mobile' || lowPowerMode) {
    webglQuality = 'light';
  } else if (tier === 'tablet') {
    webglQuality = 'medium';
  }

  const pixelRatioCap =
    webglQuality === 'light' ? 1.25 : webglQuality === 'medium' ? 1.5 : 2;

  return {
    tier,
    isTouch,
    reducedMotion,
    lowPowerMode,
    pixelRatioCap,
    webglQuality,
  };
}

/**
 * Automatically adapts rendering quality, 3D tilt intensity, and WebGL
 * budgets based on viewport size, pointer type, hardware capability, and motion preferences.
 */
export function useDeviceProfile(): DeviceProfile {
  const [profile, setProfile] = useState<DeviceProfile>(() => computeProfile());

  useEffect(() => {
    const update = () => setProfile(computeProfile());

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerMq = window.matchMedia('(pointer: coarse)');

    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('orientationchange', update, { passive: true });
    motionMq.addEventListener('change', update);
    pointerMq.addEventListener('change', update);

    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
      motionMq.removeEventListener('change', update);
      pointerMq.removeEventListener('change', update);
    };
  }, []);

  return profile;
}
