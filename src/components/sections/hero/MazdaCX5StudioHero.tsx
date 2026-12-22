"use client";

import { useRef, useState, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { motion, useScroll } from "motion/react";
import * as THREE from "three";
import TerminalNotch from "@/components/kit/TerminalNotch";
import { Zap, Gauge, Disc, ArrowDown, Activity } from "lucide-react";
import { canUseWebGL } from "@/components/kit/webgl";

// Vehicle Dimensions & Mesh Helper Shapes
const WIDTH = 1.9;
const WHEEL_R = 0.38;
const WHEEL_X = 1.35;
const ARCH = WHEEL_R + 0.12;
const TRACK = WIDTH - 0.22;

// Shape definition for Mazda CX-5 SUV Profile
function createCX5BodyShape() {
  const s = new THREE.Shape();
  // Start bottom rear bumper
  s.moveTo(-2.25, 0.36);
  // Rear wheel arch
  s.lineTo(-WHEEL_X - ARCH, 0.36);
  // Cut rear wheel arch
  const archSteps = 16;
  for (let i = 0; i <= archSteps; i++) {
    const angle = Math.PI - (i / archSteps) * Math.PI;
    const ax = -WHEEL_X + Math.cos(angle) * ARCH;
    const ay = WHEEL_R + Math.sin(angle) * ARCH;
    s.lineTo(ax, ay);
  }
  s.lineTo(-WHEEL_X + ARCH, 0.36);
  // Bottom sill to front wheel
  s.lineTo(WHEEL_X - ARCH, 0.34);
  // Cut front wheel arch
  for (let i = 0; i <= archSteps; i++) {
    const angle = Math.PI - (i / archSteps) * Math.PI;
    const ax = WHEEL_X + Math.cos(angle) * ARCH;
    const ay = WHEEL_R + Math.sin(angle) * ARCH;
    s.lineTo(ax, ay);
  }
  s.lineTo(WHEEL_X + ARCH, 0.36);
  // Front overhang to grille
  s.lineTo(2.18, 0.38);
  s.quadraticCurveTo(2.32, 0.42, 2.3, 0.58);
  // Mazda signature front nose grille angle
  s.lineTo(2.24, 0.82);
  s.lineTo(1.85, 0.98); // Front hood line
  s.lineTo(0.72, 1.05); // Windshield base
  s.lineTo(-0.15, 1.58); // Roof peak
  s.lineTo(-1.45, 1.54); // Rear roof line
  s.lineTo(-1.92, 1.32); // Rear tailgate hatch slope
  s.quadraticCurveTo(-2.28, 0.95, -2.25, 0.36);
  return s;
}

function createCX5CanopyShape() {
  const s = new THREE.Shape();
  s.moveTo(0.68, 1.02);
  s.lineTo(-0.1, 1.52);
  s.lineTo(-1.38, 1.48);
  s.lineTo(-1.85, 1.28);
  s.lineTo(0.68, 1.02);
  return s;
}

// Extrude profile helper
function extrudeShape(shape: THREE.Shape, depth: number, bevel = 0.06) {
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
    curveSegments: 24,
  });
  geom.center();
  return geom;
}

