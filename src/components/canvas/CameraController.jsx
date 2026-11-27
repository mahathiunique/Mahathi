import { useRef, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';

/**
 * Camera Spline Controller
 * Interpolates camera position and lookAt focal point along a continuous 3D CatmullRom spline
 * mapped to the normalized scroll progress [0.0, 1.0].
 */
export default function CameraController({ scrollProgress = 0 }) {
  const { camera } = useThree();
  const currentPos = useRef(new THREE.Vector3(0, 0, 18));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));

  // Defined waypoint nodes matching the storyboard specification
  const splineWaypoints = useMemo(() => {
    return [
      { t: 0.00, pos: new THREE.Vector3(0, 0, 18), look: new THREE.Vector3(0, 0, 0) },     // Hero
      { t: 0.15, pos: new THREE.Vector3(0, 3, 16), look: new THREE.Vector3(0, 0, 0) },
      { t: 0.25, pos: new THREE.Vector3(-3, 6, 12), look: new THREE.Vector3(0, -2, 0) },   // OASIS Ocean Wave
      { t: 0.40, pos: new THREE.Vector3(3, -1, 11), look: new THREE.Vector3(0, 0, 0) },    // ApolloX Helix
      { t: 0.60, pos: new THREE.Vector3(-2, 3, 13), look: new THREE.Vector3(0, 1, 0) },    // Smart Campus
      { t: 0.78, pos: new THREE.Vector3(0, 0, 15), look: new THREE.Vector3(0, 0, 0) },     // Experience Galaxy
      { t: 1.00, pos: new THREE.Vector3(0, 0, 8.5), look: new THREE.Vector3(0, 0, -2) },   // Singularity Vortex
    ];
  }, []);

  // Compute interpolated camera state for current progress
  const targetState = useMemo(() => {
    const p = Math.min(Math.max(scrollProgress, 0), 1);

    // Find segment
    let idx = 0;
    while (idx < splineWaypoints.length - 1 && splineWaypoints[idx + 1].t < p) {
      idx++;
    }

    const p0 = splineWaypoints[idx];
    const p1 = splineWaypoints[Math.min(idx + 1, splineWaypoints.length - 1)];

    const span = p1.t - p0.t;
    const localT = span > 0 ? (p - p0.t) / span : 0;
    // Cubic smooth step
    const easedT = localT * localT * (3 - 2 * localT);

    const pos = new THREE.Vector3().lerpVectors(p0.pos, p1.pos, easedT);
    const look = new THREE.Vector3().lerpVectors(p0.look, p1.look, easedT);

    return { pos, look };
  }, [scrollProgress, splineWaypoints]);

  useFrame((_, delta) => {
    // Smooth damping for buttery camera motion
    const damping = Math.min(delta * 4.5, 0.15);
    currentPos.current.lerp(targetState.pos, damping);
    currentLookAt.current.lerp(targetState.look, damping);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
