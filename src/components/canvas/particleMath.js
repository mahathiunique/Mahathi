/**
 * Generates geometric coordinate arrays (Float32Array) for 6 target morph scenes.
 */

// Scene 1: Glowing Dual-Axis Energy Torus
export function generateTorus(count, R = 5.5, r = 2.0) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = Math.random() * Math.PI * 2;
    const v = Math.random() * Math.PI * 2;
    // Add subtle dispersion
    const randR = r + (Math.random() - 0.5) * 0.6;
    const x = (R + randR * Math.cos(v)) * Math.cos(u);
    const y = (R + randR * Math.cos(v)) * Math.sin(u);
    const z = randR * Math.sin(v);

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
  }
  return positions;
}

// Scene 2: OASIS - Undulating Ocean Wave-Terrain & Satellite Sweep
export function generateOceanWave(count, size = 16) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const x = (Math.random() - 0.5) * size * 1.6;
    const z = (Math.random() - 0.5) * size;
    // Multi-frequency wave pattern
    const y = Math.sin(x * 0.5) * 1.5 + Math.cos(z * 0.6) * 1.2 + (Math.random() - 0.5) * 0.3;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y - 2.5; // lower in viewport
    positions[i * 3 + 2] = z;
  }
  return positions;
}

// Scene 3: ApolloX - Twisting DNA Helix & Heartbeat Ribbon
export function generateHelixRibbon(count, turns = 5, length = 18, radius = 2.8) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const t = (i / count);
    const strand = i % 2 === 0 ? 0 : Math.PI; // dual strand
    const angle = t * Math.PI * 2 * turns + strand;
    const x = (t - 0.5) * length;
    let y = Math.sin(angle) * radius;
    let z = Math.cos(angle) * radius;

    // Heartbeat ECG spike injection around center (t between 0.4 and 0.6)
    if (t > 0.45 && t < 0.55) {
      const qrs = Math.sin((t - 0.45) * Math.PI * 20);
      y += qrs * 3.5;
    }

    // Micro-jitter
    y += (Math.random() - 0.5) * 0.4;
    z += (Math.random() - 0.5) * 0.4;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
  }
  return positions;
}

// Scene 4: Smart Campus Connect - Connected Constellation Hub Network
export function generateConstellation(count, numHubs = 12, spread = 9) {
  const positions = new Float32Array(count * 3);
  // Generate 12 fixed hub anchors
  const hubs = [];
  for (let h = 0; h < numHubs; h++) {
    const phi = Math.acos(-1 + (2 * h) / numHubs);
    const theta = Math.sqrt(numHubs * Math.PI) * phi;
    hubs.push({
      x: spread * Math.cos(theta) * Math.sin(phi),
      y: (spread * 0.6) * Math.sin(theta) * Math.sin(phi),
      z: spread * Math.cos(phi),
    });
  }

  for (let i = 0; i < count; i++) {
    // 70% particles cluster tightly around hubs; 30% form linear bridges
    if (Math.random() < 0.7) {
      const hub = hubs[Math.floor(Math.random() * numHubs)];
      const r = Math.pow(Math.random(), 2) * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;

      positions[i * 3] = hub.x + r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = hub.y + r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = hub.z + r * Math.cos(phi);
    } else {
      // Connect random two hubs
      const h1 = hubs[Math.floor(Math.random() * numHubs)];
      const h2 = hubs[Math.floor(Math.random() * numHubs)];
      const lerp = Math.random();

      positions[i * 3] = h1.x + (h2.x - h1.x) * lerp + (Math.random() - 0.5) * 0.3;
      positions[i * 3 + 1] = h1.y + (h2.y - h1.y) * lerp + (Math.random() - 0.5) * 0.3;
      positions[i * 3 + 2] = h1.z + (h2.z - h1.z) * lerp + (Math.random() - 0.5) * 0.3;
    }
  }
  return positions;
}

// Scene 5: Experience & Mastery - Drifting Galaxy Spiral Disk
export function generateGalaxy(count, arms = 4, maxRadius = 11) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = Math.pow(Math.random(), 1.5) * maxRadius;
    const armIndex = i % arms;
    const armAngle = (armIndex / arms) * Math.PI * 2;
    // Logarithmic spiral twist
    const spin = r * 0.65;
    const angle = armAngle + spin + (Math.random() - 0.5) * 0.6;

    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;
    // Vertical thin disk with thicker bulge at core
    const coreThickness = Math.max(0.2, (1 - r / maxRadius) * 2.2);
    const y = (Math.random() - 0.5) * coreThickness;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
  }
  return positions;
}

// Scene 6: Contact - Relativistic Black-Hole Singularity Vortex
export function generateVortex(count, maxRadius = 12) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    // Dense concentration near singularity
    const norm = Math.pow(Math.random(), 2.8);
    const r = 0.4 + norm * maxRadius;
    // Tight relativistic spiral twist
    const theta = Math.random() * Math.PI * 2 + (1.0 / (r + 0.1)) * 3.5;

    const x = Math.cos(theta) * r;
    const y = (Math.sin(theta) * r) * 0.45; // oblique perspective tilt
    // Funnel downward into negative z
    const z = -Math.pow((maxRadius - r) / maxRadius, 2) * 5.0 + (Math.random() - 0.5) * 0.5;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
  }
  return positions;
}