// 3D Mazda CX-5 Model Component
function MazdaCX5CarModel() {
  const materials = useMemo(() => {
    // Soul Red Crystal Metallic finish
    const soulRed = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#ba1320"),
      metalness: 0.55,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.9,
    });

    const darkGlass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0d111a"),
      metalness: 0.9,
      roughness: 0.05,
      transparent: true,
      opacity: 0.85,
      clearcoat: 1.0,
    });

    const chrome = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#e0e6ed"),
      metalness: 0.95,
      roughness: 0.1,
    });

    const trim = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#14171d"),
      metalness: 0.2,
      roughness: 0.6,
    });

    const alloy = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#c8d0db"),
      metalness: 0.85,
      roughness: 0.25,
    });

    const brakeBremboRed = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#e6222c"),
      metalness: 0.4,
      roughness: 0.3,
    });

    const brakeRotorMetal = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#b5bcce"),
      metalness: 0.9,
      roughness: 0.2,
    });

    const rubber = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1a1c20"),
      metalness: 0.05,
      roughness: 0.85,
    });

    const lightGlow = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#ffffff"),
    });

    const tailGlow = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#ff1824"),
    });

    const engineMetallic = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#333842"),
      metalness: 0.7,
      roughness: 0.4,
    });

    const engineAccentRed = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#a81720"),
      metalness: 0.3,
      roughness: 0.4,
    });

    return {
      soulRed,
      darkGlass,
      chrome,
      trim,
      alloy,
      brakeBremboRed,
      brakeRotorMetal,
      rubber,
      lightGlow,
      tailGlow,
      engineMetallic,
      engineAccentRed,
    };
  }, []);

  const geometries = useMemo(() => {
    const body = extrudeShape(createCX5BodyShape(), WIDTH - 0.08, 0.05);
    const canopy = extrudeShape(createCX5CanopyShape(), WIDTH - 0.45, 0.06);
    const box = new THREE.BoxGeometry(1, 1, 1);
    const cylinder = new THREE.CylinderGeometry(1, 1, 1, 24);

    return { body, canopy, box, cylinder };
  }, []);

  return (
    <group name="mazda-cx5-group" position={[0, -0.3, 0]}>
      {/* MAIN SUV BODY */}
      <mesh name="body-mesh" geometry={geometries.body} material={materials.soulRed} castShadow receiveShadow />

      {/* CANOPY / CABIN GLASS */}
      <mesh name="canopy-mesh" geometry={geometries.canopy} material={materials.darkGlass} position={[0, 0, 0]} />

      {/* FRONT MAZDA KODO GRILLE & CHROME WING */}
      <mesh name="grille-mesh" geometry={geometries.box} material={materials.trim} position={[2.24, 0.65, 0]} scale={[0.12, 0.32, WIDTH - 0.4]} />
      <mesh name="chrome-wing" geometry={geometries.box} material={materials.chrome} position={[2.26, 0.5, 0]} scale={[0.08, 0.06, WIDTH - 0.36]} />

      {/* LED HEADLIGHT STRIPS */}
      {[-1, 1].map((side) => (
        <mesh key={`hl-${side}`} geometry={geometries.box} material={materials.lightGlow} position={[2.18, 0.78, side * (WIDTH / 2 - 0.22)]} scale={[0.22, 0.08, 0.34]} rotation-y={side * -0.2} />
      ))}

      {/* TAILLIGHTS */}
      {[-1, 1].map((side) => (
        <mesh key={`tl-${side}`} geometry={geometries.box} material={materials.tailGlow} position={[-2.22, 0.92, side * (WIDTH / 2 - 0.25)]} scale={[0.12, 0.09, 0.38]} />
      ))}

      {/* ROOF RAILS */}
      {[-1, 1].map((side) => (
        <mesh key={`rr-${side}`} geometry={geometries.box} material={materials.chrome} position={[-0.7, 1.58, side * (WIDTH / 2 - 0.35)]} scale={[1.8, 0.04, 0.05]} />
      ))}

      {/* SIDE MIRRORS */}
      {[-1, 1].map((side) => (
        <mesh key={`sm-${side}`} geometry={geometries.box} material={materials.soulRed} position={[0.55, 1.05, side * (WIDTH / 2 + 0.12)]} scale={[0.18, 0.12, 0.22]} />
      ))}

      {/* WHEELS AND DETAILED BRAKES ASSEMBLY */}
      {[-WHEEL_X, WHEEL_X].map((wx, wIdx) =>
        [-1, 1].map((side, sIdx) => {
          const key = `wheel-${wIdx}-${sIdx}`;
          const wz = side * (TRACK / 2);
          return (
            <group key={key} position={[wx, WHEEL_R, wz]}>
              {/* Rubber Tire */}
              <mesh geometry={geometries.cylinder} material={materials.rubber} rotation-x={Math.PI / 2} scale={[WHEEL_R, 0.22, WHEEL_R]} />
              {/* Alloy Rim */}
              <mesh geometry={geometries.cylinder} material={materials.alloy} rotation-x={Math.PI / 2} scale={[WHEEL_R * 0.72, 0.23, WHEEL_R * 0.72]} />
              {/* Alloy Center Cap */}
              <mesh geometry={geometries.cylinder} material={materials.chrome} rotation-x={Math.PI / 2} scale={[0.08, 0.24, 0.08]} />
              {/* Rim Spokes */}
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <mesh key={deg} geometry={geometries.box} material={materials.alloy} rotation-z={(deg * Math.PI) / 180} scale={[WHEEL_R * 1.3, 0.04, 0.22]} />
              ))}

              {/* BRAKE DISCS & CALIPERS (Visible behind rim) */}
              <group name="part-brakes">
                {/* Vented Metallic Brake Rotor */}
                <mesh geometry={geometries.cylinder} material={materials.brakeRotorMetal} rotation-x={Math.PI / 2} position={[0, 0, -side * 0.04]} scale={[WHEEL_R * 0.58, 0.05, WHEEL_R * 0.58]} />
                {/* Red Performance Caliper */}
                <mesh geometry={geometries.box} material={materials.brakeBremboRed} position={[0.12, 0.12, -side * 0.04]} scale={[0.14, 0.16, 0.08]} />
              </group>
            </group>
          );
        })
      )}

      {/* UNDER-HOOD SKYACTIV ENGINE BAY */}
      <group name="part-engine" position={[1.2, 0.82, 0]}>
        {/* Engine Block Base */}
        <mesh geometry={geometries.box} material={materials.engineMetallic} scale={[0.85, 0.22, 0.8]} />
        {/* Skyactiv Valve Cover Top */}
        <mesh geometry={geometries.box} material={materials.engineAccentRed} position={[0, 0.12, 0]} scale={[0.65, 0.08, 0.6]} />
        {/* Intake Manifold Runners */}
        {[-0.2, -0.07, 0.07, 0.2].map((posZ, idx) => (
          <mesh key={idx} geometry={geometries.cylinder} material={materials.chrome} position={[0.15, 0.15, posZ]} rotation-z={Math.PI / 4} scale={[0.035, 0.25, 0.035]} />
        ))}
        {/* Air Filter Box & Battery */}
        <mesh geometry={geometries.box} material={materials.trim} position={[-0.25, 0.08, 0.3]} scale={[0.25, 0.2, 0.22]} />
        <mesh geometry={geometries.box} material={materials.trim} position={[-0.25, 0.08, -0.3]} scale={[0.22, 0.18, 0.22]} />
      </group>

      {/* REAR DUAL EXHAUST SYSTEM */}
      <group name="part-exhaust" position={[-2.1, 0.28, 0]}>
        {/* Exhaust Rear Silencer Box */}
        <mesh geometry={geometries.box} material={materials.chrome} scale={[0.35, 0.16, WIDTH - 0.7]} />
        {/* Dual Chrome Exhaust Tailpipes */}
        {[-1, 1].map((side) => (
          <mesh key={side} geometry={geometries.cylinder} material={materials.chrome} position={[-0.2, -0.02, side * (WIDTH / 2 - 0.38)]} rotation-z={Math.PI / 2} scale={[0.07, 0.25, 0.07]} />
        ))}
      </group>
    </group>
  );
}

