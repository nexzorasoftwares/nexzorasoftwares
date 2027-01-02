'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { HERO_CONFIG } from './content';
import type { HeroAnimationState } from './types';

interface RingsProps {
  animRef: React.MutableRefObject<HeroAnimationState>;
  reducedMotion: boolean;
}

const RING_TILTS: [number, number, number][] = [
  [0.58, 0.24, -0.32],
  [-0.64, 0.36, 0.48],
  [0.24, -0.52, 0.72],
];

const TRAIL_STEPS = 10;

export const Rings: React.FC<RingsProps> = ({ animRef, reducedMotion }) => {
  const ringGroupRefs = useRef<(THREE.Group | null)[]>([]);
  const ringMeshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const ringMatRefs = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const trailInstancedRefs = useRef<(THREE.InstancedMesh | null)[]>([]);

  const ringGeometries = useMemo(
    () =>
      HERO_CONFIG.ringRadii.map(
        (radius) => new THREE.TorusGeometry(radius, HERO_CONFIG.ringThickness, 8, 128)
      ),
    []
  );

  const packetGeometry = useMemo(() => new THREE.SphereGeometry(0.032, 10, 10), []);
  const packetMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#ffffff'),
        transparent: true,
        opacity: 0.95,
        toneMapped: false,
      }),
    []
  );

  const scratchDummy = useMemo(() => new THREE.Object3D(), []);
  const scratchColor = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    return () => {
      ringGeometries.forEach((g) => g.dispose());
      packetGeometry.dispose();
      packetMaterial.dispose();
    };
  }, [ringGeometries, packetGeometry, packetMaterial]);

  useFrame((state) => {
    const anim = animRef.current;
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const flatten = anim.scrollProgress;

    for (let i = 0; i < HERO_CONFIG.ringRadii.length; i++) {
      const grp = ringGroupRefs.current[i];
      const mesh = ringMeshRefs.current[i];
      const mat = ringMatRefs.current[i];
      const inst = trailInstancedRefs.current[i];
      if (!grp || !mesh || !mat) continue;

      const radius = HERO_CONFIG.ringRadii[i];
      const lapSec = HERO_CONFIG.ringLapPeriodsSec[i];
      const baseTilt = RING_TILTS[i];

      // Staggered sweep-in during intro
      const staggerStart = i * 0.14;
      const localSweep = THREE.MathUtils.clamp(
        (anim.ringsSweep - staggerStart) / (1 - staggerStart),
        0,
        1
      );
      const easedSweep = 1 - Math.pow(1 - localSweep, 3);

      // Flatten rings toward one horizontal line (rotation X -> PI/2, Y/Z -> 0) on scroll
      const targetX = THREE.MathUtils.lerp(baseTilt[0], Math.PI / 2, flatten);
      const targetY = THREE.MathUtils.lerp(baseTilt[1], 0, flatten);
      const targetZ = THREE.MathUtils.lerp(baseTilt[2], 0, flatten);

      grp.rotation.set(
        targetX + (1 - easedSweep) * 0.45,
        targetY + (1 - easedSweep) * 0.65,
        targetZ
      );

      const scale = (0.72 + 0.28 * easedSweep) * (1 + flatten * 0.18);
      grp.scale.setScalar(scale);

      const visibility = easedSweep * (1 - flatten * 0.65);
      mat.opacity = 0.26 * visibility;

      if (inst) {
        const direction = i % 2 === 0 ? 1 : -1;
        const headAngle = ((t / lapSec) * Math.PI * 2 * direction) + i * 2.1;

        for (let step = 0; step < TRAIL_STEPS; step++) {
          const trailRatio = step / (TRAIL_STEPS - 1);
          const angle = headAngle - direction * trailRatio * 0.42;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          scratchDummy.position.set(x, y, 0);
          const dotScale = step === 0 ? 1.25 : Math.max(0.15, (1 - trailRatio) * 0.72);
          scratchDummy.scale.setScalar(dotScale * (easedSweep > 0.05 ? 1 : 0));
          scratchDummy.updateMatrix();
          inst.setMatrixAt(step, scratchDummy.matrix);

          const lum = step === 0 ? 1.8 : Math.max(0.08, (1 - trailRatio) * 0.95);
          scratchColor.setRGB(lum * visibility, lum * visibility, lum * visibility);
          inst.setColorAt(step, scratchColor);
        }
        inst.instanceMatrix.needsUpdate = true;
        if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
      }
    }
  });

  return (
    <group>
      {HERO_CONFIG.ringRadii.map((radius, idx) => (
        <group
          key={radius}
          ref={(el) => {
            ringGroupRefs.current[idx] = el;
          }}
        >
          <mesh
            ref={(el) => {
              ringMeshRefs.current[idx] = el;
            }}
            geometry={ringGeometries[idx]}
          >
            <meshBasicMaterial
              ref={(el) => {
                ringMatRefs.current[idx] = el;
              }}
              color="#f5f5f5"
              transparent
              opacity={0}
              depthWrite={false}
            />
          </mesh>

          <instancedMesh
            ref={(el) => {
              trailInstancedRefs.current[idx] = el;
            }}
            args={[packetGeometry, packetMaterial, TRAIL_STEPS]}
            frustumCulled={false}
          />
        </group>
      ))}
    </group>
  );
};
