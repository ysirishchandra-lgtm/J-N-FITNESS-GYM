import { useEffect, useState } from 'react';

export interface WebGLCapability {
  supported: boolean;
  isLowPower: boolean;
}

export function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl && typeof WebGLRenderingContext !== 'undefined');
  } catch {
    return false;
  }
}

export function useWebGLSupport(): WebGLCapability {
  const [capability, setCapability] = useState<WebGLCapability>(() => {
    const supported = detectWebGL();
    const cores =
      typeof navigator !== 'undefined' && navigator.hardwareConcurrency
        ? navigator.hardwareConcurrency
        : 4;
    const memory =
      typeof navigator !== 'undefined' && 'deviceMemory' in navigator
        ? Number((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4)
        : 4;
    return {
      supported,
      isLowPower: cores <= 2 || memory <= 2,
    };
  });

  useEffect(() => {
    setCapability((prev) => ({ ...prev, supported: detectWebGL() }));
  }, []);

  return capability;
}
