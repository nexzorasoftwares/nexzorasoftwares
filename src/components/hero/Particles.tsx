'use client';

import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { HERO_CONFIG } from './content';
import type { HeroAnimationState } from './types';

interface ParticlesProps {
  animRef: React.MutableRefObject<HeroAnimationState>;
  isMobile: boolean;
  reducedMotion: boolean;
}

const PARTICLE_VERTEX = /* glsl */ `
attribute float aSize;
attribute float aPhase;
uniform float uTime;
uniform float uPixelRatio;
uniform float uReduced;
varying float vAlpha;

void main() {
  vec3 pos = position;
  if (uReduced < 0.5) {
    pos.y += sin(uTime * 0.25 + aPhase) * 0.18;
    pos.x += cos(uTime * 0.18 + aPhase * 1.3) * 0.12;
  }

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_PointSize = aSize * uPixelRatio * (18.0 / max(-mvPosition.z, 1.0));
  vAlpha = smoothstep(-15.0, -2.5, mvPosition.z) * 0.65;
  gl_Position = projectionMatrix * mvPosition;
}
`;

const PARTICLE_FRAGMENT = /* glsl */ `
uniform float uOpacity;
varying float vAlpha;

void main() {
  vec2 d = gl_PointCoord - vec2(0.5);
  float r = dot(d, d);
  if (r > 0.25) discard;
  float soft = smoothstep(0.25, 0.02, r);
  gl_FragColor = vec4(vec3(0.95), soft * vAlpha * uOpacity);
}
`;

function seededValue(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export const Particles: React.FC<ParticlesProps> = ({
  animRef,
  isMobile,
  reducedMotion,
}) => {
  const count = isMobile
    ? HERO_CONFIG.particleCountMobile
    : HERO_CONFIG.particleCountDesktop;

  const { geometry, material } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (seededValue(i * 3 + 1) - 0.5) * 19;
      positions[i * 3 + 1] = (seededValue(i * 3 + 2) - 0.42) * 10;
      positions[i * 3 + 2] = (seededValue(i * 3 + 3) - 0.55) * 14;
      sizes[i] = 0.65 + seededValue(i * 7 + 5) * 1.45;
      phases[i] = seededValue(i * 11 + 9) * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX,
      fragmentShader: PARTICLE_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uPixelRatio: {
          value:
            typeof window !== 'undefined'
              ? Math.min(window.devicePixelRatio || 1, 1.75)
              : 1,
        },
        uReduced: { value: reducedMotion ? 1 : 0 },
      },
    });

    return { geometry: geo, material: mat };
  }, [count, reducedMotion]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state) => {
    const anim = animRef.current;
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uOpacity.value =
      anim.introGridOpacity * (1 - anim.scrollProgress * 0.85);
  });

  return <points geometry={geometry} material={material} frustumCulled={false} />;
};
