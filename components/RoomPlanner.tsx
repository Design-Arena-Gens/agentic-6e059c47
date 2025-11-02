"use client";

import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Html,
  OrbitControls,
  PerspectiveCamera
} from "@react-three/drei";
import { Suspense, useMemo } from "react";
import * as THREE from "three";

export type FloorMaterial = "eiche" | "beton" | "marmor";
export type LightingPreset = "morgen" | "abend" | "nacht";

export type PlannerConfig = {
  floorMaterial: FloorMaterial;
  accentColor: string;
  lightingPreset: LightingPreset;
  showZones: boolean;
};

const FLOOR_MATERIALS: Record<FloorMaterial, { color: string; roughness: number }> =
  {
    eiche: { color: "#c9a47a", roughness: 0.52 },
    beton: { color: "#9ca3af", roughness: 0.8 },
    marmor: { color: "#ece7e1", roughness: 0.2 }
  };

const LIGHTING_PRESETS: Record<
  LightingPreset,
  { intensity: number; color: string; ambient: number }
> = {
  morgen: { intensity: 1.2, color: "#ffd6aa", ambient: 0.35 },
  abend: { intensity: 1.35, color: "#ffb48a", ambient: 0.32 },
  nacht: { intensity: 0.65, color: "#7cb2ff", ambient: 0.22 }
};

function Floor({ material }: { material: FloorMaterial }) {
  const props = FLOOR_MATERIALS[material];
  const color = useMemo(() => new THREE.Color(props.color), [props.color]);

  return (
    <mesh receiveShadow rotation-x={-Math.PI / 2} position={[0, 0, 0]}>
      <planeGeometry args={[12, 9]} />
      <meshStandardMaterial color={color} roughness={props.roughness} />
    </mesh>
  );
}

function Wall({
  width,
  height,
  depth,
  position,
  rotation = [0, 0, 0]
}: {
  width: number;
  height: number;
  depth: number;
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <mesh
      castShadow
      receiveShadow
      position={position}
      rotation={rotation}
      material-color="#ffffff"
    >
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial color="#f5f8ff" roughness={0.85} />
    </mesh>
  );
}

function Zones({ accentColor }: { accentColor: string }) {
  const color = useMemo(() => new THREE.Color(accentColor), [accentColor]);

  return (
    <group position={[0, 0.01, 0]}>
      <mesh rotation-x={-Math.PI / 2} position={[-2.2, 0.001, 0]}>
        <planeGeometry args={[3.4, 5.2]} />
        <meshStandardMaterial
          color={color.clone().multiplyScalar(0.6)}
          transparent
          opacity={0.22}
        />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[2.3, 0.001, -0.6]}>
        <planeGeometry args={[4.2, 3.2]} />
        <meshStandardMaterial
          color={color.clone().multiplyScalar(0.8)}
          transparent
          opacity={0.18}
        />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[2.5, 0.001, 2.7]}>
        <planeGeometry args={[4.2, 2.2]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.14}
        />
      </mesh>
    </group>
  );
}

function Sofa({ accentColor }: { accentColor: string }) {
  const coverColor = useMemo(
    () => new THREE.Color(accentColor).lerp(new THREE.Color("#3b4252"), 0.4),
    [accentColor]
  );

  return (
    <group position={[-2.3, 0.45, 0]}>
      <mesh castShadow position={[0, 0.45, 0]}>
        <boxGeometry args={[2.8, 0.9, 1.1]} />
        <meshStandardMaterial color={coverColor} roughness={0.5} metalness={0.1} />
      </mesh>
      <mesh castShadow position={[0, 0.9, -0.35]}>
        <boxGeometry args={[2.8, 0.8, 0.4]} />
        <meshStandardMaterial color={coverColor.clone().offsetHSL(0, -0.08, 0.08)} />
      </mesh>
      <mesh castShadow position={[0, 0.9, 0.35]}>
        <boxGeometry args={[2.8, 0.8, 0.4]} />
        <meshStandardMaterial color={coverColor.clone().offsetHSL(-0.05, -0.05, 0.05)} />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[2.9, 0.2, 1.2]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
    </group>
  );
}

