import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { CAMERA_PRESETS } from '../../data/portfolioData';
import { SectionId } from '../../types/portfolio';

interface CameraRigProps {
  activeSection: SectionId;
  freeOrbit: boolean;
  panelCollapsed?: boolean;
}

function getResponsiveFraming(
  preset: (typeof CAMERA_PRESETS)[SectionId],
  activeSection: SectionId,
  aspect: number,
  panelCollapsed: boolean
) {
  const narrowFactor =
    aspect < 1.15 ? THREE.MathUtils.clamp((1.15 - aspect) / 0.65, 0, 1) : 0;

  const subjectCenterX =
    activeSection === 'projects' || activeSection === 'stack' ? 0.56 : 0.04;
  const targetX = THREE.MathUtils.lerp(preset.target[0], subjectCenterX, narrowFactor);
  const targetY =
    preset.target[1] - (panelCollapsed ? 0 : narrowFactor * 0.24);
  const targetZ = preset.target[2];

  const pullBack = 1 + narrowFactor * 0.36;
  const posX = targetX + (preset.position[0] - preset.target[0]) * pullBack;
  const posY = targetY + (preset.position[1] - preset.target[1]) * pullBack;
  const posZ = targetZ + (preset.position[2] - preset.target[2]) * pullBack;
  const fov = Math.min(58, preset.fov + narrowFactor * 16);

  return {
    position: [posX, posY, posZ] as [number, number, number],
    target: [targetX, targetY, targetZ] as [number, number, number],
    fov,
  };
}

export const CameraRig: React.FC<CameraRigProps> = ({
  activeSection,
  freeOrbit,
  panelCollapsed = false,
}) => {
  const { camera, size } = useThree();
  const currentTarget = useRef(new THREE.Vector3(...CAMERA_PRESETS.hero.target));
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const isTouchRef = useRef(false);

  const aspect = size.width / Math.max(size.height, 1);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)');
    const syncTouch = () => {
      isTouchRef.current = mq.matches;
    };
    syncTouch();
    mq.addEventListener?.('change', syncTouch);
    return () => mq.removeEventListener?.('change', syncTouch);
  }, []);

  useEffect(() => {
    const framing = getResponsiveFraming(
      CAMERA_PRESETS[activeSection],
      activeSection,
      aspect,
      panelCollapsed
    );
    if (!freeOrbit && camera instanceof THREE.PerspectiveCamera) {
      camera.fov = framing.fov;
      camera.updateProjectionMatrix();
    }
  }, [activeSection, freeOrbit, camera, aspect, panelCollapsed]);

  useFrame((state, delta) => {
    if (freeOrbit) return;

    const framing = getResponsiveFraming(
      CAMERA_PRESETS[activeSection],
      activeSection,
      aspect,
      panelCollapsed
    );
    const damp = 1 - Math.exp(-4.2 * delta);

    // Subtle pointer parallax on non-touch devices so tapping UI never jerks the camera
    const px = isTouchRef.current ? 0 : THREE.MathUtils.clamp(state.pointer.x, -1, 1);
    const py = isTouchRef.current ? 0 : THREE.MathUtils.clamp(state.pointer.y, -1, 1);

    desiredPos.set(
      framing.position[0] + px * 0.09,
      framing.position[1] + py * 0.055,
      framing.position[2]
    );
    desiredTarget.set(
      framing.target[0] + px * 0.025,
      framing.target[1] + py * 0.015,
      framing.target[2]
    );

    camera.position.lerp(desiredPos, damp);
    currentTarget.current.lerp(desiredTarget, damp);
    camera.lookAt(currentTarget.current);

    if (camera instanceof THREE.PerspectiveCamera) {
      if (Math.abs(camera.fov - framing.fov) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, framing.fov, damp);
        camera.updateProjectionMatrix();
      }
    }
  });

  if (freeOrbit) {
    const framing = getResponsiveFraming(
      CAMERA_PRESETS[activeSection],
      activeSection,
      aspect,
      panelCollapsed
    );
    return (
      <OrbitControls
        makeDefault
        target={framing.target}
        enableDamping
        dampingFactor={0.07}
        minDistance={0.85}
        maxDistance={aspect < 1 ? 5.6 : 4.3}
        minPolarAngle={0.28}
        maxPolarAngle={Math.PI * 0.48}
        minAzimuthAngle={-Math.PI * 0.68}
        maxAzimuthAngle={Math.PI * 0.68}
      />
    );
  }

  return null;
};
