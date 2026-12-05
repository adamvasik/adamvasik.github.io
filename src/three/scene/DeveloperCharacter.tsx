import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { SkeletonUtils } from "three-stdlib";
import { SectionId } from "../../types/portfolio";

const AVATAR_MODEL_URL = `${import.meta.env.BASE_URL}Avatar.glb`;

interface DeveloperCharacterProps {
  activeSection: SectionId;
  coffeeBoostUntil: number;
  onHotspot: (id: string, title: string, detail: string) => void;
}

const EXCLUDED_TYPING_BONES = new Set([
  "Hips",
  "LeftUpLeg",
  "RightUpLeg",
  "LeftLeg",
  "RightLeg",
  "LeftFoot",
  "RightFoot",
  "LeftToeBase",
  "RightToeBase",
  "Spine",
  "Spine1",
  "Spine2",
  "Neck",
  "Head",
]);

interface RigRefs {
  spine1?: THREE.Object3D;
  spine2?: THREE.Object3D;
  neck?: THREE.Object3D;
  head?: THREE.Object3D;
  leftUpLeg?: THREE.Object3D;
  rightUpLeg?: THREE.Object3D;
  leftLeg?: THREE.Object3D;
  rightLeg?: THREE.Object3D;
  leftFoot?: THREE.Object3D;
  rightFoot?: THREE.Object3D;
  morphMeshes: THREE.Mesh[];
  baseQuats: Record<string, THREE.Quaternion>;
}