function CoffeeTable() {
  return (
    <group position={[-1.9, 0.25, -0.1]}>
      <mesh castShadow position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 0.12, 36]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.2} metalness={0.4} />
      </mesh>
      <mesh castShadow position={[0.45, 0.22, 0.35]}>
        <boxGeometry args={[0.7, 0.1, 0.4]} />
        <meshStandardMaterial color="#475569" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.3, 12]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
    </group>
  );
}

function DiningArea({ accentColor }: { accentColor: string }) {
  const chairColor = useMemo(
    () => new THREE.Color(accentColor).lerp(new THREE.Color("#0f172a"), 0.6),
    [accentColor]
  );
  return (
    <group position={[2.2, 0.45, -0.6]}>
      <mesh castShadow position={[0, 0.45, 0]}>
        <boxGeometry args={[2.6, 0.12, 1.1]} />
        <meshStandardMaterial color="#d6d3d1" roughness={0.3} metalness={0.15} />
      </mesh>
      {[[-1, 0.45, -0.45], [-1, 0.45, 0.45], [1, 0.45, -0.45], [1, 0.45, 0.45]].map(
        (position, index) => (
          <group key={index} position={position as [number, number, number]}>
            <mesh castShadow position={[0, 0.3, 0]}>
              <boxGeometry args={[0.45, 0.6, 0.45]} />
              <meshStandardMaterial color={chairColor} roughness={0.6} />
            </mesh>
            <mesh position={[0, -0.05, 0]}>
              <boxGeometry args={[0.5, 0.1, 0.5]} />
              <meshStandardMaterial color="#111827" />
            </mesh>
          </group>
        )
      )}
      <mesh castShadow position={[0, 0.75, -0.55]}>
        <boxGeometry args={[0.3, 1.1, 0.1]} />
        <meshStandardMaterial color={chairColor.clone().offsetHSL(0.02, -0.1, 0.12)} />
      </mesh>
    </group>
  );
}

