"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
} from "@react-three/drei";
import { Rotate3D, Sparkles } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";

const ORANGE = "#ef4f25";
const DARK = "#101112";
const GRAPHITE = "#242628";

/* -------------------- MATERIALS -------------------- */

function Block({
  position,
  size,
  color = DARK,
  metalness = 0.55,
  roughness = 0.34,
  rotation = [0, 0, 0],
}) {
  return (
    <mesh
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
      />
    </mesh>
  );
}

function LightStrip({ position, size, color = ORANGE }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshBasicMaterial
        color={color}
        toneMapped={false}
      />
    </mesh>
  );
}

/* -------------------- PLATFORM -------------------- */

function Platform() {
  return (
    <group>
      <Block
        position={[0, 0.12, -0.15]}
        size={[11.5, 0.3, 8.2]}
        color="#18191a"
        metalness={0.35}
      />

      <Block
        position={[0, 0.035, -0.15]}
        size={[11.7, 0.08, 8.35]}
        color="#303234"
      />

      <Block
        position={[0, 0.21, -0.15]}
        size={[10.95, 0.045, 7.7]}
        color="#090a0b"
      />

      {/* Perimeter illumination */}
      <LightStrip
        position={[0, 0.18, 3.99]}
        size={[11.1, 0.035, 0.035]}
      />
      <LightStrip
        position={[-5.7, 0.18, -0.15]}
        size={[0.035, 0.035, 8]}
      />
      <LightStrip
        position={[5.7, 0.18, -0.15]}
        size={[0.035, 0.035, 8]}
      />

      {/* Wide entrance steps */}
      <Block
        position={[0, 0.07, 4.32]}
        size={[4.8, 0.14, 0.58]}
        color="#282a2c"
      />
      <Block
        position={[0, 0.035, 4.68]}
        size={[5.3, 0.07, 0.36]}
        color="#383a3c"
      />
      <LightStrip
        position={[0, 0.145, 4.6]}
        size={[4.6, 0.025, 0.025]}
      />
    </group>
  );
}

/* -------------------- BACK WALL -------------------- */

function BackWall() {
  return (
    <group>
      {/* Main architectural backdrop */}
      <Block
        position={[0, 3.38, -3.55]}
        size={[10.55, 6.25, 0.38]}
        color="#111213"
        metalness={0.65}
        roughness={0.38}
      />

      {/* Large plain inset panel */}
      <Block
        position={[0, 3.72, -3.335]}
        size={[7.9, 4.95, 0.055]}
        color="#17191b"
        metalness={0.35}
        roughness={0.42}
      />

      {/* Recessed-looking vertical divisions */}
      {[-4.5, -3.65, 3.65, 4.5].map((x) => (
        <Block
          key={x}
          position={[x, 3.45, -3.29]}
          size={[0.055, 5.65, 0.045]}
          color="#3a3c3e"
          metalness={0.8}
        />
      ))}

      {/* Architectural outer frame */}
      <Block
        position={[-5.22, 3.38, -3.2]}
        size={[0.14, 6.3, 0.34]}
        color="#393b3d"
      />
      <Block
        position={[5.22, 3.38, -3.2]}
        size={[0.14, 6.3, 0.34]}
        color="#393b3d"
      />
      <Block
        position={[0, 6.53, -3.2]}
        size={[10.55, 0.16, 0.34]}
        color="#393b3d"
      />

      <LightStrip
        position={[-5.3, 3.4, -2.98]}
        size={[0.035, 5.9, 0.035]}
      />
      <LightStrip
        position={[5.3, 3.4, -2.98]}
        size={[0.035, 5.9, 0.035]}
      />

      {/* Slim orange accent across the wall */}
      <LightStrip
        position={[0, 0.58, -3.27]}
        size={[7.8, 0.035, 0.035]}
        color="#b83b1d"
      />

      {/* Solid lower wall plinth */}
      <Block
        position={[0, 0.52, -3.28]}
        size={[10.45, 0.58, 0.24]}
        color="#222426"
      />
    </group>
  );
}