// Focus Stage Definitions for Camera Swing Rig
type StageKey = "overview" | "brakes" | "engine" | "exhaust";

type FocusConfig = {
  camPos: [number, number, number];
  targetPos: [number, number, number];
  title: string;
  badge: string;
  description: string;
};

const FOCUS_STAGES: Record<StageKey, FocusConfig> = {
  overview: {
    camPos: [3.8, 1.8, 4.2],
    targetPos: [0, 0.35, 0],
    title: "Mazda CX-5 Specialist Care",
    badge: "Red 3D Studio Inspection",
    description: "Scroll down to swing camera to Brakes, Engine, and Exhaust telemetry.",
  },
  brakes: {
    camPos: [1.7, 0.55, 2.0],
    targetPos: [1.25, 0.38, 0.92],
    title: "High-Performance Brakes",
    badge: "Brake System Telemetry",
    description: "OEM ventilated disc replacement, low-dust pads, and Electronic Park Brake (EPB) service mode reset.",
  },
  engine: {
    camPos: [0.7, 2.35, 1.6],
    targetPos: [0.85, 0.75, 0.0],
    title: "Skyactiv Engine Diagnostics",
    badge: "Skyactiv Platform Specialist",
    description: "Dealer-level OBD-II fault code scanning, live sensor telemetry, and module calibration.",
  },
  exhaust: {
    camPos: [-2.2, 0.75, 1.8],
    targetPos: [-1.85, 0.38, 0.45],
    title: "Dual Exhaust & DPF System",
    badge: "Emission & Filter Care",
    description: "Skyactiv-D Diesel Particulate Filter chemical flush, pressure sensor checks, and forced static regeneration.",
  },
};

