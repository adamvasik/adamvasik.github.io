import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ProjectItem, SectionId, StackLayerId } from '../../types/portfolio';

interface HologramForgeProps {
  activeSection: SectionId;
  activeProject: ProjectItem;
  activeStackLayer: StackLayerId | null;
  onCycleProject: () => void;
}

export const HologramForge: React.FC<HologramForgeProps> = ({
  activeSection,
  activeProject,
  activeStackLayer,
  onCycleProject,
}) => {
  const stageRef = useRef<THREE.Group>(null);
  const emitterRingRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Mode sub-groups
  const blockchainRef = useRef<THREE.Group>(null);
  const configuratorRef = useRef<THREE.Group>(null);
  const timerRef = useRef<THREE.Group>(null);
  const astRef = useRef<THREE.Group>(null);
  const stackRef = useRef<THREE.Group>(null);
  const scaleVec = useMemo(() => new THREE.Vector3(), []);

  const isStackMode = activeSection === 'stack' || activeStackLayer !== null;
  const activeColor = useMemo(
    () => new THREE.Color(activeProject.accentColor),
    [activeProject.accentColor]
  );

  // Rising particle stream geometry from emitter pad to floating hologram
  const particleCount = 48;
  const particleSeeds = useMemo(() => {
    return Array.from({ length: particleCount }, (_, i) => ({
      angle: (i / particleCount) * Math.PI * 2 * 3,
      radius: 0.06 + (i % 5) * 0.032,
      speed: 0.25 + (i % 7) * 0.06,
      offset: (i / particleCount) * 1.0,
    }));
  }, []);

  const particlePositions = useMemo(() => new Float32Array(particleCount * 3), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const damp = 1 - Math.exp(-6 * delta);

    // Floating hologram stage bob & gentle rotation
    if (stageRef.current) {
      stageRef.current.position.y = 0.42 + Math.sin(t * 1.8) * 0.025;
      stageRef.current.rotation.y += delta * 0.42;
    }

    if (emitterRingRef.current) {
      emitterRingRef.current.rotation.z = t * 0.55;
    }

    // Update rising particle stream
    if (particlesRef.current) {
      const attr = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        const p = particleSeeds[i];
        const phase = (t * p.speed + p.offset) % 1;
        const spiral = p.angle + phase * 3.5;
        const r = p.radius * (1 - phase * 0.35);
        attr.setXYZ(i, Math.cos(spiral) * r, 0.04 + phase * 0.65, Math.sin(spiral) * r);
      }
      attr.needsUpdate = true;
    }

    // Smoothly scale active sculpture mode vs inactive modes
    const scaleTarget = (visible: boolean) => (visible ? 1 : 0.001);
    const updateMode = (grp: THREE.Group | null, active: boolean) => {
      if (!grp) return;
      const target = scaleTarget(active);
      scaleVec.set(target, target, target);
      grp.scale.lerp(scaleVec, damp);
      grp.visible = grp.scale.x > 0.015;
    };

    updateMode(stackRef.current, isStackMode);
    updateMode(blockchainRef.current, !isStackMode && activeProject.hologramType === 'blockchain');
    updateMode(configuratorRef.current, !isStackMode && activeProject.hologramType === 'configurator');
    updateMode(timerRef.current, !isStackMode && activeProject.hologramType === 'timer');
    updateMode(astRef.current, !isStackMode && activeProject.hologramType === 'ast');

    // Mode-specific internal choreography
    if (configuratorRef.current && configuratorRef.current.visible) {
      configuratorRef.current.rotation.x = Math.sin(t * 0.9) * 0.35;
    }

    if (timerRef.current && timerRef.current.visible) {
      const children = timerRef.current.children;
      if (children[1]) children[1].rotation.z = t * 0.9;
      if (children[2]) children[2].rotation.z = -t * 1.45;
      if (children[3]) children[3].rotation.z = t * 2.1;
      for (let idx = 4; idx < children.length; idx++) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 2.6 + idx * 0.9);
        children[idx].scale.y = 0.45 + pulse * 0.9;
      }
    }
  });

  // 3 Stack tiers for Fullstack Reality Pipeline mode
  const stackTiers: { id: StackLayerId; y: number; color: string; size: number }[] = [
    { id: 'cloud', y: -0.14, color: '#34d399', size: 0.22 },
    { id: 'api', y: 0.0, color: '#a78bfa', size: 0.19 },
    { id: 'frontend', y: 0.14, color: '#38e8ff', size: 0.16 },
  ];

  return (
    <group
      position={[0.8, 0.765, -0.07]}
      onClick={(e) => {
        if (e.delta > 4) return;
        e.stopPropagation();
        onCycleProject();
      }}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      {/* ===================== ANODIZED HOLOGRAM EMITTER PAD ===================== */}
      <mesh position={[0, 0.012, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.21, 0.24, 0.024, 36]} />
        <meshStandardMaterial color="#141b26" roughness={0.28} metalness={0.85} />
      </mesh>
      <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.165, 0.185, 48]} />
        <meshStandardMaterial
          color={activeColor}
          emissive={activeColor}
          emissiveIntensity={1.9}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={emitterRingRef} position={[0, 0.026, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.09, 0.105, 6]} />
        <meshStandardMaterial
          color={activeColor}
          emissive={activeColor}
          emissiveIntensity={1.65}
          toneMapped={false}
        />
      </mesh>

      {/* Soft Vertical Light Cone */}
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.24, 0.14, 0.66, 24, 1, true]} />
        <meshBasicMaterial
          color={activeColor}
          transparent
          opacity={0.055}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Rising Particle Stream */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color={activeColor}
          size={0.014}
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </points>

      {/* ===================== FLOATING HOLOGRAPHIC STAGE ===================== */}
      <group ref={stageRef} position={[0, 0.42, 0]}>
        {/* Mode A: Proof-of-Capacity Layer-1 Blockchain (Nexari) */}
        <group ref={blockchainRef}>
          <mesh>
            <icosahedronGeometry args={[0.135, 1]} />
            <meshStandardMaterial
              color="#38e8ff"
              emissive="#38e8ff"
              emissiveIntensity={1.45}
              wireframe
              toneMapped={false}
            />
          </mesh>
          <mesh>
            <octahedronGeometry args={[0.068, 0]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#38e8ff"
              emissiveIntensity={2.0}
              toneMapped={false}
            />
          </mesh>
          {[0, 1, 2].map((rIdx) => (
            <mesh key={rIdx} rotation={[rIdx * 0.9, rIdx * 1.1, 0]}>
              <torusGeometry args={[0.185, 0.0045, 8, 48]} />
              <meshStandardMaterial
                color="#7dd3fc"
                emissive="#38e8ff"
                emissiveIntensity={1.6}
                toneMapped={false}
              />
            </mesh>
          ))}
        </group>

        {/* Mode B: Multi-Tenant 3D Configurator SaaS (Triad) */}
        <group ref={configuratorRef}>
          <mesh>
            <torusKnotGeometry args={[0.105, 0.032, 96, 18]} />
            <meshStandardMaterial
              color="#c4b5fd"
              emissive="#a78bfa"
              emissiveIntensity={1.45}
              wireframe
              toneMapped={false}
            />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.055, 0]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#a78bfa"
              emissiveIntensity={1.9}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Mode C: Concurrent Multi-Timer Engine (FlowTimer) */}
        <group ref={timerRef}>
          <mesh>
            <octahedronGeometry args={[0.048, 0]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#34d399"
              emissiveIntensity={2.0}
              toneMapped={false}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2.2, 0.25, 0]}>
            <torusGeometry args={[0.185, 0.0055, 10, 48]} />
            <meshStandardMaterial
              color="#6ee7b7"
              emissive="#34d399"
              emissiveIntensity={1.65}
              toneMapped={false}
            />
          </mesh>
          <mesh rotation={[Math.PI / 3, -0.5, 0.4]}>
            <torusGeometry args={[0.14, 0.005, 10, 44]} />
            <meshStandardMaterial
              color="#a7f3d0"
              emissive="#34d399"
              emissiveIntensity={1.55}
              toneMapped={false}
            />
          </mesh>
          <mesh rotation={[-Math.PI / 3.2, 0.45, -0.25]}>
            <torusGeometry args={[0.095, 0.0045, 10, 36]} />
            <meshStandardMaterial
              color="#34d399"
              emissive="#34d399"
              emissiveIntensity={1.75}
              toneMapped={false}
            />
          </mesh>
          {[-0.1, -0.06, -0.02, 0.02, 0.06, 0.1].map((bx, idx) => (
            <mesh key={idx} position={[bx, -0.145, Math.sin(idx * 1.1) * 0.035]}>
              <boxGeometry args={[0.018, 0.065, 0.018]} />
              <meshStandardMaterial
                color="#6ee7b7"
                emissive="#34d399"
                emissiveIntensity={1.45}
                toneMapped={false}
              />
            </mesh>
          ))}
        </group>

        {/* Mode D: Recursive-Descent AST Parser (@adamvasik/markdown) */}
        <group ref={astRef}>
          {[
            [0, 0.09, 0],
            [-0.12, -0.03, 0.07],
            [0.12, -0.03, 0.07],
            [0, -0.03, -0.13],
            [0, -0.14, 0],
          ].map((pos, idx) => (
            <mesh key={idx} position={pos as [number, number, number]}>
              <octahedronGeometry args={[idx === 0 ? 0.052 : 0.035, 0]} />
              <meshStandardMaterial
                color="#ffd29d"
                emissive="#ffb36b"
                emissiveIntensity={1.7}
                toneMapped={false}
              />
            </mesh>
          ))}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.175, 0.0045, 8, 36]} />
            <meshStandardMaterial
              color="#ffb36b"
              emissive="#ffb36b"
              emissiveIntensity={1.45}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Mode E: Interactive Fullstack Reality Pipeline (Stack View) */}
        <group ref={stackRef}>
          {stackTiers.map((tier) => {
            const isHighlighted =
              activeStackLayer === tier.id ||
              (activeStackLayer === 'systems' && tier.id === 'api');
            return (
              <group key={tier.id} position={[0, tier.y, 0]}>
                <mesh>
                  <boxGeometry args={[tier.size, 0.016, tier.size]} />
                  <meshStandardMaterial
                    color={tier.color}
                    emissive={tier.color}
                    emissiveIntensity={isHighlighted ? 2.2 : 1.0}
                    transparent
                    opacity={isHighlighted ? 0.95 : 0.55}
                    toneMapped={false}
                  />
                </mesh>
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[tier.size * 0.72, tier.size * 0.76, 4]} />
                  <meshStandardMaterial
                    color={tier.color}
                    emissive={tier.color}
                    emissiveIntensity={isHighlighted ? 2.1 : 1.1}
                    toneMapped={false}
                  />
                </mesh>
              </group>
            );
          })}
          {/* Vertical Spine Connecting Fullstack Tiers */}
          <mesh>
            <cylinderGeometry args={[0.004, 0.004, 0.34, 8]} />
            <meshStandardMaterial
              color="#e2e8f0"
              emissive="#38e8ff"
              emissiveIntensity={1.5}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
};