/* -------------------- FEATURE CANOPY -------------------- */

function Canopy() {
  return (
    <group>
      {/* Main floating roof */}
      <Block
        position={[0, 6.18, -0.8]}
        size={[11.75, 0.48, 4.75]}
        color="#151617"
        metalness={0.72}
        roughness={0.25}
      />

      {/* Raised roof layer */}
      <Block
        position={[-0.15, 6.49, -1.15]}
        size={[10.9, 0.18, 3.65]}
        color="#303234"
        metalness={0.72}
        roughness={0.25}
      />

      {/* Offset top slab adds architectural depth */}
      <Block
        position={[0.28, 6.62, -1.35]}
        size={[9.8, 0.12, 3.05]}
        color="#1c1e20"
        metalness={0.7}
      />

      {/* Thick front fascia */}
      <Block
        position={[0, 5.91, 1.58]}
        size={[11.1, 0.3, 0.18]}
        color="#343638"
        metalness={0.7}
      />

      <Block
        position={[0, 5.73, 1.61]}
        size={[10.85, 0.08, 0.12]}
        color="#0b0c0d"
      />

      {/* Continuous front light */}
      <LightStrip
        position={[0, 5.68, 1.72]}
        size={[10.5, 0.045, 0.045]}
      />

      {/* Underside light band */}
      <LightStrip
        position={[0, 5.92, 1.28]}
        size={[9.7, 0.025, 0.025]}
        color="#ff7954"
      />

      {/* Roof side edges */}
      <LightStrip
        position={[-5.76, 6.14, -0.8]}
        size={[0.035, 0.035, 4.3]}
      />
      <LightStrip
        position={[5.76, 6.14, -0.8]}
        size={[0.035, 0.035, 4.3]}
      />

      {/* Heavy canopy end caps */}
      <Block
        position={[-5.45, 5.97, 0.25]}
        size={[0.5, 0.52, 2.7]}
        color="#202224"
      />
      <Block
        position={[5.45, 5.97, 0.25]}
        size={[0.5, 0.52, 2.7]}
        color="#202224"
      />

      {/* Dark suspended underside */}
      <Block
        position={[0, 5.91, -0.7]}
        size={[9.7, 0.08, 3.9]}
        color="#080909"
        metalness={0.2}
      />
    </group>
  );
}

/* -------------------- SCULPTED SIDE FRAMES -------------------- */

function SideArchitecture({ side }) {
  return (
    <group position={[side * 4.8, 0, 0]}>
      {/* Main structural leg */}
      <Block
        position={[0, 2.94, 1.0]}
        size={[0.78, 5.55, 0.9]}
        color="#17191a"
        metalness={0.75}
      />

      {/* Front-facing metal fin */}
      <Block
        position={[0, 3.0, 1.49]}
        size={[0.65, 5.25, 0.12]}
        color="#35383a"
        metalness={0.8}
      />

      <LightStrip
        position={[0, 3.0, 1.56]}
        size={[0.045, 4.9, 0.025]}
      />

      {/* Broad foot */}
      <Block
        position={[0, 0.49, 1.0]}
        size={[1.12, 0.32, 1.22]}
        color="#333537"
      />

      {/* Upper structural connector */}
      <Block
        position={[0, 5.53, 1.0]}
        size={[1.0, 0.28, 1.15]}
        color="#353739"
      />

      {/* Layered side fins */}
      {Array.from({ length: 4 }).map((_, i) => (
        <group
          key={i}
          position={[
            side * (0.18 + i * 0.14),
            0,
            -2.05 + i * 0.82,
          ]}
        >
          <Block
            position={[0, 2.83, 0]}
            size={[0.13, 4.95 - i * 0.13, 0.24]}
            color={i % 2 === 0 ? "#343638" : "#17191a"}
            rotation={[0, 0, side * -0.035]}
          />

          <LightStrip
            position={[side * 0.075, 2.83, 0.13]}
            size={[0.02, 4.4, 0.025]}
          />
        </group>
      ))}
    </group>
  );
}

/* -------------------- BLANK DISPLAY PANELS -------------------- */

