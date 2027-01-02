'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { Bloom, EffectComposer, Noise, Vignette } from '@react-three/postprocessing';
import { NexusCore } from './NexusCore';
import { Rings } from './Rings';
import { Particles } from './Particles';
import { GridFloor } from './GridFloor';
import { HERO_CONFIG } from './content';
import { BEAM_FRAGMENT_SHADER, BEAM_VERTEX_SHADER } from './shaders/coreShader';
import type { DeviceTierInfo } from './hooks/useDeviceTier';
import type { PointerState } from './hooks/usePointerAndTouch';
import type { HeroAnimationState } from './types';

interface SceneProps {
  animRef: React.MutableRefObject<HeroAnimationState>;
  pointerRef: React.MutableRefObject<PointerState>;
  device: DeviceTierInfo;
  reducedMotion: boolean;
  isActive: boolean;
  onWebGLContextLost: () => void;
}

const MAX_TILT_RAD = (12 * Math.PI) / 180;

const VolumetricBeam: React.FC<{
  animRef: React.MutableRefObject<HeroAnimationState>;
  targetX: number;
}> = ({ animRef, targetX }) => {
  const beamMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: BEAM_VERTEX_SHADER,
        fragmentShader: BEAM_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uOpacity: { value: 0.085 },
        },
      }),
    []
  );

  useEffect(() => {
    return () => {
      beamMat.dispose();
    };
  }, [beamMat]);

  useFrame(() => {
    const anim = animRef.current;
    beamMat.uniforms.uOpacity.value =
      0.085 * anim.introGridOpacity * (1 - anim.scrollProgress * 0.85);
  });

  return (
    <mesh
      position={[targetX + 2.4, 2.5, -1.6]}
      rotation={[0.16, 0, -0.58]}
      material={beamMat}
    >
      <cylinderGeometry args={[0.18, 2.35, 11.5, 28, 1, true]} />
    </mesh>
  );
};

const CameraRigAndSculpture: React.FC<{
  animRef: React.MutableRefObject<HeroAnimationState>;
  pointerRef: React.MutableRefObject<PointerState>;
  device: DeviceTierInfo;
  reducedMotion: boolean;
}> = ({ animRef, pointerRef, device, reducedMotion }) => {
  const sculptureRef = useRef<THREE.Group | null>(null);
  const { camera } = useThree();

  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const dampedRotX = useRef(0);
  const dampedRotY = useRef(0);

  const placement = useMemo(() => {
    if (device.isDesktop) {
      return { x: 1.55, y: 0.02, scale: 1.0, brightness: 1.0 };
    }
    if (device.isTablet) {
      return { x: 0, y: 0.05, scale: 0.92, brightness: 0.72 };
    }
    return { x: 0, y: 0.88, scale: 0.74, brightness: 0.88 };
  }, [device.isDesktop, device.isTablet]);

  useFrame((state, delta) => {
    const pointer = pointerRef.current;
    const anim = animRef.current;
    const t = reducedMotion ? 0 : state.clock.elapsedTime;

    // Gentle perpetual camera drift + opposite-direction mouse parallax
    const driftX = reducedMotion ? 0 : Math.sin(t * 0.24) * 0.14;
    const driftY = reducedMotion ? 0 : Math.cos(t * 0.19) * 0.09;
    const parallaxX = reducedMotion || device.isMobile ? 0 : -pointer.nx * 0.36;
    const parallaxY = reducedMotion || device.isMobile ? 0 : -pointer.ny * 0.22;

    targetPos.set(driftX + parallaxX, 0.32 + driftY + parallaxY, 9.2);
    camera.position.lerp(targetPos, Math.min(1, delta * 4.5));
    camera.lookAt(placement.x * 0.42, placement.y * 0.25, 0);

    // Sculpture tilt toward pointer (up to 12 deg) + mobile touch drag with inertia
    if (sculptureRef.current) {
      if (!pointer.isDraggingTouch && Math.abs(pointer.touchVelocityY) > 0.0001) {
        pointer.touchRotationY += pointer.touchVelocityY;
        pointer.touchVelocityY *= Math.pow(0.92, delta * 60);
      }

      const desiredX =
        reducedMotion || device.isMobile ? 0 : -pointer.ny * MAX_TILT_RAD;
      const desiredY =
        reducedMotion || device.isMobile
          ? pointer.touchRotationY
          : pointer.nx * MAX_TILT_RAD + pointer.touchRotationY;

      const damp = Math.min(1, delta * 6);
      dampedRotX.current = THREE.MathUtils.lerp(dampedRotX.current, desiredX, damp);
      dampedRotY.current = THREE.MathUtils.lerp(dampedRotY.current, desiredY, damp);

      sculptureRef.current.rotation.x = dampedRotX.current;
      sculptureRef.current.rotation.y = dampedRotY.current;
      sculptureRef.current.position.set(
        placement.x,
        placement.y - anim.scrollProgress * 0.3,
        0
      );
      sculptureRef.current.scale.setScalar(placement.scale);
    }
  });

  return (
    <>
      <GridFloor animRef={animRef} centerX={placement.x} />
      <Particles
        animRef={animRef}
        isMobile={device.isMobile}
        reducedMotion={reducedMotion}
      />
      <VolumetricBeam animRef={animRef} targetX={placement.x} />

      <group ref={sculptureRef} position={[placement.x, placement.y, 0]} scale={placement.scale}>
        <NexusCore
          animRef={animRef}
          isMobile={device.isMobile}
          reducedMotion={reducedMotion}
          brightnessScale={placement.brightness}
        />
        <Rings animRef={animRef} reducedMotion={reducedMotion} />
      </group>
    </>
  );
};