export const DeveloperCharacter: React.FC<DeveloperCharacterProps> = ({
  activeSection,
  coffeeBoostUntil,
  onHotspot,
}) => {
  const { scene, animations } = useGLTF(AVATAR_MODEL_URL);

  // Clone skeleton cleanly so React StrictMode double-mounts never corrupt bones
  const clonedScene = useMemo(() => {
    const clone = SkeletonUtils.clone(scene);

    // Clear baked root X offset (-0.03) so avatar centers squarely in the chair
    const rootNode = clone.children[0];
    if (rootNode) {
      rootNode.position.set(0, 0, 0);
    }

    clone.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.frustumCulled = false;

        const mat = mesh.material as
          | THREE.MeshStandardMaterial
          | THREE.MeshStandardMaterial[];
        const mats = Array.isArray(mat) ? mat : [mat];
        mats.forEach((m) => {
          if (!m) return;
          m.envMapIntensity = 0.78;
          if (m.name.includes("Skin") || m.name.includes("Head")) {
            m.roughness = Math.max(m.roughness ?? 0.7, 0.72);
          }
        });
      }
    });

    return clone;
  }, [scene]);

  // Capture bone references, morph targets, and apply seated leg pose
  const rig = useMemo<RigRefs>(() => {
    const getBone = (name: string) => clonedScene.getObjectByName(name);
    const morphMeshes: THREE.Mesh[] = [];
    clonedScene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        if (mesh.morphTargetDictionary && mesh.morphTargetInfluences) {
          morphMeshes.push(mesh);
        }
      }
    });

    const bones = {
      spine1: getBone("Spine1"),
      spine2: getBone("Spine2"),
      neck: getBone("Neck"),
      head: getBone("Head"),
      leftUpLeg: getBone("LeftUpLeg"),
      rightUpLeg: getBone("RightUpLeg"),
      leftLeg: getBone("LeftLeg"),
      rightLeg: getBone("RightLeg"),
      leftFoot: getBone("LeftFoot"),
      rightFoot: getBone("RightFoot"),
    };

    // Save initial bind quaternions before modifying
    const baseQuats: Record<string, THREE.Quaternion> = {};
    Object.entries(bones).forEach(([k, b]) => {
      if (b) baseQuats[k] = b.quaternion.clone();
    });

    // Apply natural seated leg pose relative to bind quaternions
    const qDelta = new THREE.Quaternion();
    const euler = new THREE.Euler();

    if (bones.leftUpLeg && baseQuats.leftUpLeg) {
      euler.set(1.66, 0, -0.05, "XYZ");
      qDelta.setFromEuler(euler);
      bones.leftUpLeg.quaternion.copy(baseQuats.leftUpLeg).multiply(qDelta);
    }
    if (bones.rightUpLeg && baseQuats.rightUpLeg) {
      euler.set(1.66, 0, 0.05, "XYZ");
      qDelta.setFromEuler(euler);
      bones.rightUpLeg.quaternion.copy(baseQuats.rightUpLeg).multiply(qDelta);
    }
    if (bones.leftLeg && baseQuats.leftLeg) {
      euler.set(-1.6, 0, 0, "XYZ");
      qDelta.setFromEuler(euler);
      bones.leftLeg.quaternion.copy(baseQuats.leftLeg).multiply(qDelta);
    }
    if (bones.rightLeg && baseQuats.rightLeg) {
      euler.set(-1.6, 0, 0, "XYZ");
      qDelta.setFromEuler(euler);
      bones.rightLeg.quaternion.copy(baseQuats.rightLeg).multiply(qDelta);
    }
    if (bones.leftFoot && baseQuats.leftFoot) {
      euler.set(-0.05, 0, 0, "XYZ");
      qDelta.setFromEuler(euler);
      bones.leftFoot.quaternion.copy(baseQuats.leftFoot).multiply(qDelta);
    }
    if (bones.rightFoot && baseQuats.rightFoot) {
      euler.set(-0.05, 0, 0, "XYZ");
      qDelta.setFromEuler(euler);
      bones.rightFoot.quaternion.copy(baseQuats.rightFoot).multiply(qDelta);
    }

    return { ...bones, morphMeshes, baseQuats };
  }, [clonedScene]);

  // Filter Typing clip so arm/hand/finger channels play while spine/head/legs stay under our control
  const { mixer, typingAction } = useMemo(() => {
    const mx = new THREE.AnimationMixer(clonedScene);
    const rawClip = animations[0];
    if (!rawClip) return { mixer: mx, typingAction: null };

    const filteredTracks = rawClip.tracks.filter((track) => {
      const nodeName = track.name.split(".")[0];
      return !EXCLUDED_TYPING_BONES.has(nodeName);
    });

    const clip = new THREE.AnimationClip(
      `${rawClip.name}_UpperBody`,
      rawClip.duration,
      filteredTracks,
    );
    const action = mx.clipAction(clip);
    action.setLoop(THREE.LoopRepeat, Infinity);
    return { mixer: mx, typingAction: action };
  }, [clonedScene, animations]);

  useEffect(() => {
    if (typingAction) {
      typingAction.reset().play();
    }
    return () => {
      mixer.stopAllAction();
    };
  }, [mixer, typingAction]);

  // Reusable scratch objects for zero-GC useFrame
  const tmpEuler = useMemo(() => new THREE.Euler(), []);
  const tmpQuat = useMemo(() => new THREE.Quaternion(), []);
  const targetQuat = useMemo(() => new THREE.Quaternion(), []);
  const smileRef = useRef(0.06);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const damp = 1 - Math.exp(-6.0 * delta);
    const px = THREE.MathUtils.clamp(state.pointer.x, -1, 1);
    const py = THREE.MathUtils.clamp(state.pointer.y, -1, 1);
    const boosted = Date.now() < coffeeBoostUntil;

    // 1. Advance embedded Typing arm/hand/finger animation
    if (typingAction) {
      const desiredSpeed = boosted
        ? 1.75
        : activeSection === "about" || activeSection === "contact"
          ? 0.32
          : activeSection === "projects"
            ? 0.55
            : 1.0;
      typingAction.timeScale = THREE.MathUtils.lerp(
        typingAction.timeScale,
        desiredSpeed,
        damp,
      );
    }
    mixer.update(delta);

    // 2. Subtle Breathing & Posture on Spine1 / Spine2
    const breath = Math.sin(t * 1.7) * 0.014;
    if (rig.spine1 && rig.baseQuats.spine1) {
      const leanPitch = activeSection === "hero" ? 0.05 : 0.015;
      const leanYaw =
        activeSection === "projects"
          ? -0.14
          : activeSection === "stack"
            ? -0.09
            : activeSection === "contact"
              ? 0.1
              : 0;
      tmpEuler.set(leanPitch + breath, leanYaw, 0, "XYZ");
      tmpQuat.setFromEuler(tmpEuler);
      targetQuat.copy(rig.baseQuats.spine1).multiply(tmpQuat);
      rig.spine1.quaternion.slerp(targetQuat, damp);
    }

    if (rig.spine2 && rig.baseQuats.spine2) {
      tmpEuler.set(breath * 0.8, 0, 0, "XYZ");
      tmpQuat.setFromEuler(tmpEuler);
      targetQuat.copy(rig.baseQuats.spine2).multiply(tmpQuat);
      rig.spine2.quaternion.slerp(targetQuat, damp);
    }

    // 3. Responsive Neck & Head Gaze per Active Section + Pointer Parallax
    let headPitch = 0.04;
    let headYaw = 0;
    let headRoll = 0;

    if (activeSection === "hero") {
      headYaw = Math.sin(t * 0.45) * 0.09 + px * 0.12;
      headPitch = 0.05 + Math.sin(t * 0.9) * 0.025 - py * 0.08;
    } else if (activeSection === "about" || activeSection === "contact") {
      headYaw = px * 0.2 + (activeSection === "contact" ? 0.12 : 0.04);
      headPitch = -0.04 - py * 0.12 + Math.sin(t * 1.1) * 0.015;
      headRoll = Math.sin(t * 0.7) * 0.02;
    } else if (activeSection === "projects") {
      headYaw = -0.32 + px * 0.09;
      headPitch = -0.04 - py * 0.07;
    } else if (activeSection === "stack") {
      headYaw = -0.22 + Math.sin(t * 0.6) * 0.07;
      headPitch = -0.03;
    }

    if (rig.neck && rig.baseQuats.neck) {
      tmpEuler.set(headPitch * 0.35, headYaw * 0.35, headRoll * 0.4, "XYZ");
      tmpQuat.setFromEuler(tmpEuler);
      targetQuat.copy(rig.baseQuats.neck).multiply(tmpQuat);
      rig.neck.quaternion.slerp(targetQuat, damp);
    }

    if (rig.head && rig.baseQuats.head) {
      tmpEuler.set(headPitch * 0.65, headYaw * 0.65, headRoll * 0.6, "XYZ");
      tmpQuat.setFromEuler(tmpEuler);
      targetQuat.copy(rig.baseQuats.head).multiply(tmpQuat);
      rig.head.quaternion.slerp(targetQuat, damp);
    }

    // 4. Subtle Facial Morph Expression (mouthSmile)
    const targetSmile =
      activeSection === "about" || activeSection === "contact" ? 0.28 : 0.06;
    smileRef.current = THREE.MathUtils.lerp(
      smileRef.current,
      targetSmile,
      damp,
    );
    rig.morphMeshes.forEach((mesh) => {
      const idx = mesh.morphTargetDictionary?.mouthSmile;
      if (idx !== undefined && mesh.morphTargetInfluences) {
        mesh.morphTargetInfluences[idx] = smileRef.current;
      }
    });
  });

  return (
    <group
      position={[0, -0.47, -0.61]}
      rotation={[0, -Math.PI / 2, 0]}
      scale={[9.4, 9.4, 9.4]}
      onClick={(e) => {
        if (e.delta > 4) return;
        e.stopPropagation();
        onHotspot(
          "adam",
          "Adam Vasik — Fullstack Architect",
          "Building end-to-end systems from fluid React + WebGL interfaces down to edge-distributed backends.",
        );
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <primitive object={clonedScene} />
    </group>
  );
};

useGLTF.preload(AVATAR_MODEL_URL);