function DisplayPanel({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Thick metal housing */}
      <Block
        position={[0, 0, 0]}
        size={[2.75, 2.25, 0.2]}
        color="#424547"
        metalness={0.72}
        roughness={0.28}
      />

      {/* Completely blank dark display */}
      <Block
        position={[0, 0, 0.115]}
        size={[2.54, 2.04, 0.035]}
        color="#070a0c"
        metalness={0.45}
        roughness={0.17}
      />

      {/* Slim illuminated side edges */}
      <LightStrip
        position={[-1.32, 0, 0.14]}
        size={[0.025, 1.9, 0.025]}
      />
      <LightStrip
        position={[1.32, 0, 0.14]}
        size={[0.025, 1.9, 0.025]}
      />

      {/* Display support */}
      <Block
        position={[0, -1.23, -0.02]}
        size={[0.12, 0.24, 0.18]}
        color="#414345"
      />
    </group>
  );
}

/* -------------------- RECEPTION DESK -------------------- */

function ReceptionDesk() {
  return (
    <group position={[0, 0, 1.48]}>
      {/* Wide countertop */}
      <Block
        position={[0, 1.23, 0]}
        size={[3.65, 0.18, 1.16]}
        color="#424446"
        metalness={0.78}
        roughness={0.22}
      />

      {/* Main body */}
      <Block
        position={[0, 0.68, 0]}
        size={[3.34, 0.94, 0.93]}
        color="#141617"
        metalness={0.55}
        roughness={0.27}
      />

      {/* Layered front face */}
      <Block
        position={[0, 0.69, 0.48]}
        size={[2.98, 0.79, 0.055]}
        color="#232628"
        metalness={0.5}
      />

      {/* Floating lower base */}
      <Block
        position={[0, 0.17, 0]}
        size={[2.9, 0.12, 0.78]}
        color="#383a3c"
      />

      {/* Architectural front light */}
      <LightStrip
        position={[0, 0.3, 0.515]}
        size={[2.8, 0.035, 0.025]}
      />
      <LightStrip
        position={[-1.42, 0.69, 0.515]}
        size={[0.025, 0.7, 0.025]}
      />
      <LightStrip
        position={[1.42, 0.69, 0.515]}
        size={[0.025, 0.7, 0.025]}
      />

      {/* Angled side cheeks */}
      <Block
        position={[-1.58, 0.69, 0]}
        size={[0.22, 0.92, 0.98]}
        color="#35383a"
        rotation={[0, 0, 0.08]}
      />
      <Block
        position={[1.58, 0.69, 0]}
        size={[0.22, 0.92, 0.98]}
        color="#35383a"
        rotation={[0, 0, -0.08]}
      />
    </group>
  );
}

/* -------------------- DECORATIVE PLANTERS -------------------- */

function Planter({ position }) {
  return (
    <group position={position}>
      <Block
        position={[0, 0.34, 0]}
        size={[0.64, 0.68, 0.64]}
        color="#242628"
        metalness={0.45}
      />

      <Block
        position={[0, 0.7, 0]}
        size={[0.7, 0.09, 0.7]}
        color="#414345"
      />

      {Array.from({ length: 9 }).map((_, i) => {
        const angle = (i / 9) * Math.PI * 2;
        const radius = 0.22 + (i % 3) * 0.035;

        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * radius,
              1.04 + (i % 3) * 0.17,
              Math.sin(angle) * radius,
            ]}
            rotation={[
              Math.sin(angle) * 0.35,
              angle,
              Math.cos(angle) * 0.3,
            ]}
            castShadow
          >
            <sphereGeometry args={[0.19, 12, 10]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#315a3d" : "#23442f"}
              roughness={0.85}
            />
          </mesh>
        );
      })}
    </group>
  );
}

/* -------------------- COMPLETE BOOTH -------------------- */

