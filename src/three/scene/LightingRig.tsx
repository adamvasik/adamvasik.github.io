import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MoodPreset } from '../../types/portfolio';

interface LightingRigProps {
  mood: MoodPreset;
  projectAccent: string;
}

export const LightingRig: React.FC<LightingRigProps> = ({ mood, projectAccent }) => {
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const fillLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const holoLightRef = useRef<THREE.PointLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);

  const targetKey = useMemo(() => new THREE.Color(), []);
  const targetFill = useMemo(() => new THREE.Color(), []);
  const targetRim = useMemo(() => new THREE.Color(), []);
  const targetHolo = useMemo(() => new THREE.Color(), []);

  useFrame((_, delta) => {
    const damp = 1 - Math.exp(-3.5 * delta);
    targetKey.set(mood.keyColor);
    targetFill.set(mood.fillColor);
    targetRim.set(mood.rimColor);
    targetHolo.set(projectAccent);

    if (keyLightRef.current) {
      keyLightRef.current.color.lerp(targetKey, damp);
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        keyLightRef.current.intensity,
        mood.keyIntensity,
        damp
      );
    }

    if (fillLightRef.current) {
      fillLightRef.current.color.lerp(targetFill, damp);
      fillLightRef.current.intensity = THREE.MathUtils.lerp(
        fillLightRef.current.intensity,
        mood.fillIntensity,
        damp
      );
    }

    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(targetRim, damp);
      rimLightRef.current.intensity = THREE.MathUtils.lerp(
        rimLightRef.current.intensity,
        mood.rimIntensity,
        damp
      );
    }

    if (holoLightRef.current) {
      holoLightRef.current.color.lerp(targetHolo, damp);
    }

    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        mood.ambientIntensity,
        damp
      );
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={mood.ambientIntensity} color="#b8d0eb" />
      <hemisphereLight args={['#8cc8ff', '#1b1410', 0.42]} />

      {/* Warm Studio Key Light (Task Lamp + Front-Left 45deg sculpting Adam's face & desk) */}
      <directionalLight
        ref={keyLightRef}
        position={[-1.4, 2.35, 1.75]}
        intensity={mood.keyIntensity}
        color={mood.keyColor}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-camera-near={0.5}
        shadow-camera-far={9}
        shadow-camera-left={-2.5}
        shadow-camera-right={2.5}
        shadow-camera-top={2.5}
        shadow-camera-bottom={-1.5}
      />

      {/* Cool Screen & Desk Bounce Fill illuminating Adam's face cleanly from front */}
      <pointLight
        ref={fillLightRef}
        position={[0.15, 1.25, 0.55]}
        intensity={mood.fillIntensity}
        distance={4.5}
        decay={1.8}
        color={mood.fillColor}
      />

      {/* Panoramic Skyline Rim Light separating hair, shoulders, and chair silhouette */}
      <directionalLight
        ref={rimLightRef}
        position={[3.2, 2.1, -2.4]}
        intensity={mood.rimIntensity}
        color={mood.rimColor}
      />

      {/* Hologram Forge Local Illumination */}
      <pointLight
        ref={holoLightRef}
        position={[0.8, 1.22, -0.07]}
        intensity={1.3}
        distance={2.6}
        decay={2}
        color={projectAccent}
      />

      {/* Warm Acoustic Walnut Wall Cove Accent */}
      <pointLight position={[-1.2, 2.35, -1.7]} intensity={0.9} distance={4.2} color="#ffb36b" />
    </>
  );
};
