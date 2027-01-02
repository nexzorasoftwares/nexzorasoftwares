'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { GRID_FRAGMENT_SHADER, GRID_VERTEX_SHADER } from './shaders/gridShader';
import type { HeroAnimationState } from './types';

interface GridFloorProps {
  animRef: React.MutableRefObject<HeroAnimationState>;
  centerX: number;
}

export const GridFloor: React.FC<GridFloorProps> = ({ animRef, centerX }) => {
  const shadowMatRef = useRef<THREE.MeshBasicMaterial | null>(null);

  const gridMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: GRID_VERTEX_SHADER,
        fragmentShader: GRID_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uOpacity: { value: 0 },
          uCellSize: { value: 0.75 },
          uCenterOffset: { value: new THREE.Vector3(centerX, 0, 0) },
        },
      }),
    []
  );

  const contactTexture = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(
        size / 2,
        size / 2,
        size * 0.04,
        size / 2,
        size / 2,
        size * 0.5
      );
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
      grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.04)');
      grad.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    gridMaterial.uniforms.uCenterOffset.value.set(centerX, 0, 0);
  }, [centerX, gridMaterial]);

  useEffect(() => {
    return () => {
      gridMaterial.dispose();
      contactTexture?.dispose();
    };
  }, [gridMaterial, contactTexture]);

  useFrame(() => {
    const anim = animRef.current;
    const fade = anim.introGridOpacity * (1 - anim.scrollProgress * 0.85);
    gridMaterial.uniforms.uOpacity.value = fade;
    if (shadowMatRef.current) {
      shadowMatRef.current.opacity = fade * 0.65;
    }
  });

  return (
    <group position={[0, -2.45, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={gridMaterial}>
        <planeGeometry args={[48, 48, 1, 1]} />
      </mesh>

      {contactTexture && (
        <mesh position={[centerX, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[5.4, 5.4]} />
          <meshBasicMaterial
            ref={shadowMatRef}
            map={contactTexture}
            transparent
            depthWrite={false}
            opacity={0}
          />
        </mesh>
      )}
    </group>
  );
};