function ExhibitionStand() {
  return (
    <group>
      <Platform />
      <BackWall />
      <Canopy />

      <SideArchitecture side={-1} />
      <SideArchitecture side={1} />

      {/* Two large, blank digital screens */}
      <DisplayPanel position={[-2.25, 3.25, -3.245]} />
      <DisplayPanel position={[2.25, 3.25, -3.245]} />

      {/* Central blank architectural feature panel */}
      <Block
        position={[0, 3.45, -3.2]}
        size={[1.55, 3.5, 0.1]}
        color="#0b0c0d"
        metalness={0.5}
      />

      <LightStrip
        position={[0, 1.7, -3.13]}
        size={[1.25, 0.035, 0.025]}
      />

      <ReceptionDesk />

      <Planter position={[-3.75, 0.25, 1.75]} />
      <Planter position={[3.75, 0.25, 1.75]} />

      {/* Side display plinths */}
      <Block
        position={[-3.6, 0.65, -0.3]}
        size={[0.95, 0.8, 0.95]}
        color="#202224"
      />
      <Block
        position={[3.6, 0.65, -0.3]}
        size={[0.95, 0.8, 0.95]}
        color="#202224"
      />

      <LightStrip
        position={[-3.6, 1.07, 0.19]}
        size={[0.78, 0.025, 0.025]}
      />
      <LightStrip
        position={[3.6, 1.07, 0.19]}
        size={[0.78, 0.025, 0.025]}
      />
    </group>
  );
}

/* -------------------- STUDIO ENVIRONMENT -------------------- */

function StudioFloor() {
  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.025, 0]}
        receiveShadow
      >
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial
          color="#090a0b"
          roughness={0.82}
          metalness={0.15}
        />
      </mesh>

      {/* Subtle studio floor markings */}
      {[-8, -4, 0, 4, 8].map((x) => (
        <mesh
          key={x}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[x, -0.018, 0]}
        >
          <planeGeometry args={[0.012, 24]} />
          <meshBasicMaterial
            color="#242628"
            transparent
            opacity={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.65} />

      <hemisphereLight
        skyColor="#e8e8e8"
        groundColor="#101010"
        intensity={1}
      />

      <directionalLight
        position={[7, 12, 9]}
        intensity={2.6}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0002}
      />

      <spotLight
        position={[-7, 10, 5]}
        angle={0.55}
        penumbra={0.7}
        intensity={65}
        distance={30}
        color="#ffffff"
        castShadow
      />

      <pointLight
        position={[-4, 4, 2]}
        color={ORANGE}
        intensity={22}
        distance={15}
      />

      <pointLight
        position={[4, 5, -1]}
        color="#ff7954"
        intensity={12}
        distance={13}
      />

      <pointLight
        position={[0, 6, -3]}
        color="#d5d9df"
        intensity={8}
        distance={10}
      />

      <Suspense fallback={null}>
        <StudioFloor />
        <ExhibitionStand />

        <ContactShadows
          position={[0, 0.015, 0]}
          opacity={0.65}
          scale={20}
          blur={2.5}
          far={12}
        />

        <Environment preset="city" />
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableDamping
        dampingFactor={0.075}
        minDistance={10}
        maxDistance={19}
        minPolarAngle={Math.PI / 4.8}
        maxPolarAngle={Math.PI / 2.05}
        target={[0, 3.1, -0.55]}
      />
    </>
  );
}

/* -------------------- WEBSITE SECTION -------------------- */

