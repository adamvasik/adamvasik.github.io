import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MoodPreset } from '../../types/portfolio';

interface CitySkylineProps {
  mood: MoodPreset;
}

interface BuildingSpec {
  x: number;
  z: number;
  w: number;
  h: number;
  d: number;
  seed: number;
  hasSpire: boolean;
}

const SKY_VERTEX_SHADER = `
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SKY_FRAGMENT_SHADER = `
  uniform vec3 uTopColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uGlowColor;
  varying vec3 vWorldPos;
  void main() {
    vec3 dir = normalize(vWorldPos);
    float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
    float horizonBand = pow(1.0 - abs(dir.y), 4.5);
    vec3 col = mix(uHorizonColor, uTopColor, smoothstep(0.45, 0.92, h));
    col += uGlowColor * horizonBand * 0.52;
    gl_FragColor = vec4(col, 1.0);
  }
`;

const BUILDING_VERTEX_SHADER = `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const BUILDING_FRAGMENT_SHADER = `
  uniform float uTime;
  uniform float uSeed;
  uniform vec3 uAccent;
  uniform vec3 uWarm;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vWorldPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    // Dark architectural obsidian facade
    vec3 base = vec3(0.025, 0.036, 0.062);

    // Skip roof/bottom windows
    float isSide = 1.0 - step(0.8, abs(vNormalW.y));
    vec2 grid = vec2(floor(vWorldPos.x * 2.4 + vWorldPos.z * 2.4), floor(vWorldPos.y * 3.1));
    vec2 cell = fract(vec2(vWorldPos.x * 2.4 + vWorldPos.z * 2.4, vWorldPos.y * 3.1));

    float frameX = smoothstep(0.18, 0.24, cell.x) * (1.0 - smoothstep(0.76, 0.82, cell.x));
    float frameY = smoothstep(0.24, 0.30, cell.y) * (1.0 - smoothstep(0.70, 0.76, cell.y));
    float windowMask = frameX * frameY * isSide;

    float rnd = hash(grid + vec2(uSeed * 13.7, uSeed * 5.3));
    float twinkle = 0.85 + 0.15 * sin(uTime * (0.4 + rnd * 1.4) + rnd * 20.0);
    float lit = step(0.54, rnd);

    vec3 winColor = mix(uAccent, uWarm, step(0.72, fract(rnd * 7.3)));
    // Subtle vertical light falloff near base
    float heightFade = smoothstep(-2.0, 2.0, vWorldPos.y);

    vec3 col = base + winColor * windowMask * lit * twinkle * heightFade * 1.15;

    // Subtle atmospheric edge rim
    float topBand = smoothstep(0.94, 0.99, vUv.y) * isSide;
    col += uAccent * topBand * 0.28;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const CitySkyline: React.FC<CitySkylineProps> = ({ mood }) => {
  const skyMatRef = useRef<THREE.ShaderMaterial>(null);
  const trafficRef = useRef<THREE.InstancedMesh>(null);
  const beaconMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const skyUniforms = useMemo(
    () => ({
      uTopColor: { value: new THREE.Color(mood.skyTop) },
      uHorizonColor: { value: new THREE.Color(mood.skyHorizon) },
      uGlowColor: { value: new THREE.Color(mood.skyGlow) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const buildings = useMemo<BuildingSpec[]>(() => {
    const list: BuildingSpec[] = [];
    // Back-right & right-side panoramic megastructures visible through glass facade
    const raw: [number, number, number, number, number, number, boolean][] = [
      [2.5, -7.2, 1.6, 11.5, 1.5, 1.1, true],
      [4.8, -8.5, 2.1, 15.0, 1.8, 2.4, true],
      [7.6, -7.0, 1.9, 10.5, 1.7, 3.7, false],
      [6.8, -3.5, 2.2, 13.8, 2.0, 4.9, true],
      [9.4, -1.2, 2.4, 16.5, 2.2, 5.2, true],
      [8.2, 2.4, 2.0, 12.2, 1.9, 6.1, false],
      [11.2, 5.2, 2.5, 14.4, 2.3, 7.8, true],
      [0.2, -10.4, 2.4, 13.2, 2.0, 8.3, false],
      [3.4, -12.6, 2.8, 18.0, 2.4, 9.6, true],
      [12.0, -6.4, 3.0, 19.5, 2.6, 10.2, true],
      [-2.8, -11.5, 2.6, 12.0, 2.2, 11.4, false],
    ];
    raw.forEach(([x, z, w, h, d, seed, hasSpire]) => {
      list.push({ x, z, w, h, d, seed, hasSpire });
    });
    return list;
  }, []);

  const buildingMaterials = useMemo(() => {
    return buildings.map(
      (b) =>
        new THREE.ShaderMaterial({
          vertexShader: BUILDING_VERTEX_SHADER,
          fragmentShader: BUILDING_FRAGMENT_SHADER,
          uniforms: {
            uTime: { value: 0 },
            uSeed: { value: b.seed },
            uAccent: { value: new THREE.Color('#38e8ff') },
            uWarm: { value: new THREE.Color('#ffb36b') },
          },
        })
    );
  }, [buildings]);

  // Aerial light traffic streaks
  const trafficDummy = useMemo(() => new THREE.Object3D(), []);
  const trafficCount = 24;
  const trafficSpecs = useMemo(() => {
    return Array.from({ length: trafficCount }, (_, i) => ({
      laneZ: -4.8 - (i % 6) * 1.4,
      y: 1.6 + (i % 5) * 1.35,
      speed: (i % 2 === 0 ? 1 : -1) * (1.8 + (i % 4) * 0.65),
      offset: (i * 3.1) % 24,
      len: 0.45 + (i % 3) * 0.25,
    }));
  }, []);

  const targetTop = useMemo(() => new THREE.Color(), []);
  const targetHorizon = useMemo(() => new THREE.Color(), []);
  const targetGlow = useMemo(() => new THREE.Color(), []);
  const targetAccent = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const damp = 1 - Math.exp(-3.5 * delta);

    targetTop.set(mood.skyTop);
    targetHorizon.set(mood.skyHorizon);
    targetGlow.set(mood.skyGlow);
    targetAccent.set(mood.accentColor);

    if (skyMatRef.current) {
      skyMatRef.current.uniforms.uTopColor.value.lerp(targetTop, damp);
      skyMatRef.current.uniforms.uHorizonColor.value.lerp(targetHorizon, damp);
      skyMatRef.current.uniforms.uGlowColor.value.lerp(targetGlow, damp);
    }

    buildingMaterials.forEach((mat) => {
      mat.uniforms.uTime.value = t;
      mat.uniforms.uAccent.value.lerp(targetAccent, damp);
    });

    if (beaconMatRef.current) {
      beaconMatRef.current.emissiveIntensity = 1.6 + Math.sin(t * 2.4) * 0.6;
    }

    if (trafficRef.current) {
      for (let i = 0; i < trafficCount; i++) {
        const sp = trafficSpecs[i];
        const xSpan = 22;
        const x = ((((t * sp.speed + sp.offset) % xSpan) + xSpan) % xSpan) - 6;
        trafficDummy.position.set(x, sp.y, sp.laneZ);
        trafficDummy.scale.set(sp.len, 0.018, 0.018);
        trafficDummy.updateMatrix();
        trafficRef.current.setMatrixAt(i, trafficDummy.matrix);
      }
      trafficRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Procedural Twilight / Dawn Gradient Sky Dome */}
      <mesh scale={44}>
        <sphereGeometry args={[1, 32, 24]} />
        <shaderMaterial
          ref={skyMatRef}
          side={THREE.BackSide}
          depthWrite={false}
          vertexShader={SKY_VERTEX_SHADER}
          fragmentShader={SKY_FRAGMENT_SHADER}
          uniforms={skyUniforms}
        />
      </mesh>

      {/* Distant Atmospheric Horizon Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[4, -2.5, -6]}>
        <planeGeometry args={[60, 60]} />
        <meshBasicMaterial color={mood.skyTop} />
      </mesh>

      {/* Futuristic Megastructures */}
      {buildings.map((b, idx) => (
        <group key={idx} position={[b.x, b.h * 0.5 - 2.6, b.z]}>
          <mesh material={buildingMaterials[idx]}>
            <boxGeometry args={[b.w, b.h, b.d]} />
          </mesh>
          {b.hasSpire && (
            <group position={[0, b.h * 0.5 + 0.9, 0]}>
              <mesh>
                <cylinderGeometry args={[0.025, 0.055, 1.8, 8]} />
                <meshStandardMaterial color="#1a2436" metalness={0.8} roughness={0.3} />
              </mesh>
              <mesh position={[0, 0.95, 0]}>
                <sphereGeometry args={[0.055, 8, 8]} />
                <meshStandardMaterial
                  ref={idx === 0 ? beaconMatRef : undefined}
                  color={mood.accentColor}
                  emissive={mood.accentColor}
                  emissiveIntensity={2.1}
                  toneMapped={false}
                />
              </mesh>
            </group>
          )}
        </group>
      ))}

      {/* Drifting Aerial Traffic Streaks */}
      <instancedMesh ref={trafficRef} args={[undefined, undefined, trafficCount]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#ffb36b" toneMapped={false} transparent opacity={0.88} />
      </instancedMesh>
    </group>
  );
};
