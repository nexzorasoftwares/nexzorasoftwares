'use client';

import { useEffect, useRef } from 'react';

export interface PointerState {
  /** Normalized viewport pointer [-1, 1] */
  nx: number;
  ny: number;
  /** Viewport pixel coordinates */
  clientX: number;
  clientY: number;
  /** Touch drag horizontal rotation offset (radians) */
  touchRotationY: number;
  /** Touch drag angular velocity */
  touchVelocityY: number;
  isDraggingTouch: boolean;
  isPointerInside: boolean;
  hoveringInteractive: boolean;
}

export function usePointerAndTouch(
  containerRef: React.RefObject<HTMLElement | null>,
  disabled: boolean
) {
  const stateRef = useRef<PointerState>({
    nx: 0,
    ny: 0,
    clientX: -200,
    clientY: -200,
    touchRotationY: 0,
    touchVelocityY: 0,
    isDraggingTouch: false,
    isPointerInside: false,
    hoveringInteractive: false,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el || disabled) return;

    let lastTouchX = 0;
    let lastTouchY = 0;
    let touchMovedHorizontally = false;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, [role="button"], input, select, textarea')
      );

      stateRef.current.nx = Math.max(-1, Math.min(1, nx));
      stateRef.current.ny = Math.max(-1, Math.min(1, ny));
      stateRef.current.clientX = e.clientX;
      stateRef.current.clientY = e.clientY;
      stateRef.current.isPointerInside = true;
      stateRef.current.hoveringInteractive = interactive;
    };

    const onPointerLeave = () => {
      stateRef.current.isPointerInside = false;
      stateRef.current.hoveringInteractive = false;
      stateRef.current.nx = 0;
      stateRef.current.ny = 0;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
      touchMovedHorizontally = false;
      stateRef.current.isDraggingTouch = true;
      stateRef.current.touchVelocityY = 0;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!stateRef.current.isDraggingTouch || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - lastTouchX;
      const dy = e.touches[0].clientY - lastTouchY;
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;

      // Only apply horizontal drag rotation when horizontal gesture dominates; never block vertical scroll
      if (!touchMovedHorizontally && Math.abs(dx) > Math.abs(dy) * 0.9) {
        touchMovedHorizontally = true;
      }
      if (touchMovedHorizontally) {
        const deltaAngle = dx * 0.0085;
        stateRef.current.touchRotationY += deltaAngle;
        stateRef.current.touchVelocityY = deltaAngle;
      }
    };

    const onTouchEnd = () => {
      stateRef.current.isDraggingTouch = false;
      touchMovedHorizontally = false;
    };

    el.addEventListener('pointermove', onPointerMove, { passive: true });
    el.addEventListener('pointerleave', onPointerLeave, { passive: true });
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: true });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [containerRef, disabled]);

  return stateRef;
}