export default function Interactive3DStand() {
  const { t } = useLanguage();
  const features = [
    // {
    //   number: "01",
    //   title: "Bold Architecture",
    //   description:
    //     "Layered structures and sculpted forms with a commanding presence.",
    // },
    // {
    //   number: "02",
    //   title: "Signature Lighting",
    //   description:
    //     "Controlled orange illumination with premium dark finishes.",
    // },
    // {
    //   number: "03",
    //   title: "Immersive Spaces",
    //   description:
    //     "A thoughtfully arranged booth with open access and clear sightlines.",
    // },
  ];

  return (
    <section
      id="interactive-3d"
      className="relative isolate overflow-hidden bg-[#050505] py-16 sm:py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-[38%] -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#ef4f25]/[0.12] blur-[130px] sm:h-[650px] sm:w-[650px]" />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="mx-auto mb-10 max-w-4xl text-center sm:mb-12 lg:mb-14">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-[#ef4f25]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#ef4f25] sm:text-xs">
              {t("Beyond Ordinary Exhibitions")}
            </span>

            <span className="h-px w-9 bg-[#ef4f25]" />
          </div>

          <h2 className="text-balance text-[clamp(2.3rem,5vw,5rem)] font-semibold leading-[1.03] tracking-[-0.055em] text-white">
            {t("Make Your Brand")}
            <span className="mt-2 block bg-gradient-to-r from-[#ef4f25] via-[#ff805c] to-[#ef4f25] bg-clip-text text-transparent">
              {t("Impossible to Ignore.")}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
            {t("Explore an architectural exhibition concept with layered structures, premium finishes and distinctive lighting. Drag to rotate the model and inspect it from different angles.")}
          </p>
        </div>

        <div className="group relative">
          <div className="pointer-events-none absolute -inset-px rounded-[25px] bg-gradient-to-br from-white/20 via-white/[0.03] to-[#ef4f25]/35 blur-[1px] sm:rounded-[32px]" />

          <div className="relative overflow-hidden rounded-[24px] border border-white/[0.12] bg-[#080808] shadow-[0_35px_110px_rgba(0,0,0,0.75)] sm:rounded-[31px]">
            <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-white/10 bg-black/55 px-4 py-3 backdrop-blur-xl sm:px-7 sm:py-4">
              <div className="flex items-center gap-3">
                {/* <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#ef4f25]/35 bg-[#ef4f25]/10 sm:h-10 sm:w-10">
                  <Sparkles size={17} className="text-[#ef4f25]" />
                </div> */}

                {/* <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white sm:text-xs">
                    Expo Brand Wakers
                  </p>
                  <p className="mt-1 text-[9px] text-white/45 sm:text-[10px]">
                    Architectural concept · 3D preview
                  </p>
                </div> */}
              </div>

              {/* <div className="flex items-center gap-2 rounded-full border border-[#ef4f25]/25 bg-[#ef4f25]/[0.08] px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ef4f25] shadow-[0_0_10px_#ef4f25]" />
                <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-white/75 sm:text-[10px]">
                  Interactive
                </span>
              </div> */}
            </div>

            <div className="h-[440px] w-full sm:h-[570px] lg:h-[670px] xl:h-[740px]">
              <Canvas
                shadows
                dpr={[1, 1.5]}
                camera={{
                  position: [13, 9, 15],
                  fov: 38,
                  near: 0.1,
                  far: 150,
                }}
                gl={{
                  antialias: true,
                  alpha: false,
                  powerPreference: "high-performance",
                }}
              >
                <color attach="background" args={["#080808"]} />
                <Scene />
              </Canvas>
            </div>

            <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center bg-gradient-to-t from-black/90 via-black/45 to-transparent px-3 pb-5 pt-12 sm:pb-7">
              <div className="flex items-center gap-2.5 rounded-full border border-white/[0.13] bg-[#111111]/90 px-4 py-2.5 text-[10px] font-medium text-white/75 shadow-xl backdrop-blur-xl sm:gap-3 sm:px-5 sm:text-xs">
                <Rotate3D size={15} className="shrink-0 text-[#ef4f25]" />
                <span>{t("Drag to rotate")}</span>
                <span className="h-3 w-px bg-white/20" />
                <span>{t("Scroll to zoom")}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-3 sm:gap-4">
          {features.map((item) => (
            <div
              key={item.number}
              className="group/card rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#ef4f25]/35 hover:bg-white/[0.045] sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#ef4f25]">
                  {item.number}
                </span>
                <span className="h-px w-10 bg-gradient-to-r from-[#ef4f25]/70 to-transparent transition-all duration-300 group-hover/card:w-16" />
              </div>

              <h3 className="text-sm font-semibold tracking-wide text-white sm:text-base">
                {item.title}
              </h3>

              <p className="mt-2 text-xs leading-6 text-white/45 sm:text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
