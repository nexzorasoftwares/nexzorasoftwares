'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import { HERO_CONFIG } from './content';
import { CORE_NOISE_GLSL } from './shaders/coreShader';
import type { HeroAnimationState } from './types';

interface NexusCoreProps {
  animRef: React.MutableRefObject<HeroAnimationState>;
  isMobile: boolean;
  reducedMotion: boolean;
  brightnessScale: number;
}

interface ShardDescriptor {
  targetPos: THREE.Vector3;
  scatterPos: THREE.Vector3;
  normal: THREE.Vector3;
  spinAxis: THREE.Vector3;
  delay: number;
  baseScale: number;
}

function seededRand(seed: number): number {
  const x = Math.sin(seed * 91.3458 + 47.53) * 18345.231;
  return x - Math.floor(x);
}

export const NexusCore: React.FC<NexusCoreProps> = ({
  animRef,
  isMobile,
  reducedMotion,
  brightnessScale,
}) => {
  const coreMeshRef = useRef<THREE.Mesh | null>(null);
  const cageGroupRef = useRef<THREE.Group | null>(null);
  const cageLineRef = useRef<THREE.LineSegments | null>(null);
  const cageMatRef = useRef<THREE.LineBasicMaterial | null>(null);
  const nodesRef = useRef<THREE.InstancedMesh | null>(null);
  const shardsRef = useRef<THREE.InstancedMesh | null>(null);

  const ripplePointRef = useRef(new THREE.Vector3(0, 1, 0));
  const rippleStrengthRef = useRef(0);

  const coreDetail = isMobile ? 24 : 64;
  const shardCount = isMobile
    ? HERO_CONFIG.shardCountMobile
    : HERO_CONFIG.shardCountDesktop;

  // Custom shader-enhanced dark liquid chrome material with vertex-shader normal recalculation
  const coreShaderUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uBreath: { value: 1 },
      uAmp: { value: 0.12 },
      uFreq: { value: 1.3 },
      uRipplePoint: { value: new THREE.Vector3(0, 1, 0) },
      uRippleStrength: { value: 0 },
    }),
    []
  );

  const coreMaterial = useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#131313'),
      metalness: 1,
      roughness: 0.18,
      envMapIntensity: 2.35 * brightnessScale,
    });

    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = coreShaderUniforms.uTime;
      shader.uniforms.uBreath = coreShaderUniforms.uBreath;
      shader.uniforms.uAmp = coreShaderUniforms.uAmp;
      shader.uniforms.uFreq = coreShaderUniforms.uFreq;
      shader.uniforms.uRipplePoint = coreShaderUniforms.uRipplePoint;
      shader.uniforms.uRippleStrength = coreShaderUniforms.uRippleStrength;

      shader.vertexShader =
        `
        uniform float uTime;
        uniform float uBreath;
        uniform float uAmp;
        uniform float uFreq;
        uniform vec3 uRipplePoint;
        uniform float uRippleStrength;
        ${CORE_NOISE_GLSL}
        ` + shader.vertexShader;

      shader.vertexShader = shader.vertexShader.replace(
        '#include <beginnormal_vertex>',
        `
        #include <beginnormal_vertex>
        vec3 baseDir = normalize(position);
        float baseRadius = length(position);

        vec3 upVec = abs(baseDir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 tangent = normalize(cross(upVec, baseDir));
        vec3 bitangent = normalize(cross(baseDir, tangent));

        float eps = 0.015;
        vec3 dirT = normalize(baseDir + tangent * eps);
        vec3 dirB = normalize(baseDir + bitangent * eps);

        float dC = coreDisplacement(baseDir, uTime, uBreath, uAmp, uFreq, uRipplePoint, uRippleStrength);
        float dT = coreDisplacement(dirT, uTime, uBreath, uAmp, uFreq, uRipplePoint, uRippleStrength);
        float dB = coreDisplacement(dirB, uTime, uBreath, uAmp, uFreq, uRipplePoint, uRippleStrength);

        vec3 posC = baseDir * (baseRadius + dC);
        vec3 posT = dirT * (baseRadius + dT);
        vec3 posB = dirB * (baseRadius + dB);

        objectNormal = normalize(cross(posT - posC, posB - posC));
        `
      );

      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        transformed = posC;
        `
      );
    };
    mat.customProgramCacheKey = () => 'nexzora-liquid-chrome-v1';
    return mat;
  }, [brightnessScale, coreShaderUniforms]);

  useEffect(() => {
    coreMaterial.envMapIntensity = 2.35 * brightnessScale;
  }, [brightnessScale, coreMaterial]);

  // Geometries
  const coreGeometry = useMemo(
    () => new THREE.IcosahedronGeometry(HERO_CONFIG.coreRadius, coreDetail),
    [coreDetail]
  );

  const { cageWireGeo, uniqueCageVertices } = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(HERO_CONFIG.cageRadius, 2);
    const wire = new THREE.WireframeGeometry(ico);

    // Extract deduplicated vertex positions for geodesic nodes
    const posAttr = ico.getAttribute('position');
    const seen = new Set<string>();
    const vertices: THREE.Vector3[] = [];
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const z = posAttr.getZ(i);
      const key = `${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`;
      if (!seen.has(key)) {
        seen.add(key);
        vertices.push(new THREE.Vector3(x, y, z));
      }
    }
    ico.dispose();
    return { cageWireGeo: wire, uniqueCageVertices: vertices };
  }, []);

  const nodeGeo = useMemo(() => new THREE.SphereGeometry(0.018, 8, 8), []);
  const nodeMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#f5f5f5'),
        transparent: true,
        opacity: 0.9,
        toneMapped: false,
      }),
    []
  );

  // Thin triangular shard geometry
  const shardGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.22);
    shape.lineTo(-0.19, -0.14);
    shape.lineTo(0.19, -0.14);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.018,
      bevelEnabled: false,
      steps: 1,
    });
    geo.center();
    return geo;
  }, []);

  const shardMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#1d1d1d'),
        metalness: 1,
        roughness: 0.16,
        envMapIntensity: 2.4 * brightnessScale,
      }),
    [brightnessScale]
  );

  const shardDescriptors = useMemo<ShardDescriptor[]>(() => {
    const list: ShardDescriptor[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < shardCount; i++) {
      const y = 1 - (i / Math.max(shardCount - 1, 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const nx = Math.cos(theta) * r;
      const nz = Math.sin(theta) * r;
      const normal = new THREE.Vector3(nx, y, nz).normalize();
      const targetPos = normal.clone().multiplyScalar(HERO_CONFIG.coreRadius * 0.96);

      const spread = 2.9 + seededRand(i * 5 + 1) * 3.4;
      const scatterDir = new THREE.Vector3(
        nx + (seededRand(i * 7 + 2) - 0.5) * 0.9,
        y + (seededRand(i * 7 + 3) - 0.5) * 0.9,
        nz + (seededRand(i * 7 + 4) - 0.5) * 0.9
      ).normalize();
      const scatterPos = scatterDir.multiplyScalar(HERO_CONFIG.coreRadius + spread);

      const spinAxis = new THREE.Vector3(
        seededRand(i * 11 + 1) - 0.5,
        seededRand(i * 11 + 2) - 0.5,
        seededRand(i * 11 + 3) - 0.5
      ).normalize();

      list.push({
        targetPos,
        scatterPos,
        normal,
        spinAxis,
        delay: (i / shardCount) * 0.44,
        baseScale: 0.72 + seededRand(i * 13 + 7) * 0.62,
      });
    }
    return list;
  }, [shardCount]);

  // Pre-allocated scratch math objects (zero per-frame allocations)
  const scratch = useMemo(
    () => ({
      pos: new THREE.Vector3(),
      quat: new THREE.Quaternion(),
      spinQuat: new THREE.Quaternion(),
      scale: new THREE.Vector3(),
      matrix: new THREE.Matrix4(),
      zAxis: new THREE.Vector3(0, 0, 1),
    }),
    []
  );

  // Dispose geometries and materials cleanly
  useEffect(() => {
    return () => {
      coreGeometry.dispose();
      coreMaterial.dispose();
      cageWireGeo.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      shardGeo.dispose();
      shardMat.dispose();
    };
  }, [
    coreGeometry,
    coreMaterial,
    cageWireGeo,
    nodeGeo,
    nodeMat,
    shardGeo,
    shardMat,
  ]);

  const handleCorePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (reducedMotion || !coreMeshRef.current) return;
    coreMeshRef.current.worldToLocal(ripplePointRef.current.copy(e.point));
    rippleStrengthRef.current = 1;
  };

  useFrame((state, delta) => {
    const anim = animRef.current;
    const t = reducedMotion ? 0 : state.clock.elapsedTime;

    // 6-second breathing cycle
    const breath = reducedMotion
      ? 1
      : 0.86 + 0.22 * Math.sin((t / HERO_CONFIG.coreBreathingPeriodSec) * Math.PI * 2);

    rippleStrengthRef.current = Math.max(0, rippleStrengthRef.current - delta * 1.4);

    coreShaderUniforms.uTime.value = t;
    coreShaderUniforms.uBreath.value = breath;
    coreShaderUniforms.uRipplePoint.value.copy(ripplePointRef.current);
    coreShaderUniforms.uRippleStrength.value = rippleStrengthRef.current;

    const scroll = anim.scrollProgress;

    // Core inner mesh fades/opens as shards separate on scroll or before assembly completes
    if (coreMeshRef.current) {
      const assembleSolid = THREE.MathUtils.smoothstep(anim.shardAssembly, 0.58, 1.0);
      const scrollCollapse = 1 - THREE.MathUtils.smoothstep(scroll, 0.12, 0.68);
      const coreScale = Math.max(0.001, assembleSolid * scrollCollapse);
      coreMeshRef.current.scale.setScalar(coreScale);
      coreMeshRef.current.visible = coreScale > 0.01;
      coreMeshRef.current.rotation.y = t * 0.09;
      coreMeshRef.current.rotation.x = Math.sin(t * 0.15) * 0.08;
    }

    // Middle geodesic cage: opposite rotation (1 turn / 40s), progressive drawRange, expands on scroll
    if (cageGroupRef.current && cageLineRef.current && cageMatRef.current) {
      cageGroupRef.current.rotation.y =
        -t * ((Math.PI * 2) / HERO_CONFIG.cageRotationPeriodSec);
      cageGroupRef.current.rotation.z = Math.sin(t * 0.12) * 0.06;

      const cageScale = 1 + scroll * 1.35;
      cageGroupRef.current.scale.setScalar(cageScale);

      const totalCount = cageWireGeo.attributes.position.count;
      const drawCount = Math.floor(totalCount * THREE.MathUtils.clamp(anim.cageDraw, 0, 1));
      cageWireGeo.setDrawRange(0, drawCount);
      cageMatRef.current.opacity =
        0.22 * THREE.MathUtils.clamp(anim.cageDraw * 1.4, 0, 1) * (1 - scroll * 0.72);
    }

    // Geodesic vertex nodes
    if (nodesRef.current) {
      const nodeReveal = THREE.MathUtils.smoothstep(anim.cageDraw, 0.25, 0.95);
      const nodeScale = nodeReveal * (1 - scroll * 0.65);
      for (let i = 0; i < uniqueCageVertices.length; i++) {
        scratch.pos.copy(uniqueCageVertices[i]);
        scratch.quat.identity();
        scratch.scale.setScalar(Math.max(0, nodeScale));
        scratch.matrix.compose(scratch.pos, scratch.quat, scratch.scale);
        nodesRef.current.setMatrixAt(i, scratch.matrix);
      }
      nodesRef.current.instanceMatrix.needsUpdate = true;
    }

    // Shards: assemble inward during intro, open outward during scroll
    if (shardsRef.current) {
      const introProgress = anim.shardAssembly;
      const openFactor = THREE.MathUtils.smoothstep(scroll, 0.04, 0.85);
      const solidHidden =
        THREE.MathUtils.smoothstep(introProgress, 0.82, 1.0) * (1 - openFactor);

      for (let i = 0; i < shardDescriptors.length; i++) {
        const d = shardDescriptors[i];
        const localIntro = THREE.MathUtils.clamp(
          (introProgress - d.delay) / (1 - d.delay),
          0,
          1
        );
        const easedIntro = 1 - Math.pow(1 - localIntro, 3);

        // 0 = locked on core, 1 = scattered
        const scatterAmount = THREE.MathUtils.clamp(
          1 - easedIntro + openFactor * 1.25,
          0,
          1.45
        );

        scratch.pos.lerpVectors(d.targetPos, d.scatterPos, scatterAmount);
        scratch.quat.setFromUnitVectors(scratch.zAxis, d.normal);
        scratch.spinQuat.setFromAxisAngle(
          d.spinAxis,
          scatterAmount * 2.4 + t * 0.12 * scatterAmount
        );
        scratch.quat.multiply(scratch.spinQuat);

        const visibilityScale =
          d.baseScale *
          (0.45 + 0.55 * easedIntro) *
          Math.max(0, 1 - solidHidden * 0.82) *
          Math.max(0, 1 - Math.max(0, scroll - 0.7) * 2.5);

        scratch.scale.setScalar(Math.max(0, visibilityScale));
        scratch.matrix.compose(scratch.pos, scratch.quat, scratch.scale);
        shardsRef.current.setMatrixAt(i, scratch.matrix);
      }
      shardsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* 1. Inner Liquid Chrome Core */}
      <mesh
        ref={coreMeshRef}
        geometry={coreGeometry}
        material={coreMaterial}
        onPointerMove={handleCorePointerMove}
      />

      {/* Assembly & Scroll-Exploded Shards */}
      <instancedMesh
        ref={shardsRef}
        args={[shardGeo, shardMat, shardCount]}
        frustumCulled={false}
      />

      {/* 2. Middle Geodesic Wireframe Cage + Vertex Nodes */}
      <group ref={cageGroupRef}>
        <lineSegments ref={cageLineRef} geometry={cageWireGeo}>
          <lineBasicMaterial
            ref={cageMatRef}
            color="#f5f5f5"
            transparent
            opacity={0}
          />
        </lineSegments>

        <instancedMesh
          ref={nodesRef}
          args={[nodeGeo, nodeMat, uniqueCageVertices.length]}
          frustumCulled={false}
        />
      </group>
    </group>
  );
};
