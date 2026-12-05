import React, { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MoodPreset, ProjectItem } from "../../types/portfolio";
import { LiveScreenCanvas } from "../textures/screenTextures";

interface WorkstationProps {
  activeProject: ProjectItem;
  mood: MoodPreset;
  onHotspot: (id: string, title: string, detail: string) => void;
  onCoffeeBoost: () => void;
}

/**
 * Generates a smooth parabolically curved PlaneGeometry whose front (+Z) normal
 * retains standard non-mirrored left-to-right UVs.
 */
function createCurvedDisplayGeometry(
  width: number,
  height: number,
  curveDepth: number,
): THREE.PlaneGeometry {
  const geo = new THREE.PlaneGeometry(width, height, 36, 8);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const nx = x / (width * 0.5);
    // Curves gently back toward Adam (-Z) at the outer edges
    pos.setZ(i, -curveDepth * nx * nx);
  }
  geo.computeVertexNormals();
  return geo;
}

export const Workstation: React.FC<WorkstationProps> = ({
  activeProject,
  mood,
  onHotspot,
  onCoffeeBoost,
}) => {
  const mainScreen = useMemo(() => new LiveScreenCanvas("main"), []);
  const verticalScreen = useMemo(() => new LiveScreenCanvas("vertical"), []);

  // Curved OLED display geometry (front +Z for camera, back -Z rotated PI for Adam)
  const oledGeoFront = useMemo(
    () => createCurvedDisplayGeometry(0.86, 0.34, 0.055),
    [],
  );
  const oledGeoBack = useMemo(() => {
    const geo = createCurvedDisplayGeometry(0.86, 0.34, 0.055);
    // Flip winding and UVs so the -Z side facing Adam is also non-mirrored
    geo.rotateY(Math.PI);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      // Invert Z curve back so it nests seamlessly inside the front curve
      pos.setZ(i, -pos.getZ(i));
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Curved bottom emitter bar matching the OLED parabolic curve
  const oledEmitterGeo = useMemo(() => {
    const geo = new THREE.BoxGeometry(0.84, 0.012, 0.016, 36, 1, 1);
    const pos = geo.attributes.position;
    const halfDisplayWidth = 0.86 * 0.5;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const nx = x / halfDisplayWidth;
      pos.setZ(i, pos.getZ(i) - 0.055 * nx * nx);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Sculpted ergonomic low-profile wireless mouse shell & flush base skirt
  const { mouseBodyGeo, mouseBaseGeo } = useMemo(() => {
    const halfW = 0.031;
    const halfL = 0.056;
    const maxH = 0.023;

    const body = new THREE.SphereGeometry(
      1,
      28,
      16,
      0,
      Math.PI * 2,
      0,
      Math.PI / 2,
    );
    const bPos = body.attributes.position;
    for (let i = 0; i < bPos.count; i++) {
      const ux = bPos.getX(i);
      const uy = bPos.getY(i);
      const uz = bPos.getZ(i);
      const widthScale = 1 - 0.06 * uz - 0.04 * Math.sin(uz * Math.PI);
      const arch = 1 - 0.3 * uz - 0.14 * uz * uz;
      const x = ux * halfW * widthScale;
      const y = 0.0035 + uy * maxH * Math.max(0.35, arch);
      const z = uz * halfL;
      bPos.setXYZ(i, x, y, z);
    }
    body.computeVertexNormals();

    const base = new THREE.CylinderGeometry(1, 0.94, 0.004, 28, 1);
    const sPos = base.attributes.position;
    for (let i = 0; i < sPos.count; i++) {
      const ux = sPos.getX(i);
      const uy = sPos.getY(i);
      const uz = sPos.getZ(i);
      const widthScale = 1 - 0.06 * uz - 0.04 * Math.sin(uz * Math.PI);
      sPos.setXYZ(i, ux * halfW * widthScale, uy + 0.002, uz * halfL);
    }
    base.computeVertexNormals();

    return { mouseBodyGeo: body, mouseBaseGeo: base };
  }, []);

  const steamGroupRef = useRef<THREE.Group>(null);
  const towerLedRef = useRef<THREE.MeshStandardMaterial>(null);
  const lastDrawRef = useRef(0);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // Update live procedural CanvasTextures at ~14 fps for crisp animation & minimal CPU load
    if (t - lastDrawRef.current > 0.07) {
      lastDrawRef.current = t;
      mainScreen.draw(t, activeProject, mood.accentColor);
      verticalScreen.draw(t, activeProject, mood.accentColor);
    }

    // Coffee steam wisps
    if (steamGroupRef.current) {
      steamGroupRef.current.children.forEach((child, idx) => {
        const phase = (t * 0.45 + idx * 0.33) % 1;
        child.position.y = 0.08 + phase * 0.14;
        child.position.x = Math.sin(t * 2.2 + idx * 2.1) * 0.012;
        child.scale.setScalar(0.55 + phase * 0.85);
        const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
        mat.opacity = Math.sin(phase * Math.PI) * 0.24;
      });
    }

    if (towerLedRef.current) {
      towerLedRef.current.emissiveIntensity = 1.45 + Math.sin(t * 2.8) * 0.45;
    }
  });

  // Procedural desk shape: sleek curved wraparound cantilever
  const deskGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-1.42, -0.58);
    shape.quadraticCurveTo(-1.46, 0.16, -0.95, 0.38);
    shape.quadraticCurveTo(0.0, 0.5, 0.95, 0.34);
    shape.quadraticCurveTo(1.38, 0.24, 1.32, -0.36);
    shape.quadraticCurveTo(0.85, -0.22, 0.45, -0.18);
    shape.quadraticCurveTo(0.0, -0.18, -0.58, -0.26);
    shape.quadraticCurveTo(-1.12, -0.38, -1.42, -0.58);

    const extrude = new THREE.ExtrudeGeometry(shape, {
      depth: 0.042,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.012,
      bevelSegments: 3,
      curveSegments: 32,
    });
    extrude.rotateX(-Math.PI / 2);
    return extrude;
  }, []);

  return (
    <group>
      {/* ===================== CURVED FUTURISTIC DESK ===================== */}
      <group position={[0, 0.715, 0]}>
        <mesh geometry={deskGeometry} castShadow receiveShadow>
          <meshStandardMaterial
            color="#121824"
            roughness={0.32}
            metalness={0.55}
          />
        </mesh>

        {/* Desk Recessed Edge Underglow Strip */}
        <mesh position={[0, -0.008, 0.295]} rotation={[0, 0.052, 0]}>
          <boxGeometry args={[2.02, 0.012, 0.018]} />
          <meshStandardMaterial
            color={mood.accentColor}
            emissive={mood.accentColor}
            emissiveIntensity={1.45}
            toneMapped={false}
          />
        </mesh>

        {/* Sculpted Cantilevered Aluminum Legs */}
        {[
          [-1.18, -0.36, 0.14, 0.14],
          [1.08, -0.36, 0.02, -0.14],
        ].map(([lx, ly, lz, rotZ], i) => (
          <group key={i} position={[lx, ly, lz]} rotation={[0, 0, rotZ]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.07, 0.71, 0.34]} />
              <meshStandardMaterial
                color="#1b2230"
                roughness={0.38}
                metalness={0.82}
              />
            </mesh>
            {/* Base foot blade */}
            <mesh position={[0, -0.34, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.1, 0.025, 0.56]} />
              <meshStandardMaterial
                color="#151b26"
                roughness={0.35}
                metalness={0.85}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* ===================== DESK MAT, KEYBOARD & MOUSE ===================== */}
      <mesh position={[-0.06, 0.766, -0.16]} receiveShadow>
        <boxGeometry args={[0.82, 0.004, 0.32]} />
        <meshStandardMaterial
          color="#0b0f17"
          roughness={0.88}
          metalness={0.08}
        />
      </mesh>

      {/* Custom Low-Profile Mechanical Keyboard */}
      <group
        position={[0.045, 0.774, -0.15]}
        onClick={(e) => {
          e.stopPropagation();
          onHotspot(
            "keyboard",
            "Custom Split-Row Mechanical Deck",
            "TypeScript AST & hot-reloading shader pipelines compiled directly to the Holographic Forge.",
          );
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.35, 0.015, 0.13]} />
          <meshStandardMaterial
            color="#1e2736"
            roughness={0.38}
            metalness={0.72}
          />
        </mesh>
        {/* Keycaps block + subtle underglow */}
        <mesh position={[0, 0.01, 0]} castShadow>
          <boxGeometry args={[0.32, 0.009, 0.105]} />
          <meshStandardMaterial color="#2a3446" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.005, 0]}>
          <boxGeometry args={[0.33, 0.004, 0.112]} />
          <meshStandardMaterial
            color={activeProject.accentColor}
            emissive={activeProject.accentColor}
            emissiveIntensity={1.35}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Ergonomic Wireless Mouse (placed under Adam's animated right hand) */}
      <group position={[-0.315, 0.768, -0.11]}>
        {/* Lower matte chassis skirt */}
        <mesh geometry={mouseBaseGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color="#111622"
            roughness={0.55}
            metalness={0.4}
          />
        </mesh>
        {/* Sculpted anodized upper shell */}
        <mesh geometry={mouseBodyGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color="#232c3d"
            roughness={0.34}
            metalness={0.58}
          />
        </mesh>
        {/* Left/Right click button split seam */}
        <mesh position={[0, 0.0178, 0.034]} rotation={[0.35, 0, 0]}>
          <boxGeometry args={[0.0016, 0.0018, 0.036]} />
          <meshStandardMaterial
            color="#0b0f17"
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>
        {/* Scroll wheel well */}
        <mesh position={[0, 0.0195, 0.027]} rotation={[0.32, 0, 0]}>
          <boxGeometry args={[0.0072, 0.005, 0.018]} />
          <meshStandardMaterial
            color="#0b0f17"
            roughness={0.85}
            metalness={0.1}
          />
        </mesh>
        {/* Machined titanium scroll wheel */}
        <mesh
          position={[0, 0.0198, 0.027]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow
        >
          <cylinderGeometry args={[0.0052, 0.0052, 0.0048, 16]} />
          <meshStandardMaterial
            color="#4b5563"
            roughness={0.32}
            metalness={0.85}
          />
        </mesh>
        {/* Subtle DPI / wireless accent LED */}
        <mesh position={[0, 0.0248, 0.011]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[0.0024, 0.0014, 0.009]} />
          <meshStandardMaterial
            color={activeProject.accentColor}
            emissive={activeProject.accentColor}
            emissiveIntensity={1.35}
            toneMapped={false}
          />
        </mesh>
        {/* Side thumb buttons (+X is thumb side for right hand facing +Z) */}
        <mesh position={[0.0285, 0.011, 0.009]} castShadow>
          <boxGeometry args={[0.003, 0.0042, 0.012]} />
          <meshStandardMaterial
            color="#161d29"
            roughness={0.42}
            metalness={0.65}
          />
        </mesh>
        <mesh position={[0.03, 0.011, -0.007]} castShadow>
          <boxGeometry args={[0.003, 0.0042, 0.012]} />
          <meshStandardMaterial
            color="#161d29"
            roughness={0.42}
            metalness={0.65}
          />
        </mesh>
      </group>

      {/* ===================== LOW-SLUNG CURVED TRANSPARENT OLED DISPLAY ===================== */}
      {/* Positioned low (y = 0.94, top ≈ 1.11) so Adam's head/face (y = 1.24..1.48) is 100% unobstructed */}
      <group
        position={[-0.2, 0.945, 0.165]}
        rotation={[0, 0.095, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onHotspot(
            "oled",
            `Translucent OLED · ${activeProject.title}`,
            "Live fullstack code editor & architectural telemetry synced directly with the 3D Holographic Forge.",
          );
        }}
        onPointerOver={() => {
          setHoveredItem("oled");
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHoveredItem(null);
          document.body.style.cursor = "auto";
        }}
      >
        {/* Subtle Brushed Titanium Center Stand Pedestal */}
        <mesh position={[0, -0.15, -0.032]} castShadow>
          <boxGeometry args={[0.16, 0.07, 0.05]} />
          <meshStandardMaterial
            color="#1f2837"
            roughness={0.32}
            metalness={0.85}
          />
        </mesh>
        <mesh position={[0, -0.18, -0.025]} castShadow>
          <boxGeometry args={[0.3, 0.012, 0.1]} />
          <meshStandardMaterial
            color="#1a2230"
            roughness={0.3}
            metalness={0.85}
          />
        </mesh>

        {/* Bottom Glass Emitter Bar */}
        <mesh geometry={oledEmitterGeo} position={[0, -0.17, 0]}>
          <meshStandardMaterial
            color={
              hoveredItem === "oled" ? "#ffffff" : activeProject.accentColor
            }
            emissive={activeProject.accentColor}
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>

        {/* Front (+Z) OLED Layer — non-mirrored for camera viewer */}
        <mesh geometry={oledGeoFront} position={[0, 0, 0.0025]}>
          <meshBasicMaterial
            map={mainScreen.texture}
            transparent
            opacity={0.92}
            toneMapped={false}
          />
        </mesh>

        {/* Back (-Z) OLED Layer — non-mirrored for Adam */}
        <mesh geometry={oledGeoBack} position={[0, 0, -0.0025]}>
          <meshBasicMaterial
            map={mainScreen.texture}
            transparent
            opacity={0.86}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* ===================== TALL VERTICAL REFERENCE MONITOR ===================== */}
      <group
        position={[-1.0, 1.15, -0.15]}
        rotation={[0, 0.8, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onHotspot(
            "telemetry",
            `System Telemetry · ${activeProject.title}`,
            "Live Rust consensus checks, Triad 3D/Docker pipelines, and FlowTimer monotonic routine logs.",
          );
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        {/* Weighted Brushed-Titanium Desk Stand Base (flush on desk y = -0.385) */}
        <mesh position={[0, -0.379, -0.03]} castShadow receiveShadow>
          <boxGeometry args={[0.21, 0.012, 0.16]} />
          <meshStandardMaterial
            color="#151b26"
            roughness={0.34}
            metalness={0.85}
          />
        </mesh>
        {/* Base Column Collar */}
        <mesh position={[0, -0.367, -0.075]} castShadow>
          <cylinderGeometry args={[0.026, 0.032, 0.014, 20]} />
          <meshStandardMaterial
            color="#1f2837"
            roughness={0.32}
            metalness={0.85}
          />
        </mesh>
        {/* Vertical Riser Column */}
        <mesh position={[0, -0.17, -0.075]} castShadow>
          <cylinderGeometry args={[0.016, 0.02, 0.4, 16]} />
          <meshStandardMaterial
            color="#1b2331"
            roughness={0.35}
            metalness={0.85}
          />
        </mesh>
        {/* Column Top Cap */}
        <mesh position={[0, 0.032, -0.075]} castShadow>
          <cylinderGeometry args={[0.017, 0.017, 0.006, 16]} />
          <meshStandardMaterial
            color="#263143"
            roughness={0.3}
            metalness={0.88}
          />
        </mesh>
        {/* VESA Clamp Sleeve on Column */}
        <mesh position={[0, 0, -0.075]} castShadow>
          <cylinderGeometry args={[0.024, 0.024, 0.055, 16]} />
          <meshStandardMaterial
            color="#1f2837"
            roughness={0.32}
            metalness={0.85}
          />
        </mesh>
        {/* Horizontal VESA Mounting Neck (connects column to VESA plate) */}
        <mesh position={[0, 0, -0.044]} castShadow>
          <boxGeometry args={[0.032, 0.034, 0.064]} />
          <meshStandardMaterial
            color="#1b2331"
            roughness={0.34}
            metalness={0.85}
          />
        </mesh>
        {/* Rear VESA Mounting Plate (flush against back of monitor chassis) */}
        <mesh position={[0, 0, -0.016]} castShadow>
          <boxGeometry args={[0.11, 0.11, 0.012]} />
          <meshStandardMaterial
            color="#18202d"
            roughness={0.36}
            metalness={0.82}
          />
        </mesh>
        {/* Slim Chassis */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.42, 0.64, 0.022]} />
          <meshStandardMaterial
            color="#141a25"
            roughness={0.36}
            metalness={0.78}
          />
        </mesh>
        {/* Animated Screen */}
        <mesh position={[0, 0, 0.013]}>
          <planeGeometry args={[0.39, 0.61]} />
          <meshBasicMaterial map={verticalScreen.texture} toneMapped={false} />
        </mesh>
      </group>

      {/* ===================== ARCHITECTURAL TASK LAMP ===================== */}
      <group position={[-1.12, 0.765, 0.25]} rotation={[0, 0.52, 0]}>
        {/* Weighted Stepped Titanium Base */}
        <mesh position={[0, 0.009, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.072, 0.078, 0.018, 28]} />
          <meshStandardMaterial
            color="#171d28"
            roughness={0.32}
            metalness={0.85}
          />
        </mesh>
        <mesh position={[0, 0.025, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.042, 0.056, 0.014, 24]} />
          <meshStandardMaterial
            color="#1e2636"
            roughness={0.3}
            metalness={0.85}
          />
        </mesh>
        {/* Base Touch-Dimmer Accent Ring */}
        <mesh position={[0, 0.019, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.058, 0.063, 32]} />
          <meshStandardMaterial
            color="#ffd2a0"
            emissive="#ffb267"
            emissiveIntensity={1.25}
            toneMapped={false}
          />
        </mesh>
        {/* Base Swivel Collar */}
        <mesh position={[0, 0.04, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.022, 0.022, 16]} />
          <meshStandardMaterial
            color="#252f42"
            roughness={0.32}
            metalness={0.85}
          />
        </mesh>

        {/* Lower Articulated Stem (anchored inside swivel collar) */}
        <group position={[0, 0.045, 0]} rotation={[0, 0, 0.16]}>
          <mesh position={[0, 0.19, 0]} castShadow>
            <cylinderGeometry args={[0.011, 0.013, 0.38, 14]} />
            <meshStandardMaterial
              color="#232c3b"
              roughness={0.34}
              metalness={0.86}
            />
          </mesh>

          {/* Mid Elbow Pivot Joint (exact top of lower stem) */}
          <group position={[0, 0.38, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.017, 0.017, 0.026, 18]} />
              <meshStandardMaterial
                color="#1a212d"
                roughness={0.3}
                metalness={0.88}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.009, 0.009, 0.029, 16]} />
              <meshStandardMaterial
                color="#c89c6c"
                roughness={0.28}
                metalness={0.85}
              />
            </mesh>

            {/* Upper Boom Arm */}
            <group rotation={[0, 0, -1.08]}>
              <mesh position={[0, 0.18, 0]} castShadow>
                <cylinderGeometry args={[0.009, 0.011, 0.36, 14]} />
                <meshStandardMaterial
                  color="#232c3b"
                  roughness={0.34}
                  metalness={0.86}
                />
              </mesh>

              {/* Wrist Swivel Joint (exact tip of upper boom) */}
              <group position={[0, 0.36, 0]}>
                <mesh castShadow>
                  <sphereGeometry args={[0.014, 14, 14]} />
                  <meshStandardMaterial
                    color="#1a212d"
                    roughness={0.3}
                    metalness={0.88}
                  />
                </mesh>

                {/* Warm LED Light Bar Head */}
                <group rotation={[0, 0, 0.8]}>
                  <mesh position={[0.095, -0.012, 0]} castShadow>
                    <boxGeometry args={[0.24, 0.018, 0.042]} />
                    <meshStandardMaterial
                      color="#1a212d"
                      roughness={0.32}
                      metalness={0.85}
                    />
                  </mesh>
                  <mesh position={[0.095, -0.022, 0]}>
                    <boxGeometry args={[0.21, 0.005, 0.028]} />
                    <meshStandardMaterial
                      color="#ffd2a0"
                      emissive="#ffb267"
                      emissiveIntensity={2.1}
                      toneMapped={false}
                    />
                  </mesh>
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>

      {/* ===================== CERAMIC COFFEE MUG + STEAM ===================== */}
      <group
        position={[-0.5, 0.768, 0.08]}
        onClick={(e) => {
          e.stopPropagation();
          onCoffeeBoost();
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <mesh position={[0, 0.042, 0]} castShadow>
          <cylinderGeometry args={[0.036, 0.032, 0.084, 20]} />
          <meshStandardMaterial
            color="#e7e5e4"
            roughness={0.42}
            metalness={0.05}
          />
        </mesh>
        {/* Coffee Surface */}
        <mesh position={[0, 0.078, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.031, 16]} />
          <meshStandardMaterial
            color="#2b170e"
            roughness={0.18}
            metalness={0.05}
          />
        </mesh>
        {/* Handle */}
        <mesh position={[-0.04, 0.044, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.02, 0.005, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#e7e5e4" roughness={0.42} />
        </mesh>
        {/* Animated Steam Wisps */}
        <group ref={steamGroupRef}>
          {[0, 1, 2].map((idx) => (
            <mesh key={idx} position={[0, 0.1 + idx * 0.04, 0]}>
              <sphereGeometry args={[0.018, 8, 8]} />
              <meshBasicMaterial
                color="#ffffff"
                transparent
                opacity={0.18}
                depthWrite={false}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* ===================== ERGONOMIC DEVELOPER CHAIR ===================== */}
      <group position={[0, 0, -0.58]}>
        {/* 5-Star Brushed Titanium Base */}
        {[0, 1, 2, 3, 4].map((i) => {
          const ang = (i / 5) * Math.PI * 2;
          return (
            <group key={i} rotation={[0, ang, 0]}>
              <mesh
                position={[0, 0.055, 0.15]}
                rotation={[0.14, 0, 0]}
                castShadow
              >
                <boxGeometry args={[0.036, 0.022, 0.3]} />
                <meshStandardMaterial
                  color="#1e2634"
                  roughness={0.3}
                  metalness={0.85}
                />
              </mesh>
              <mesh
                position={[0, 0.022, 0.28]}
                rotation={[0, 0, Math.PI / 2]}
                castShadow
              >
                <cylinderGeometry args={[0.022, 0.022, 0.02, 12]} />
                <meshStandardMaterial color="#0f131b" roughness={0.6} />
              </mesh>
            </group>
          );
        })}
        {/* Pneumatic Cylinder */}
        <mesh position={[0, 0.26, 0]} castShadow>
          <cylinderGeometry args={[0.028, 0.032, 0.4, 16]} />
          <meshStandardMaterial
            color="#171d28"
            roughness={0.3}
            metalness={0.85}
          />
        </mesh>
        {/* Sculpted Seat Cushion (top at y = 0.48) */}
        <mesh position={[0, 0.455, 0.02]} castShadow receiveShadow>
          <boxGeometry args={[0.48, 0.05, 0.46]} />
          <meshStandardMaterial
            color="#1a212d"
            roughness={0.82}
            metalness={0.1}
          />
        </mesh>
        {/* Sleek Ergonomic Spine & Backrest (behind Adam's back at z = -0.22) */}
        <mesh position={[0, 0.72, -0.22]} rotation={[-0.12, 0, 0]} castShadow>
          <boxGeometry args={[0.06, 0.52, 0.035]} />
          <meshStandardMaterial
            color="#202938"
            roughness={0.35}
            metalness={0.82}
          />
        </mesh>
        <mesh position={[0, 0.82, -0.2]} rotation={[-0.12, 0, 0]} castShadow>
          <boxGeometry args={[0.42, 0.46, 0.04]} />
          <meshStandardMaterial
            color="#1a212e"
            roughness={0.78}
            metalness={0.18}
          />
        </mesh>
        {/* Armrests */}
        {[-0.27, 0.27].map((ax, i) => (
          <group key={i} position={[ax, 0.58, 0]}>
            <mesh position={[0, -0.07, 0]} castShadow>
              <boxGeometry args={[0.025, 0.16, 0.03]} />
              <meshStandardMaterial
                color="#1c2432"
                metalness={0.8}
                roughness={0.35}
              />
            </mesh>
            <mesh position={[0, 0.015, 0.03]} castShadow>
              <boxGeometry args={[0.055, 0.024, 0.22]} />
              <meshStandardMaterial color="#161c26" roughness={0.68} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ===================== NEURAL COMPUTE TOWER (FLOOR LEFT) ===================== */}
      <group
        position={[-1.85, 0, -1.35]}
        rotation={[0, 0.42, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onHotspot(
            "compute",
            "Local Build & Test Rig",
            "Compiling Nexari pure-safe Rust crates, Triad Docker/Helm stacks, and Tauri desktop builds.",
          );
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.26, 0.64, 0.54]} />
          <meshStandardMaterial
            color="#111621"
            roughness={0.36}
            metalness={0.78}
          />
        </mesh>
        {/* Tinted Tempered Glass Side Panel */}
        <mesh position={[0.132, 0.32, 0]}>
          <planeGeometry args={[0.46, 0.54]} />
          <meshPhysicalMaterial
            color="#0d1726"
            transparent
            opacity={0.45}
            roughness={0.12}
            metalness={0.2}
          />
        </mesh>
        {/* Glowing Internal Vertical Core Strip */}
        <mesh position={[0.06, 0.32, 0.272]}>
          <boxGeometry args={[0.016, 0.54, 0.008]} />
          <meshStandardMaterial
            ref={towerLedRef}
            color={mood.accentColor}
            emissive={mood.accentColor}
            emissiveIntensity={1.7}
            toneMapped={false}
          />
        </mesh>
        {/* Internal Cooling Rings */}
        {[0.18, 0.34, 0.5].map((fy, i) => (
          <mesh
            key={i}
            position={[0.11, fy, 0.14]}
            rotation={[0, Math.PI / 2, 0]}
          >
            <torusGeometry args={[0.052, 0.005, 8, 24]} />
            <meshStandardMaterial
              color={mood.accentColor}
              emissive={mood.accentColor}
              emissiveIntensity={1.35}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};
