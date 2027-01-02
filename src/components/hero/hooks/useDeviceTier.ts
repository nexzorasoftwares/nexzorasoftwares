'use client';

import { useEffect, useState } from 'react';

export type ViewportMode = 'mobile' | 'tablet' | 'desktop';
export type PerformanceTier = 'low' | 'medium' | 'high';

export interface DeviceTierInfo {
  viewport: ViewportMode;
  tier: PerformanceTier;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  dpr: [number, number];
  enablePostprocessing: boolean;
}

export function useDeviceTier(): DeviceTierInfo {
  const [info, setInfo] = useState<DeviceTierInfo>({
    viewport: 'desktop',
    tier: 'high',
    isMobile: false,
    isTablet: false,
    isDesktop: true,
    dpr: [1, 1.75],
    enablePostprocessing: true,
  });

  useEffect(() => {
    const compute = () => {
      const width = window.innerWidth;
      const viewport: ViewportMode =
        width >= 1280 ? 'desktop' : width >= 768 ? 'tablet' : 'mobile';

      const nav = navigator as Navigator & { deviceMemory?: number };
      const cores = nav.hardwareConcurrency ?? 4;
      const memory = nav.deviceMemory ?? 8;
      const isLowPower =
        cores <= 2 ||
        memory <= 2 ||
        (viewport === 'mobile' && (cores <= 4 || memory <= 4));

      const tier: PerformanceTier = isLowPower
        ? 'low'
        : viewport === 'mobile' || cores <= 4
        ? 'medium'
        : 'high';

      setInfo({
        viewport,
        tier,
        isMobile: viewport === 'mobile',
        isTablet: viewport === 'tablet',
        isDesktop: viewport === 'desktop',
        dpr: tier === 'low' ? [1, 1.25] : [1, 1.75],
        enablePostprocessing: tier !== 'low',
      });
    };

    compute();
    window.addEventListener('resize', compute, { passive: true });
    return () => window.removeEventListener('resize', compute);
  }, []);

  return info;
}