function KitchenBlock({ accentColor }: { accentColor: string }) {
  const frontColor = useMemo(
    () => new THREE.Color(accentColor).lerp(new THREE.Color("#cbd5f5"), 0.75),
    [accentColor]
  );
  return (
    <group position={[2.2, 0.75, 2.5]}>
      <mesh castShadow position={[0, 0.4, 0]}>
        <boxGeometry args={[3.4, 0.8, 1.4]} />
        <meshStandardMaterial color="#e5e7eb" roughness={0.4} metalness={0.1} />
      </mesh>
      <mesh castShadow position={[0, 0.82, -0.5]}>
        <boxGeometry args={[3.4, 0.08, 0.4]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
      <mesh castShadow position={[0, 0.4, -0.7]}>
        <boxGeometry args={[3.4, 0.8, 0.1]} />
        <meshStandardMaterial color={frontColor} roughness={0.5} />
      </mesh>
      <mesh castShadow position={[1.3, 0.85, 0.2]}>
        <boxGeometry args={[0.6, 0.1, 0.8]} />
        <meshStandardMaterial color="#f87171" roughness={0.5} />
      </mesh>
      <mesh castShadow position={[0.5, 0.95, -0.2]}>
        <cylinderGeometry args={[0.12, 0.12, 0.25, 24]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

function BedroomArea({ accentColor }: { accentColor: string }) {
  const fabricColor = useMemo(
    () => new THREE.Color(accentColor).lerp(new THREE.Color("#1e293b"), 0.5),
    [accentColor]
  );

  return (
    <group position={[-2.4, 0.55, 2.5]}>
      <mesh castShadow position={[0, 0.4, 0]}>
        <boxGeometry args={[2.6, 0.5, 2.8]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.3} />
      </mesh>
      <mesh castShadow position={[0, 0.8, 0]}>
        <boxGeometry args={[2.4, 0.35, 2.4]} />
        <meshStandardMaterial color={fabricColor} roughness={0.65} />
      </mesh>
      <mesh castShadow position={[0.85, 1.1, 0.82]}>
        <boxGeometry args={[0.8, 0.28, 1]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>
      <group position={[0, 1.05, 1]}>
        <mesh position={[-0.7, 0, 0]}>
          <boxGeometry args={[0.85, 0.22, 0.35]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[0.7, 0, 0]}>
          <boxGeometry args={[0.85, 0.22, 0.35]} />
          <meshStandardMaterial color="#475569" />
        </mesh>
      </group>
      <mesh position={[-1.4, 0.45, 1]}>
        <boxGeometry args={[0.18, 0.9, 0.18]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
      <mesh position={[1.4, 0.45, 1]}>
        <boxGeometry args={[0.18, 0.9, 0.18]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
    </group>
  );
}

function Balcony() {
  return (
    <group position={[0, 0.05, -4.4]}>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.001, 0]}>
        <planeGeometry args={[12, 2.4]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.9, 1.1]}>
        <boxGeometry args={[12, 1.8, 0.1]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.9, 1.1]}>
        <boxGeometry args={[12, 0.1, 0.5]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
    </group>
  );
}

function Labels() {
  const labelStyle: React.CSSProperties = {
    padding: "0.45rem 0.65rem",
    borderRadius: "12px",
    background: "rgba(15, 23, 42, 0.78)",
    color: "#e2e8f0",
    fontSize: "0.75rem",
    backdropFilter: "blur(6px)",
    border: "1px solid rgba(148, 163, 184, 0.25)",
    letterSpacing: "0.04em",
    textTransform: "uppercase"
  };

  return (
    <group>
      <Html position={[-2.7, 1.6, 0]} transform distanceFactor={15}>
        <div style={labelStyle}>Wohnbereich</div>
      </Html>
      <Html position={[2.2, 1.6, -0.4]} transform distanceFactor={16}>
        <div style={labelStyle}>Essplatz</div>
      </Html>
      <Html position={[2.4, 1.6, 2.8]} transform distanceFactor={17}>
        <div style={labelStyle}>Küche</div>
      </Html>
      <Html position={[-2.5, 1.6, 2.6]} transform distanceFactor={17}>
        <div style={labelStyle}>Suite</div>
      </Html>
    </group>
  );
}

function Lighting({ preset }: { preset: LightingPreset }) {
  const config = LIGHTING_PRESETS[preset];

  return (
    <>
      <ambientLight intensity={config.ambient} />
      <directionalLight
        castShadow
        intensity={config.intensity}
        position={[5, 8, 3]}
        color={config.color}
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight intensity={0.35} position={[-4, 3, 4]} color="#8fb3ff" />
      <spotLight
        castShadow
        intensity={0.45}
        position={[0, 6, -3]}
        angle={0.55}
        penumbra={0.4}
        decay={1.8}
        distance={18}
      />
    </>
  );
}

export function RoomPlanner({ config }: { config: PlannerConfig }) {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [9, 7.5, 11], fov: 46 }}>
      <Suspense fallback={null}>
        <color attach="background" args={["#0b1120"]} />
        <PerspectiveCamera makeDefault position={[10, 7.5, 9]} fov={45} />
        <Lighting preset={config.lightingPreset} />
        <Environment preset="city" />

        <Floor material={config.floorMaterial} />
        <Balcony />
        <group position={[0, 1.5, 0]}>
          <Wall width={12} height={3} depth={0.3} position={[0, 0, -4.5]} />
          <Wall width={12} height={3} depth={0.3} position={[0, 0, 4.5]} />
          <Wall width={9} height={3} depth={0.3} position={[6, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
          <Wall width={9} height={3} depth={0.3} position={[-6, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
          <Wall width={3} height={3} depth={0.3} position={[0, 0, 1.8]} rotation={[0, Math.PI / 2, 0]} />
        </group>

        {config.showZones && <Zones accentColor={config.accentColor} />}
        <Sofa accentColor={config.accentColor} />
        <CoffeeTable />
        <DiningArea accentColor={config.accentColor} />
        <KitchenBlock accentColor={config.accentColor} />
        <BedroomArea accentColor={config.accentColor} />
        <Labels />

        <ContactShadows
          position={[0, 0, 0]}
          opacity={0.42}
          width={18}
          height={18}
          blur={1.8}
          far={12}
        />
        <OrbitControls
          enablePan
          enableZoom
          enableDamping
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 2.1}
          minDistance={6}
          maxDistance={20}
        />
      </Suspense>
    </Canvas>
  );
}
