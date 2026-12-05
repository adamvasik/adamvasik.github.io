import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { MoodPreset, ProjectItem, SectionId, StackLayerId } from '../../types/portfolio';
import { CitySkyline } from './CitySkyline';
import { FuturisticRoom } from './FuturisticRoom';
import { Workstation } from './Workstation';
import { DeveloperCharacter } from './DeveloperCharacter';
import { HologramForge } from './HologramForge';
import { LightingRig } from './LightingRig';
import { CameraRig } from './CameraRig';

interface PortfolioCanvasProps {
  activeSection: SectionId;
  activeProject: ProjectItem;
  activeStackLayer: StackLayerId | null;
  mood: MoodPreset;
  freeOrbit: boolean;
  panelCollapsed: boolean;
  coffeeBoostUntil: number;
  onHotspot: (id: string, title: string, detail: string) => void;
  onCoffeeBoost: () => void;
  onCycleProject: () => void;
  onSceneReady: () => void;
}

export const PortfolioCanvas: React.FC<PortfolioCanvasProps> = ({
  activeSection,
  activeProject,
  activeStackLayer,
  mood,
  freeOrbit,
  panelCollapsed,
  coffeeBoostUntil,
  onHotspot,
  onCoffeeBoost,
  onCycleProject,
  onSceneReady,
}) => {
  const [isCompact, setIsCompact] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );

  useEffect(() => {
    const syncCompact = () => setIsCompact(window.innerWidth < 768);
    window.addEventListener('resize', syncCompact);
    return () => window.removeEventListener('resize', syncCompact);
  }, []);

  return (
    <Canvas
      shadows
      dpr={isCompact ? [1, 1.5] : [1, 2]}
      camera={{ position: [1.32, 1.48, 2.25], fov: 38, near: 0.1, far: 100 }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      onCreated={() => {
        onSceneReady();
      }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <color attach="background" args={[mood.fogColor]} />
      <fog attach="fog" args={[mood.fogColor, 6.5, 28]} />

      <Suspense fallback={null}>
        {/* Procedural Studio Environment Map (Zero External HDR URLs) */}
        <Environment resolution={256} frames={1}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#9be8ff"
              scale={[8, 2, 1]}
              position={[0, 4, -2]}
            />
            <Lightformer
              form="rect"
              intensity={1.8}
              color="#ffc382"
              scale={[4, 3, 1]}
              position={[-4, 2, 2]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.5}
              color="#38e8ff"
              scale={[5, 4, 1]}
              position={[4, 1.5, -1]}
              rotation={[0, -Math.PI / 2, 0]}
            />
          </group>
        </Environment>

        <LightingRig mood={mood} projectAccent={activeProject.accentColor} />
        <CitySkyline mood={mood} />
        <FuturisticRoom mood={mood} />
        <Workstation
          activeProject={activeProject}
          mood={mood}
          onHotspot={onHotspot}
          onCoffeeBoost={onCoffeeBoost}
        />
        <DeveloperCharacter
          activeSection={activeSection}
          coffeeBoostUntil={coffeeBoostUntil}
          onHotspot={onHotspot}
        />
        <HologramForge
          activeSection={activeSection}
          activeProject={activeProject}
          activeStackLayer={activeStackLayer}
          onCycleProject={onCycleProject}
        />

        <CameraRig
          activeSection={activeSection}
          freeOrbit={freeOrbit}
          panelCollapsed={panelCollapsed}
        />

        {/* Selective HDR Bloom (luminanceThreshold > 1.0 so skin & clothing stay crisp) */}
        <EffectComposer multisampling={isCompact ? 0 : 4}>
          <Bloom
            mipmapBlur
            luminanceThreshold={1.05}
            luminanceSmoothing={0.25}
            intensity={0.52}
            radius={0.6}
          />
          <Vignette eskil={false} offset={0.22} darkness={0.48} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
};
