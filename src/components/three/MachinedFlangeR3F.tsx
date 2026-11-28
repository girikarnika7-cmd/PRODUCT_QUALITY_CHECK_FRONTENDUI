import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  createAnnularRingGeometry,
  createIrregularBracketPlateGeometry,
  createLatheAlbedoTexture,
  createLatheBrushedTexture,
  createNotchedCircularPlateGeometry,
  createRecessedChannelFloorGeometry,
  createThreadGrooveTexture,
} from './flangeBuilder';
import { HARDWARE_MODEL_SPECS, type HardwareModelId } from './hardwareSpecs';

export interface MachinedFlangeProps {
  modelId?: HardwareModelId;
  explodeProgress?: number;
  explodeProgressRef?: React.MutableRefObject<number>;
  anisotropy?: number;
  castShadow?: boolean;
  heroMode?: boolean;
  isSoftwareGl?: boolean;
}

export function MachinedFlangeAssembly({
  modelId = 'model-a',
  explodeProgress = 0,
  explodeProgressRef,
  anisotropy = 4,
  castShadow = true,
  heroMode = false,
  isSoftwareGl = false,
}: MachinedFlangeProps) {
  const spec = HARDWARE_MODEL_SPECS[modelId];

  const baseGroupRef = useRef<THREE.Group | null>(null);
  const outerCollarRef = useRef<THREE.Mesh | null>(null);
  const recessedChannelRef = useRef<THREE.Group | null>(null);
  const bronzeShimRef = useRef<THREE.Mesh | null>(null);
  const hubCollarRef = useRef<THREE.Mesh | null>(null);
  const grooveRingRef = useRef<THREE.Mesh | null>(null);
  const scanRingRef = useRef<THREE.Mesh | null>(null);
  const spacersRef = useRef<THREE.Group | null>(null);
  const fastenersRef = useRef<THREE.Group | null>(null);
  const datumSeatRef = useRef<THREE.Mesh | null>(null);

  const textures = useMemo(() => {
    const lathe = createLatheBrushedTexture(anisotropy);
    const albedo = createLatheAlbedoTexture(anisotropy);
    const thread = createThreadGrooveTexture(anisotropy);
    return { lathe, albedo, thread };
  }, [anisotropy]);

  const geometries = useMemo(() => {
    const clearcoatEmptyShim = new THREE.BoxGeometry(0.01, 0.01, 0.01);

    if (modelId === 'model-c') {
      const basePlate = createIrregularBracketPlateGeometry(0.18);
      const shimBox = createIrregularBracketPlateGeometry(0.03);
      const datumBox = createIrregularBracketPlateGeometry(0.1);
      const bossPin = new THREE.CylinderGeometry(0.21, 0.21, 0.26, 28);
      const windowBox = new THREE.BoxGeometry(1.18, 0.2, 1.12);
      const windowWire = new THREE.EdgesGeometry(windowBox);
      windowBox.dispose();

      const holeSleeve = new THREE.CylinderGeometry(0.092, 0.092, 0.22, 20, 1, true);
      const holeChamfer = new THREE.TorusGeometry(0.105, 0.014, 10, 24);
      holeChamfer.rotateX(Math.PI / 2);

      const washer = new THREE.CylinderGeometry(0.145, 0.145, 0.028, 18);
      const boltHead = new THREE.CylinderGeometry(0.115, 0.115, 0.14, 6);
      const boltShank = new THREE.CylinderGeometry(0.068, 0.068, 0.34, 14);

      return {
        basePlate,
        outerCollar: clearcoatEmptyShim,
        recessedChannel: clearcoatEmptyShim,
        bronzeShim: shimBox,
        hubCollar: clearcoatEmptyShim,
        grooveRing: clearcoatEmptyShim,
        datumSeat: datumBox,
        boreSleeve: clearcoatEmptyShim,
        holeSleeve,
        holeChamfer,
        scanRing: windowWire,
        spacerSleeve: clearcoatEmptyShim,
        washer,
        boltHead,
        boltShank,
        bossPin,
        lugBoss: clearcoatEmptyShim,
      };
    }

    if (modelId === 'model-b') {
      const outerR = 1.84;
      const boreR = 0.48;
      const notchCenter = 2.62; // Upper-left rim notch as in photo6
      const basePlate = createNotchedCircularPlateGeometry(
        outerR,
        boreR,
        spec.holes,
        notchCenter,
        0.34,
        0.32,
        0.24,
        0.022,
      );
      const outerCollar = createAnnularRingGeometry(outerR + 0.03, outerR - 0.14, 0.12, 0.018);
      const bronzeShim = createAnnularRingGeometry(1.6, 0.88, 0.02, 0.004, spec.holes);
      const hubCollar = createAnnularRingGeometry(0.96, boreR, 0.2, 0.026);
      const grooveRing = new THREE.TorusGeometry(0.94, 0.034, 12, 64);
      grooveRing.rotateX(Math.PI / 2);
      const datumSeat = createAnnularRingGeometry(1.56, 0.92, 0.08, 0.014);
      const boreSleeve = new THREE.CylinderGeometry(boreR + 0.003, boreR + 0.003, 0.36, 40, 1, true);
      const holeSleeve = new THREE.CylinderGeometry(0.066, 0.066, 0.3, 18, 1, true);
      const holeChamfer = new THREE.TorusGeometry(0.088, 0.015, 10, 22);
      holeChamfer.rotateX(Math.PI / 2);
      const scanRing = new THREE.TorusGeometry(1.44, 0.012, 10, 72);
      scanRing.rotateX(Math.PI / 2);
      const spacerSleeve = new THREE.CylinderGeometry(0.095, 0.095, 0.2, 16);
      const washer = new THREE.CylinderGeometry(0.13, 0.13, 0.026, 18);
      const boltHead = new THREE.CylinderGeometry(0.11, 0.11, 0.13, 6);
      const boltShank = new THREE.CylinderGeometry(0.062, 0.062, 0.36, 14);

      return {
        basePlate,
        outerCollar,
        recessedChannel: clearcoatEmptyShim,
        bronzeShim,
        hubCollar,
        grooveRing,
        datumSeat,
        boreSleeve,
        holeSleeve,
        holeChamfer,
        scanRing,
        spacerSleeve,
        washer,
        boltHead,
        boltShank,
        bossPin: clearcoatEmptyShim,
        lugBoss: clearcoatEmptyShim,
      };
    }

    // Model A (photo1/photo4/photo8) & Model D (photo7 stepped concentric groove):
    // Both strictly build 18 extruded peripheral holes (3x6 clusters), wide rim notch,
    // 3 internal lug pockets inside recessed channel, and clean circular central through-bore.
    const isModelD = modelId === 'model-d';
    const outerR = 2.16;
    const boreR = 0.56;
    const notchCenter = isModelD ? Math.PI * 1.24 : Math.PI * 0.85;
    const basePlate = createNotchedCircularPlateGeometry(
      outerR,
      boreR,
      spec.holes,
      notchCenter,
      0.35,
      0.26,
      0.28,
      0.024,
    );
    const outerCollar = createAnnularRingGeometry(outerR + 0.04, outerR - 0.14, 0.14, 0.02);
    const lugAngles = [notchCenter + 0.32, notchCenter + 2.155, notchCenter + 4.154];
    const recessedChannel = createRecessedChannelFloorGeometry(1.56, 1.04, lugAngles, 0.12);
    const bronzeShim = createAnnularRingGeometry(1.98, 1.06, 0.022, 0.004, spec.holes);
    const hubCollar = createAnnularRingGeometry(1.06, boreR, isModelD ? 0.24 : 0.21, 0.028);
    const grooveRing = new THREE.TorusGeometry(isModelD ? 1.44 : 1.54, isModelD ? 0.042 : 0.026, 14, 72);
    grooveRing.rotateX(Math.PI / 2);
    const datumSeat = createAnnularRingGeometry(1.88, 1.12, 0.09, 0.016);
    const boreSleeve = new THREE.CylinderGeometry(boreR + 0.003, boreR + 0.003, 0.42, 48, 1, true);
    const holeSleeve = new THREE.CylinderGeometry(0.084, 0.084, 0.34, 18, 1, true);
    const holeChamfer = new THREE.TorusGeometry(0.096, 0.015, 10, 22);
    holeChamfer.rotateX(Math.PI / 2);
    const scanRing = new THREE.TorusGeometry(isModelD ? 1.84 : 1.82, 0.013, 10, 84);
    scanRing.rotateX(Math.PI / 2);
    const spacerSleeve = new THREE.CylinderGeometry(0.105, 0.105, 0.22, 16);
    const washer = new THREE.CylinderGeometry(0.132, 0.132, 0.026, 16);
    const boltHead = new THREE.CylinderGeometry(0.112, 0.112, 0.14, 6);
    const boltShank = new THREE.CylinderGeometry(0.066, 0.066, 0.38, 14);
    const lugBoss = new THREE.CylinderGeometry(0.15, 0.15, 0.14, 18);

    return {
      basePlate,
      outerCollar,
      recessedChannel,
      bronzeShim,
      hubCollar,
      grooveRing,
      datumSeat,
      boreSleeve,
      holeSleeve,
      holeChamfer,
      scanRing,
      spacerSleeve,
      washer,
      boltHead,
      boltShank,
      bossPin: clearcoatEmptyShim,
      lugBoss,
    };
  }, [modelId, spec.holes]);

  useEffect(() => {
    return () => {
      textures.lathe.dispose();
      textures.albedo.dispose();
      textures.thread.dispose();
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [textures, geometries]);

  useFrame(() => {
    const p = explodeProgressRef ? explodeProgressRef.current : explodeProgress;
    if (baseGroupRef.current) baseGroupRef.current.position.y = -p * 0.12;
    if (outerCollarRef.current) outerCollarRef.current.position.y = 0.01 + p * 0.22;
    if (recessedChannelRef.current) recessedChannelRef.current.position.y = 0.09 + p * 0.32;
    if (bronzeShimRef.current) {
      bronzeShimRef.current.visible = !heroMode && p > 0.03;
      bronzeShimRef.current.position.y = 0.15 + p * 0.5;
    }
    if (hubCollarRef.current) hubCollarRef.current.position.y = 0.18 + p * 0.72;
    if (grooveRingRef.current) grooveRingRef.current.position.y = 0.24 + p * 0.96;
    if (scanRingRef.current) scanRingRef.current.position.y = 0.175 + p * 0.36;
    if (spacersRef.current) {
      spacersRef.current.visible = !heroMode && modelId !== 'model-c';
      spacersRef.current.position.y = 0.16 + p * 0.88;
    }
    if (fastenersRef.current) {
      fastenersRef.current.visible = !heroMode;
      fastenersRef.current.position.y = 0.14 + p * 1.48;
    }
    if (datumSeatRef.current) datumSeatRef.current.position.y = -0.24 - p * 0.78;
  });

  const clearcoatVal = isSoftwareGl ? 0 : 0.22;
  const isModelC = modelId === 'model-c';
  const isModelB = modelId === 'model-b';
  const isModelD = modelId === 'model-d';
  const notchCenter = isModelD ? Math.PI * 1.24 : Math.PI * 0.85;
  const lugAngles = [notchCenter + 0.32, notchCenter + 2.155, notchCenter + 4.154];

  return (
    <group>
      {/* 1. Primary Extruded Metallic Body with Genuine Through-Holes & Openings */}
      <group ref={baseGroupRef}>
        <mesh
          geometry={geometries.basePlate}
          castShadow={castShadow}
          receiveShadow={castShadow}
        >
          <meshPhysicalMaterial
            color={isModelD ? '#becbd7' : '#c9d4df'}
            map={textures.albedo}
            metalness={0.86}
            roughness={0.27}
            roughnessMap={textures.lathe}
            bumpMap={textures.lathe}
            bumpScale={0.01}
            clearcoat={clearcoatVal}
            clearcoatRoughness={0.24}
          />
        </mesh>

        {/* Central Bore Machined Inner Sleeve (Circular Models A, B, D) */}
        {!isModelC && (
          <mesh geometry={geometries.boreSleeve}>
            <meshStandardMaterial
              color="#6f7f8e"
              metalness={0.84}
              roughness={0.34}
              roughnessMap={textures.thread}
              side={THREE.DoubleSide}
            />
          </mesh>
        )}

        {/* Model C Raised Cylindrical Boss Pin + Window Highlight */}
        {isModelC && (
          <mesh geometry={geometries.bossPin} position={[1.36, 0.14, -0.42]} castShadow={castShadow}>
            <meshPhysicalMaterial color="#dce5ee" metalness={0.92} roughness={0.18} />
          </mesh>
        )}

        {/* Genuine Machined Sleeves & Chamfer Rings at EVERY Observed Hole Coordinate */}
        {spec.holes.map((hole) => {
          const rScale = hole.radius / (isModelC ? 0.095 : isModelB ? 0.068 : 0.088);
          return (
            <group key={hole.id} position={[hole.x, 0, hole.z]} scale={[rScale, 1, rScale]}>
              <mesh geometry={geometries.holeSleeve}>
                <meshStandardMaterial
                  color="#26323d"
                  metalness={0.78}
                  roughness={0.44}
                  bumpMap={textures.thread}
                  bumpScale={0.014}
                  side={THREE.DoubleSide}
                />
              </mesh>
              {(hole.countersunk || isModelC) && (
                <mesh geometry={geometries.holeChamfer} position={[0, isModelC ? 0.09 : 0.145, 0]}>
                  <meshStandardMaterial color="#e2ebf3" metalness={0.92} roughness={0.16} />
                </mesh>
              )}
            </group>
          );
        })}
      </group>

      {/* 2. Titanium Outer Bevel Collar (Models A, B, D) */}
      {!isModelC && (
        <mesh
          ref={outerCollarRef}
          geometry={geometries.outerCollar}
          position={[0, 0.01, 0]}
          castShadow={castShadow}
        >
          <meshPhysicalMaterial
            color="#556575"
            metalness={0.84}
            roughness={0.32}
            bumpMap={textures.lathe}
            bumpScale={0.008}
          />
        </mesh>
      )}

      {/* 3. Stepped Concentric Recessed Trough & 3 Internal Lug Pockets (Models A & D) */}
      {!isModelC && !isModelB && (
        <group ref={recessedChannelRef} position={[0, 0.09, 0]}>
          <mesh geometry={geometries.recessedChannel} receiveShadow={castShadow}>
            <meshStandardMaterial
              color={isModelD ? '#323f4b' : '#4a5764'}
              metalness={0.8}
              roughness={0.42}
              roughnessMap={textures.lathe}
            />
          </mesh>
          {lugAngles.map((a, idx) => (
            <mesh
              key={idx}
              geometry={geometries.lugBoss}
              position={[Math.cos(a) * 1.44, 0.02, Math.sin(a) * 1.44]}
            >
              <meshStandardMaterial color="#677685" metalness={0.82} roughness={0.34} />
            </mesh>
          ))}
        </group>
      )}

      {/* 4. Illustrative Sealing Shim Gasket (revealed in exploded view) */}
      <mesh
        ref={bronzeShimRef}
        geometry={geometries.bronzeShim}
        position={[0, 0.15, 0]}
        visible={!heroMode && explodeProgress > 0.03}
        castShadow={castShadow}
      >
        <meshPhysicalMaterial
          color="#c88556"
          metalness={0.86}
          roughness={0.28}
          clearcoat={clearcoatVal}
          clearcoatRoughness={0.3}
        />
      </mesh>

      {/* 5. Raised Polished Central Hub Collar (Models A, B, D) */}
      {!isModelC && (
        <mesh
          ref={hubCollarRef}
          geometry={geometries.hubCollar}
          position={[0, 0.18, 0]}
          castShadow={castShadow}
        >
          <meshPhysicalMaterial
            color="#d8e2eb"
            map={textures.albedo}
            metalness={0.9}
            roughness={0.2}
            clearcoat={clearcoatVal}
            clearcoatRoughness={0.18}
          />
        </mesh>
      )}

      {/* 6. Concentric Groove / Step Accent Ring (Models A, B, D) */}
      {!isModelC && (
        <mesh
          ref={grooveRingRef}
          geometry={geometries.grooveRing}
          position={[0, 0.24, 0]}
        >
          <meshStandardMaterial
            color={isModelD ? '#2c3844' : '#5f7080'}
            metalness={0.88}
            roughness={0.26}
          />
        </mesh>
      )}

      {/* 7. Teal Metrology Overlay Highlight (PCD Circle or Rectangular Window) */}
      {isModelC ? (
        <lineSegments
          ref={scanRingRef as unknown as React.RefObject<THREE.LineSegments>}
          geometry={geometries.scanRing}
          position={[-0.03, 0.175, 0.22]}
        >
          <lineBasicMaterial color="#35D0BE" />
        </lineSegments>
      ) : (
        <mesh
          ref={scanRingRef}
          geometry={geometries.scanRing}
          position={[0, 0.175, 0]}
        >
          <meshStandardMaterial
            color="#35D0BE"
            emissive="#087E8B"
            emissiveIntensity={0.62}
            metalness={0.45}
            roughness={0.24}
          />
        </mesh>
      )}

      {/* 8. Spacer Sleeves (Strictly Matched to Exact Hole Coordinates of Models A, B, D) */}
      {!isModelC && (
        <group ref={spacersRef} position={[0, 0.16, 0]} visible={!heroMode}>
          {spec.holes.map((hole) => (
            <mesh
              key={hole.id}
              geometry={geometries.spacerSleeve}
              position={[hole.x, 0, hole.z]}
              castShadow={castShadow}
            >
              <meshStandardMaterial color="#8c9ba9" metalness={0.88} roughness={0.24} />
            </mesh>
          ))}
        </group>
      )}

      {/* 9. Fasteners & Washers (Strictly Matched to Exact Fastener Count & Placement: 18 / 4 / 2 / 18) */}
      <group ref={fastenersRef} position={[0, 0.14, 0]} visible={!heroMode}>
        {spec.holes.map((hole) => (
          <group key={hole.id} position={[hole.x, 0, hole.z]}>
            <mesh geometry={geometries.boltShank} position={[0, 0, 0]}>
              <meshStandardMaterial
                color="#586776"
                metalness={0.84}
                roughness={0.34}
                bumpMap={textures.thread}
                bumpScale={0.01}
              />
            </mesh>
            <mesh geometry={geometries.washer} position={[0, 0.16, 0]}>
              <meshStandardMaterial color="#d0dae3" metalness={0.9} roughness={0.18} />
            </mesh>
            <mesh
              geometry={geometries.boltHead}
              position={[0, 0.24, 0]}
              castShadow={castShadow}
            >
              <meshPhysicalMaterial
                color="#d7e1ea"
                metalness={0.9}
                roughness={0.18}
                clearcoat={clearcoatVal}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* 10. Lower Datum Seating Plate (Illustrative Support Layer) */}
      <mesh
        ref={datumSeatRef}
        geometry={geometries.datumSeat}
        position={[0, -0.24, 0]}
        castShadow={castShadow}
      >
        <meshStandardMaterial color="#495968" metalness={0.84} roughness={0.34} />
      </mesh>
    </group>
  );
}
