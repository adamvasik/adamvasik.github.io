import React, { useMemo } from 'react';
import { MeshReflectorMaterial } from '@react-three/drei';
import { createWalnutWoodTexture } from '../textures/fabricTexture';
import { MoodPreset } from '../../types/portfolio';

interface FuturisticRoomProps {
  mood: MoodPreset;
}

export const FuturisticRoom: React.FC<FuturisticRoomProps> = ({ mood }) => {
  const walnutTexture = useMemo(() => createWalnutWoodTexture(), []);

  // 28 architectural vertical walnut acoustic slats along the back-left feature wall
  const slats = useMemo(() => {
    const count = 28;
    return Array.from({ length: count }, (_, i) => -3.55 + i * 0.14);
  }, []);

  return (
    <group>
      {/* Reflective Dark Architectural Slate Floor (y = 0) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -0.3]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={512}
          mixBlur={0.88}
          mixStrength={26}
          roughness={0.86}
          depthScale={1.0}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#0a0f1a"
          metalness={0.45}
          mirror={0.35}
        />
      </mesh>

      {/* Subtle Recessed Floor Linear Accent Channels */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, 0.002, 0.88]}>
        <planeGeometry args={[3.4, 0.016]} />
        <meshStandardMaterial
          color={mood.accentColor}
          emissive={mood.accentColor}
          emissiveIntensity={1.5}
          toneMapped={false}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.95, 0.002, -0.65]}>
        <planeGeometry args={[0.016, 2.7]} />
        <meshStandardMaterial
          color="#ffb36b"
          emissive="#ffb36b"
          emissiveIntensity={1.2}
          toneMapped={false}
        />
      </mesh>

      {/* Back-Left Acoustic Feature Wall (z = -2.25, x: -3.8..+0.4) */}
      <group position={[0, 0, -2.25]}>
        {/* Dark Acoustic Felt Backing */}
        <mesh position={[-1.7, 1.45, -0.04]} receiveShadow>
          <boxGeometry args={[4.3, 2.95, 0.06]} />
          <meshStandardMaterial color="#111620" roughness={0.94} metalness={0.05} />
        </mesh>

        {/* Vertical Walnut Acoustic Slats */}
        {slats.map((x, idx) => (
          <mesh key={idx} position={[x, 1.45, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.065, 2.9, 0.045]} />
            <meshStandardMaterial
              map={walnutTexture}
              color="#7a5136"
              roughness={0.58}
              metalness={0.08}
            />
          </mesh>
        ))}

        {/* Warm Amber Indirect Architectural Cove Light Strip */}
        <mesh position={[-1.7, 2.83, 0.04]}>
          <boxGeometry args={[4.1, 0.025, 0.03]} />
          <meshStandardMaterial
            color="#ffba75"
            emissive="#ffb067"
            emissiveIntensity={2.0}
            toneMapped={false}
          />
        </mesh>

        {/* Floating Minimalist Dark Titanium Shelf */}
        <group position={[-1.25, 1.62, 0.14]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.42, 0.036, 0.24]} />
            <meshStandardMaterial color="#18202c" roughness={0.35} metalness={0.75} />
          </mesh>
          {/* Shelf Under-Glow */}
          <mesh position={[0, -0.02, -0.06]}>
            <boxGeometry args={[1.34, 0.008, 0.02]} />
            <meshStandardMaterial
              color="#ffb36b"
              emissive="#ffb36b"
              emissiveIntensity={1.6}
              toneMapped={false}
            />
          </mesh>

          {/* Geometric Ceramic Bonsai Planter */}
          <group position={[-0.45, 0.018, 0]}>
            <mesh position={[0, 0.045, 0]} castShadow>
              <cylinderGeometry args={[0.075, 0.055, 0.09, 12]} />
              <meshStandardMaterial color="#252c38" roughness={0.75} metalness={0.15} />
            </mesh>
            <mesh position={[0, 0.13, 0]} castShadow>
              <cylinderGeometry args={[0.012, 0.018, 0.1, 8]} />
              <meshStandardMaterial color="#4a3122" roughness={0.9} />
            </mesh>
            <mesh position={[0.025, 0.19, 0.01]} castShadow>
              <icosahedronGeometry args={[0.068, 1]} />
              <meshStandardMaterial color="#2f6653" roughness={0.78} />
            </mesh>
            <mesh position={[-0.035, 0.165, -0.01]} castShadow>
              <icosahedronGeometry args={[0.048, 1]} />
              <meshStandardMaterial color="#3c7a64" roughness={0.78} />
            </mesh>
          </group>

          {/* Stacked Architectural Design Books */}
          <group position={[0.06, 0.018, 0]}>
            <mesh position={[0, 0.015, 0]} castShadow>
              <boxGeometry args={[0.24, 0.03, 0.17]} />
              <meshStandardMaterial color="#1f2937" roughness={0.65} />
            </mesh>
            <mesh position={[0.01, 0.042, 0]} rotation={[0, 0.08, 0]} castShadow>
              <boxGeometry args={[0.22, 0.024, 0.16]} />
              <meshStandardMaterial color="#cbd5e1" roughness={0.7} />
            </mesh>
          </group>

          {/* Glowing Glass Artifact Monolith */}
          <group position={[0.48, 0.12, 0]}>
            <mesh castShadow>
              <octahedronGeometry args={[0.08, 0]} />
              <meshPhysicalMaterial
                color="#a5f3fc"
                roughness={0.08}
                metalness={0.1}
                transmission={0.75}
                thickness={0.2}
              />
            </mesh>
            <mesh position={[0, -0.09, 0]}>
              <cylinderGeometry args={[0.05, 0.06, 0.02, 16]} />
              <meshStandardMaterial
                color={mood.accentColor}
                emissive={mood.accentColor}
                emissiveIntensity={1.6}
                toneMapped={false}
              />
            </mesh>
          </group>
        </group>
      </group>

      {/* Left Side Wall Enclosure (subtle dark architectural paneling) */}
      <mesh position={[-3.85, 1.45, -0.3]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[4.2, 2.95, 0.08]} />
        <meshStandardMaterial color="#0b1019" roughness={0.85} metalness={0.18} />
      </mesh>

      {/* Panoramic Floor-to-Ceiling Glass Facade Mullions (Back-Right & Right) */}
      <group>
        {/* Back-right glass curtain wall (x: 0.45..2.85, z = -2.25) */}
        <mesh position={[1.65, 1.45, -2.25]}>
          <planeGeometry args={[2.45, 2.9]} />
          <meshPhysicalMaterial
            color="#0e2238"
            transparent
            opacity={0.18}
            roughness={0.08}
            metalness={0.15}
            reflectivity={0.85}
          />
        </mesh>
        {[0.44, 1.65, 2.85].map((mx, i) => (
          <mesh key={`bm-${i}`} position={[mx, 1.45, -2.25]} castShadow>
            <boxGeometry args={[0.06, 2.95, 0.09]} />
            <meshStandardMaterial color="#121822" metalness={0.8} roughness={0.32} />
          </mesh>
        ))}

        {/* Right glass curtain wall (x = 2.85, z: -2.25..+1.8) */}
        <mesh position={[2.85, 1.45, -0.22]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[4.1, 2.9]} />
          <meshPhysicalMaterial
            color="#0e2238"
            transparent
            opacity={0.16}
            roughness={0.08}
            metalness={0.15}
            reflectivity={0.85}
          />
        </mesh>
        {[-0.9, 0.45, 1.8].map((mz, i) => (
          <mesh key={`rm-${i}`} position={[2.85, 1.45, mz]} castShadow>
            <boxGeometry args={[0.09, 2.95, 0.06]} />
            <meshStandardMaterial color="#121822" metalness={0.8} roughness={0.32} />
          </mesh>
        ))}

        {/* Horizontal Window Transoms */}
        <mesh position={[1.65, 0.04, -2.25]}>
          <boxGeometry args={[2.5, 0.08, 0.1]} />
          <meshStandardMaterial color="#121822" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[2.85, 0.04, -0.22]}>
          <boxGeometry args={[0.1, 0.08, 4.1]} />
          <meshStandardMaterial color="#121822" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>

      {/* Architectural Ceiling Slab & Recessed Linear Light Blades */}
      <group position={[-0.4, 2.92, -0.35]}>
        <mesh>
          <boxGeometry args={[6.9, 0.08, 4.3]} />
          <meshStandardMaterial color="#090d14" roughness={0.82} metalness={0.2} />
        </mesh>
        {[-1.1, 0.65].map((lx, idx) => (
          <mesh key={idx} position={[lx, -0.045, -0.2]}>
            <boxGeometry args={[0.04, 0.015, 3.2]} />
            <meshStandardMaterial
              color="#d6f6ff"
              emissive={idx === 0 ? '#9be8ff' : mood.accentColor}
              emissiveIntensity={1.65}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};