export const Scene: React.FC<SceneProps> = ({
  animRef,
  pointerRef,
  device,
  reducedMotion,
  isActive,
  onWebGLContextLost,
}) => {
  return (
    <Canvas
      aria-hidden="true"
      dpr={device.dpr}
      frameloop={isActive ? 'always' : 'demand'}
      camera={{ fov: 35, near: 0.1, far: 60, position: [0, 0.32, 9.2] }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.12,
      }}
      onCreated={({ gl }) => {
        const handleLost = (e: Event) => {
          e.preventDefault();
          onWebGLContextLost();
        };
        gl.domElement.addEventListener('webglcontextlost', handleLost, false);
      }}
      className="h-full w-full block"
    >
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 10.5, 25]} />

      {/* Pure white studio lighting */}
      <directionalLight position={[4, 3, -6]} intensity={3.4} color="#ffffff" />
      <directionalLight position={[-5, 5, 4]} intensity={1.9} color="#ffffff" />
      <directionalLight position={[0, -4, 3]} intensity={0.22} color="#ffffff" />

      {/* Procedural Lightformer strips for liquid-chrome reflections (zero HDR download) */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={4.5}
          color="#ffffff"
          position={[0, 6, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 1.4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.8}
          color="#ffffff"
          position={[-6, 2, 3]}
          rotation={[0, Math.PI / 2.4, 0]}
          scale={[6, 0.9, 1]}
        />
        <Lightformer
          form="rect"
          intensity={5.0}
          color="#ffffff"
          position={[6, 1.5, -4]}
          rotation={[0, -Math.PI / 1.4, 0]}
          scale={[8, 0.75, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#ffffff"
          position={[0, -5, 1]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[8, 1.2, 1]}
        />
        <Lightformer
          form="ring"
          intensity={2.2}
          color="#ffffff"
          position={[0, 0, -7]}
          scale={4}
        />
      </Environment>

      <CameraRigAndSculpture
        animRef={animRef}
        pointerRef={pointerRef}
        device={device}
        reducedMotion={reducedMotion}
      />

      {device.enablePostprocessing && !reducedMotion && (
        <EffectComposer multisampling={0}>
          <Bloom
            mipmapBlur
            luminanceThreshold={HERO_CONFIG.bloomThreshold}
            luminanceSmoothing={0.25}
            intensity={HERO_CONFIG.bloomIntensity}
          />
          <Noise opacity={0.032} />
          <Vignette offset={0.32} darkness={0.62} />
        </EffectComposer>
      )}
    </Canvas>
  );
};
