import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import {
  generateTorus,
  generateOceanWave,
  generateHelixRibbon,
  generateConstellation,
  generateGalaxy,
  generateVortex,
} from './particleMath';

const vertexShader = `
  uniform float uProgress;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uPixelRatio;
  uniform float uSize;

  attribute vec3 aTarget;
  attribute float aRandom;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vDistance;

  void main() {
    // Hermite smooth interpolation between morph states
    float t = smoothstep(0.0, 1.0, uProgress);
    vec3 mixedPos = mix(position, aTarget, t);

    // Subtle natural organic fluttering
    mixedPos.x += sin(uTime * 1.5 + aRandom * 6.28) * 0.06;
    mixedPos.y += cos(uTime * 1.8 + mixedPos.x * 0.8) * 0.07;
    mixedPos.z += sin(uTime * 1.2 + mixedPos.y * 0.8) * 0.06;

    // Interactive cursor repulsion
    float mouseDist = distance(mixedPos.xy, uMouse * 8.0);
    if (mouseDist < 3.5) {
      vec2 dir = normalize(mixedPos.xy - uMouse * 8.0);
      float force = (3.5 - mouseDist) / 3.5;
      mixedPos.xy += dir * force * 1.8;
    }

    vec4 mvPosition = modelViewMatrix * vec4(mixedPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Attenuated point size with DPR clamp
    gl_PointSize = (uSize * (0.8 + aRandom * 0.5) * uPixelRatio) * (20.0 / -mvPosition.z);
    gl_PointSize = clamp(gl_PointSize, 1.5, 14.0);

    vDistance = -mvPosition.z;
    vAlpha = smoothstep(28.0, 4.0, vDistance);
  }
`;

const fragmentShader = `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uColorProgress;

  varying float vAlpha;
  varying float vDistance;

  void main() {
    // Smooth circular particle point with soft Gaussian glow
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);
    if (dist > 0.5) discard;

    // Core intensity and soft corona
    float core = smoothstep(0.2, 0.0, dist);
    float halo = smoothstep(0.5, 0.0, dist) * 0.6;
    float pointShape = core + halo;

    // Color gradient across particles
    vec3 baseColor = mix(uColorA, uColorB, uColorProgress);
    vec3 finalColor = mix(baseColor, vec3(1.0, 1.0, 1.0), core * 0.65);

    gl_FragColor = vec4(finalColor, pointShape * vAlpha * 0.85);
  }
`;

// Scene color definitions matching the storyboard specification
const SCENE_PALETTES = [
  { a: '#FF6B35', b: '#00D2FF' }, // 01 Hero: Amber to Cyan
  { a: '#021B2B', b: '#00F5D4' }, // 02 OASIS: Abyss to Bioluminescent Emerald
  { a: '#FF0055', b: '#F0F4F8' }, // 03 ApolloX: Neon Ruby to Clinical White
  { a: '#7928CA', b: '#2563EB' }, // 04 Smart Campus: Electric Violet to Cobalt
  { a: '#E2E8F0', b: '#F59E0B' }, // 05 Experience: Starlight Silver to Amber
  { a: '#FFB703', b: '#FB8500' }, // 06 Contact: Singularity Plasma Gold
];

export default function MorphingParticles({ scrollProgress = 0, isMobile = false }) {
  const pointsRef = useRef(null);
  const materialRef = useRef(null);
  const { viewport } = useThree();

  const particleCount = isMobile ? 8000 : 28000;

  // Pre-generate geometric vertex buffers for all 6 scenes
  const geometries = useMemo(() => {
    return [
      generateTorus(particleCount),
      generateOceanWave(particleCount),
      generateHelixRibbon(particleCount),
      generateConstellation(particleCount),
      generateGalaxy(particleCount),
      generateVortex(particleCount),
    ];
  }, [particleCount]);

  // Random attribute buffer for organic fluttering
  const randoms = useMemo(() => {
    const arr = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      arr[i] = Math.random();
    }
    return arr;
  }, [particleCount]);

  // Uniforms setup
  const uniforms = useMemo(
    () => ({
      uProgress: { value: 0.0 },
      uTime: { value: 0.0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uPixelRatio: { value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 1.5) : 1 },
      uSize: { value: isMobile ? 3.0 : 4.0 },
      uColorA: { value: new THREE.Color(SCENE_PALETTES[0].a) },
      uColorB: { value: new THREE.Color(SCENE_PALETTES[0].b) },
      uColorProgress: { value: 0.5 },
    }),
    [isMobile]
  );

  // Mouse interaction listener in NDC coordinates
  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!materialRef.current) return;
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      materialRef.current.uniforms.uMouse.value.set(x, y);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  const currentSegmentRef = useRef(-1);

  // Sync scroll progress to morph geometries and colors
  useEffect(() => {
    if (!pointsRef.current || !materialRef.current) return;

    // Normalize progress into 5 segments between the 6 scenes
    const clampedProgress = Math.min(Math.max(scrollProgress, 0), 0.9999);
    const totalSegments = geometries.length - 1; // 5
    const segment = Math.min(Math.floor(clampedProgress * totalSegments), totalSegments - 1);
    const localProgress = (clampedProgress * totalSegments) - segment;

    // Only update heavy geometry buffers when moving across segment boundaries
    if (segment !== currentSegmentRef.current) {
      currentSegmentRef.current = segment;
      const sourcePositions = geometries[segment];
      const targetPositions = geometries[segment + 1];

      const geo = pointsRef.current.geometry;
      if (geo.attributes.position && geo.attributes.aTarget) {
        geo.attributes.position.array.set(sourcePositions);
        geo.attributes.aTarget.array.set(targetPositions);
        geo.attributes.position.needsUpdate = true;
        geo.attributes.aTarget.needsUpdate = true;
      }
    }

    // Transition colors and progress smoothly on every progress tick
    const colorFrom = SCENE_PALETTES[segment];
    const colorTo = SCENE_PALETTES[segment + 1];

    const cA1 = new THREE.Color(colorFrom.a);
    const cA2 = new THREE.Color(colorTo.a);
    const cB1 = new THREE.Color(colorFrom.b);
    const cB2 = new THREE.Color(colorTo.b);

    materialRef.current.uniforms.uColorA.value.copy(cA1.lerp(cA2, localProgress));
    materialRef.current.uniforms.uColorB.value.copy(cB1.lerp(cB2, localProgress));
    materialRef.current.uniforms.uProgress.value = localProgress;
    materialRef.current.uniforms.uColorProgress.value = 0.5 + Math.sin(localProgress * Math.PI) * 0.3;
  }, [scrollProgress, geometries]);

  // Frame tick
  useFrame((state, delta) => {
    if (!materialRef.current) return;
    materialRef.current.uniforms.uTime.value += delta;

    // Subtle gentle rotation of the entire particle universe
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.04;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={geometries[0].length / 3}
          array={geometries[0]}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aTarget"
          count={geometries[1].length / 3}
          array={geometries[1]}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aRandom"
          count={randoms.length}
          array={randoms}
          itemSize={1}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