// Pulsing 3D HTML Markers on Car
function PulsingMarkers({ activeStage, onSelectStage }: { activeStage: StageKey; onSelectStage: (stage: StageKey) => void }) {
  return (
    <group>
      {/* 1. BRAKES MARKER */}
      <group position={[1.25, 0.38, 0.92]}>
        <Html center distanceFactor={8} position={[0, 0, 0]}>
          <button
            type="button"
            onClick={() => onSelectStage("brakes")}
            className={`group relative flex items-center gap-2 rounded-full p-1.5 transition-all duration-300 ${
              activeStage === "brakes" ? "scale-110 z-30" : "scale-95 opacity-80 hover:opacity-100 hover:scale-100"
            }`}
          >
            <span className="relative flex size-6 items-center justify-center">
              <span className={`absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75 ${activeStage === "brakes" ? "animate-ping" : ""}`} />
              <span className="relative inline-flex size-3.5 rounded-full bg-red-600 shadow-[0_0_12px_#ff0022]" />
            </span>
            <span
              className={`whitespace-nowrap rounded-lg border px-3 py-1 font-mono text-xs font-semibold shadow-xl backdrop-blur-md transition-all ${
                activeStage === "brakes"
                  ? "border-red-500/60 bg-red-950/80 text-white shadow-[0_0_20px_rgba(230,34,44,0.5)]"
                  : "border-white/20 bg-black/70 text-white/90 group-hover:border-red-400/50"
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Disc className="size-3.5 text-red-400" />
                <span>Brakes System</span>
              </span>
            </span>
          </button>
        </Html>
      </group>

      {/* 2. ENGINE MARKER */}
      <group position={[0.85, 0.75, 0]}>
        <Html center distanceFactor={8} position={[0, 0, 0]}>
          <button
            type="button"
            onClick={() => onSelectStage("engine")}
            className={`group relative flex items-center gap-2 rounded-full p-1.5 transition-all duration-300 ${
              activeStage === "engine" ? "scale-110 z-30" : "scale-95 opacity-80 hover:opacity-100 hover:scale-100"
            }`}
          >
            <span className="relative flex size-6 items-center justify-center">
              <span className={`absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75 ${activeStage === "engine" ? "animate-ping" : ""}`} />
              <span className="relative inline-flex size-3.5 rounded-full bg-amber-500 shadow-[0_0_12px_#ffaa00]" />
            </span>
            <span
              className={`whitespace-nowrap rounded-lg border px-3 py-1 font-mono text-xs font-semibold shadow-xl backdrop-blur-md transition-all ${
                activeStage === "engine"
                  ? "border-amber-400/60 bg-amber-950/80 text-white shadow-[0_0_20px_rgba(245,158,11,0.5)]"
                  : "border-white/20 bg-black/70 text-white/90 group-hover:border-amber-400/50"
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Zap className="size-3.5 text-amber-400" />
                <span>Skyactiv Engine</span>
              </span>
            </span>
          </button>
        </Html>
      </group>

      {/* 3. EXHAUST MARKER */}
      <group position={[-1.85, 0.38, 0.45]}>
        <Html center distanceFactor={8} position={[0, 0, 0]}>
          <button
            type="button"
            onClick={() => onSelectStage("exhaust")}
            className={`group relative flex items-center gap-2 rounded-full p-1.5 transition-all duration-300 ${
              activeStage === "exhaust" ? "scale-110 z-30" : "scale-95 opacity-80 hover:opacity-100 hover:scale-100"
            }`}
          >
            <span className="relative flex size-6 items-center justify-center">
              <span className={`absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75 ${activeStage === "exhaust" ? "animate-ping" : ""}`} />
              <span className="relative inline-flex size-3.5 rounded-full bg-cyan-500 shadow-[0_0_12px_#00ccff]" />
            </span>
            <span
              className={`whitespace-nowrap rounded-lg border px-3 py-1 font-mono text-xs font-semibold shadow-xl backdrop-blur-md transition-all ${
                activeStage === "exhaust"
                  ? "border-cyan-400/60 bg-cyan-950/80 text-white shadow-[0_0_20px_rgba(6,182,212,0.5)]"
                  : "border-white/20 bg-black/70 text-white/90 group-hover:border-cyan-400/50"
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Gauge className="size-3.5 text-cyan-400" />
                <span>Exhaust & DPF</span>
              </span>
            </span>
          </button>
        </Html>
      </group>
    </group>
  );
}

// Camera Swing Rig handling smooth scroll interpolation & stage switching
function CameraSwingRig({ scrollProgress, activeStage, manualStage }: { scrollProgress: number; activeStage: StageKey; manualStage: StageKey | null }) {
  const { camera } = useThree();
  const currentTarget = useRef(new THREE.Vector3(0, 0.35, 0));

  useFrame((_, delta) => {
    let targetStageKey: StageKey = manualStage || activeStage;

    if (!manualStage) {
      if (scrollProgress < 0.25) {
        targetStageKey = "overview";
      } else if (scrollProgress < 0.55) {
        targetStageKey = "brakes";
      } else if (scrollProgress < 0.8) {
        targetStageKey = "engine";
      } else {
        targetStageKey = "exhaust";
      }
    }

    const stageCfg = FOCUS_STAGES[targetStageKey];

    // Smooth Lerp Camera Position
    const desiredCamPos = new THREE.Vector3(...stageCfg.camPos);
    camera.position.lerp(desiredCamPos, delta * 3.5);

    // Smooth Lerp Camera Target
    const desiredTarget = new THREE.Vector3(...stageCfg.targetPos);
    currentTarget.current.lerp(desiredTarget, delta * 3.5);

    camera.lookAt(currentTarget.current);
  });

  return null;
}

// Dark Studio Lighting & Reflective Floor
function StudioEnvironment() {
  return (
    <>
      {/* Dark Ambient & Key Lights */}
      <ambientLight color="#1a1c26" intensity={0.9} />
      <directionalLight position={[5, 8, 5]} color="#ffffff" intensity={3.5} castShadow />
      <directionalLight position={[-4, 6, -4]} color="#aa2233" intensity={2.5} />
      <spotLight position={[0, 10, 0]} color="#ffffff" intensity={4.0} angle={0.6} penumbra={0.8} />

      {/* Dark Metallic Studio Floor Plane */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.7, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#08090e" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Subtle Studio Floor Grid Ring */}
      <gridHelper args={[24, 24, "#e6222c", "#1f2430"]} position={[0, -0.69, 0]} />
    </>
  );
}

export default function MazdaCX5StudioHero({
  label = "Expert Care",
  title = "Mazda Specialist, Delivered to Your Door",
  primaryButton = { text: "Book an Appointment", href: "#booking" },
  secondaryButton = { text: "Call Now", href: "tel:+447911123456" },
}: {
  label?: string;
  title?: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglOk = canUseWebGL();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [scrollVal, setScrollVal] = useState(0);
  const [activeStage, setActiveStage] = useState<StageKey>("overview");
  const [manualStage, setManualStage] = useState<StageKey | null>(null);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      setScrollVal(v);
      if (!manualStage) {
        if (v < 0.25) setActiveStage("overview");
        else if (v < 0.55) setActiveStage("brakes");
        else if (v < 0.8) setActiveStage("engine");
        else setActiveStage("exhaust");
      }
    });
  }, [scrollYProgress, manualStage]);

  const handleSelectStage = (stage: StageKey) => {
    setManualStage(stage);
    setActiveStage(stage);
    // Reset manual override after 4s
    setTimeout(() => setManualStage(null), 4000);
  };

  const currentStageInfo = FOCUS_STAGES[activeStage];

  return (
    <section ref={containerRef} data-scene className="relative bg-[#07080d] text-white">
      <TerminalNotch bottom={{}} className="-mb-[1.25rem] bg-[#07080d] lg:-mb-[2.5rem]">
        {/* Sticky 3D Dark Studio Container across 260vh scroll height */}
        <div className="relative h-[260svh]">
          <div className="sticky top-0 h-svh min-h-[36rem] overflow-hidden">
            {/* 3D R3F CANVAS OR FALLBACK */}
            {webglOk ? (
              <div className="absolute inset-0 z-0">
                <Canvas
                  shadows
                  camera={{ position: FOCUS_STAGES.overview.camPos, fov: 42 }}
                  className="h-full w-full"
                  gl={{ antialias: true, alpha: false }}
                >
                  <color attach="background" args={["#07080d"]} />
                  <StudioEnvironment />
                  <MazdaCX5CarModel />
                  <PulsingMarkers activeStage={activeStage} onSelectStage={handleSelectStage} />
                  <CameraSwingRig scrollProgress={scrollVal} activeStage={activeStage} manualStage={manualStage} />
                </Canvas>
              </div>
            ) : (
              <div className="absolute inset-0 z-0 flex items-center justify-center bg-[#07080d]">
                <img
                  src="https://img.b2bpic.net/free-photo/mechanic-working-shop-car_23-2150169958.jpg"
                  alt="Mazda CX-5 Red Studio"
                  className="h-full w-full object-cover opacity-40"
                />
              </div>
            )}

            {/* Dark Studio Gradient Overlays */}
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#07080d] via-transparent to-[#07080d]/80" />
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#07080d]/70 via-transparent to-[#07080d]/70" />

            {/* TOP HEADER BRANDING */}
            <div className="absolute top-8 left-0 right-0 z-20 mx-auto w-[var(--container)] flex flex-wrap items-center justify-between gap-4">
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex items-center gap-2.5 rounded-full border border-red-500/30 bg-black/60 px-4 py-1.5 backdrop-blur-md"
              >
                <span className="size-2 rounded-full bg-red-500 animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-widest text-red-400 font-semibold">{label}</span>
              </motion.div>

              {/* Stage Quick Switch Buttons */}
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/60 p-1 backdrop-blur-md"
              >
                {(["overview", "brakes", "engine", "exhaust"] as StageKey[]).map((stg) => (
                  <button
                    key={stg}
                    type="button"
                    onClick={() => handleSelectStage(stg)}
                    className={`rounded-lg px-3 py-1 font-mono text-[11px] uppercase tracking-wider font-semibold transition-all ${
                      activeStage === stg
                        ? "bg-red-600 text-white shadow-[0_0_12px_rgba(230,34,44,0.6)]"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {stg}
                  </button>
                ))}
              </motion.div>
            </div>

            {/* MAIN CONTENT TITLE & BUTTONS OVERLAY */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-between px-[var(--gutter)] pt-24 pb-12 text-center pointer-events-none">
              {/* Title Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
                className="max-w-4xl pointer-events-auto"
              >
                <h1 className="text-[length:min(var(--text-display),10.5vw)] font-[family-name:var(--font-heading)] font-normal leading-[0.98] tracking-[-0.035em] text-white text-balance drop-shadow-lg">
                  {title}
                </h1>
              </motion.div>

              {/* Dynamic Telemetry Focus HUD Box (Changes as camera swings) */}
              <motion.div
                key={activeStage}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-xl rounded-2xl border border-white/15 bg-black/80 p-5 shadow-2xl backdrop-blur-md pointer-events-auto text-left"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
                  <div className="flex items-center gap-2">
                    <Activity className="size-4 text-red-400 animate-pulse" />
                    <span className="font-mono text-xs uppercase tracking-wider text-red-400 font-bold">{currentStageInfo.badge}</span>
                  </div>
                  <span className="rounded bg-red-500/20 px-2 py-0.5 font-mono text-[10px] text-red-300 border border-red-500/40">
                    LIVE CAMERA SWING
                  </span>
                </div>
                <h3 className="text-lg font-semibold font-[family-name:var(--font-heading)] text-white">{currentStageInfo.title}</h3>
                <p className="mt-1 text-xs text-white/80 leading-relaxed font-sans">{currentStageInfo.description}</p>
              </motion.div>

              {/* Bottom CTA Buttons & Scroll Indicator */}
              <div className="w-full max-w-md pointer-events-auto flex flex-col items-center gap-4">
                <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:flex-row">
                  {primaryButton && (
                    <a
                      href={primaryButton.href}
                      className="btn-primary min-h-[3.25rem] px-6 tracking-[0.12375rem] shadow-[0_0_25px_rgba(230,34,44,0.5)] hover:scale-105 transition-transform"
                    >
                      <p className="btn-label">{primaryButton.text}</p>
                    </a>
                  )}
                  {secondaryButton && (
                    <a
                      href={secondaryButton.href}
                      className="btn-secondary min-h-[3.25rem] bg-black/60 border border-white/20 px-6 tracking-[0.12375rem] text-white hover:bg-white/10 transition-colors"
                    >
                      <p className="btn-label">{secondaryButton.text}</p>
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-2 font-mono text-xs text-white/70">
                  <span>Scroll to swing camera to Brakes, Engine & Exhaust</span>
                  <ArrowDown className="size-3.5 animate-bounce text-red-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </TerminalNotch>
    </section>
  );
}
