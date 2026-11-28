import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { detectSoftwareWebGL } from './flangeBuilder';
import { MachinedFlangeAssembly } from './MachinedFlangeR3F';
import { FEATURE_STATUS_STYLES } from '../StatusBadge';
import type { FeatureRecord, InspectionCase } from '../../types/inspection';
import { useApp } from '../../context/AppContext';
import { getStatusLabel } from '../../i18n/localizedData';

interface DashboardHeatmap3DProps {
  inspection: InspectionCase | null;
  selectedFeatureId: string | null;
  onSelectFeature?: (featureId: string) => void;
  reducedMotion?: boolean;
}

interface HeatmapMarkerPoint {
  id: string;
  label: string;
  x: number;
  y: number;
  z: number;
  color: string;
  statusLabel: string;
  deviationText: string;
  isUnknown?: boolean;
}

function SwiftShaderPacer({ active }: { active: boolean }) {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      invalidate();
    }, 140);
    return () => window.clearInterval(id);
  }, [active, invalidate]);
  return null;
}

function mapNormalizedTo3D(
  feat: FeatureRecord,
  isRound: boolean,
): { x: number; y: number; z: number } | null {
  if (!feat.center) return null;
  const scale = isRound ? 3.6 / 720 : 3.2 / 680;
  const x = (feat.center.x - 500) * scale;
  const z = (feat.center.y - 500) * scale;
  const y = feat.family === 'rings' ? 0.34 : 0.25;
  return { x, y, z };
}

function HeatmapScene({
  inspection,
  markers,
  selectedFeatureId,
  onSelectFeature,
  isSoftwareGl,
  isInView,
  reducedMotion,
}: {
  inspection: InspectionCase;
  markers: HeatmapMarkerPoint[];
  selectedFeatureId: string | null;
  onSelectFeature?: (id: string) => void;
  isSoftwareGl: boolean;
  isInView: boolean;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group | null>(null);
  const { gl, invalidate } = useThree();
  const maxAniso = isSoftwareGl ? 1 : Math.min(4, gl.capabilities.getMaxAnisotropy());
  const modelId = inspection.shapeClass === 'round' ? 'model-a' : 'model-c';

  useEffect(() => {
    invalidate();
  }, [inspection.id, selectedFeatureId, invalidate]);

  useFrame((_, delta) => {
    const grp = groupRef.current;
    if (!grp || !isInView || reducedMotion) return;
    grp.rotation.y += Math.min(delta, 0.06) * 0.16;
  });

  return (
    <>
      <color attach="background" args={['#0F171E']} />
      <fog attach="fog" args={['#0F171E', 10, 22]} />

      <SwiftShaderPacer active={isSoftwareGl && !reducedMotion && isInView} />

      <hemisphereLight args={['#dce8f2', '#121b23', 0.78]} />
      <directionalLight position={[4.5, 5.5, 4]} intensity={1.7} color="#ffffff" />
      <directionalLight position={[-4.5, 2.5, -4]} intensity={1.6} color="#35D0BE" />

      <Environment frames={1} resolution={isSoftwareGl ? 32 : 256}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#ffffff"
            position={[0, 4, 2]}
            scale={[9, 4, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.35}
            color="#35D0BE"
            position={[-5, 1.5, -2]}
            scale={[5, 2.5, 1]}
            target={[0, 0, 0]}
          />
        </group>
      </Environment>

      <gridHelper args={[12, 24, '#243A47', '#16242F']} position={[0, -0.78, 0]} />

      <group ref={groupRef} rotation={[0.38, 0.3, 0]} scale={0.92}>
        <MachinedFlangeAssembly
          modelId={modelId}
          anisotropy={maxAniso}
          castShadow={false}
          heroMode
          isSoftwareGl={isSoftwareGl}
        />

        {/* Dynamic Deviation Heatmap Pins & Selection Rings */}
        {markers.map((marker) => {
          const isSelected = marker.id === selectedFeatureId;
          const isFlagged =
            marker.statusLabel === 'DEVIATES' ||
            marker.statusLabel === 'MISSING' ||
            marker.isUnknown;
          return (
            <group key={marker.id} position={[marker.x, marker.y, marker.z]}>
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  if (!marker.isUnknown) {
                    onSelectFeature?.(marker.id);
                  }
                }}
              >
                <sphereGeometry args={[isSelected ? 0.115 : isFlagged ? 0.095 : 0.075, 16, 16]} />
                <meshStandardMaterial
                  color={marker.color}
                  emissive={marker.color}
                  emissiveIntensity={isSelected ? 1.25 : isFlagged ? 0.85 : 0.45}
                  roughness={0.25}
                />
              </mesh>
              <mesh position={[0, -0.1, 0]}>
                <cylinderGeometry args={[0.014, 0.014, 0.18, 8]} />
                <meshBasicMaterial color={marker.color} transparent opacity={0.75} />
              </mesh>
              {(isSelected || isFlagged) && (
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
                  <ringGeometry args={[0.14, 0.19, 24]} />
                  <meshBasicMaterial
                    color={isSelected ? '#35D0BE' : marker.color}
                    side={THREE.DoubleSide}
                    transparent
                    opacity={0.9}
                  />
                </mesh>
              )}
            </group>
          );
        })}
      </group>

      <OrbitControls
        enablePan={false}
        minDistance={4.2}
        maxDistance={9.5}
        enableDamping
        dampingFactor={0.08}
      />
    </>
  );
}

export function DashboardHeatmap3D({
  inspection,
  selectedFeatureId,
  onSelectFeature,
  reducedMotion = false,
}: DashboardHeatmap3DProps) {
  const { t, language } = useApp();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(true);
  const [isInView, setIsInView] = useState(true);
  const [isSoftwareGl] = useState(() => detectSoftwareWebGL());

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const markers = useMemo<HeatmapMarkerPoint[]>(() => {
    if (!inspection) return [];
    const isRound = inspection.shapeClass === 'round';
    const result: HeatmapMarkerPoint[] = [];

    for (const feat of inspection.features) {
      if (feat.family === 'round_rim' || feat.family === 'outline') continue;
      const pos = mapNormalizedTo3D(feat, isRound);
      if (!pos) continue;
      const status = feat.status ?? 'NOT MEASURED';
      const style = FEATURE_STATUS_STYLES[status];
      result.push({
        id: feat.id,
        label: feat.label,
        x: pos.x,
        y: pos.y,
        z: pos.z,
        color: style.color,
        statusLabel: status,
        deviationText:
          feat.deviationMm !== null && feat.deviationMm !== undefined
            ? `${feat.deviationMm >= 0 ? '+' : ''}${feat.deviationMm.toFixed(2)}mm`
            : status,
      });
    }

    for (const unk of inspection.unknownFeatures) {
      if (!unk.center) continue;
      const scale = isRound ? 3.6 / 720 : 3.2 / 680;
      result.push({
        id: unk.id,
        label: unk.label,
        x: (unk.center.x - 500) * scale,
        y: 0.28,
        z: (unk.center.y - 500) * scale,
        color: '#DC5454',
        statusLabel: 'UNKNOWN',
        deviationText: 'UNK',
        isUnknown: true,
      });
    }

    return result;
  }, [inspection]);

  if (!inspection) {
    return (
      <div
        data-testid="dashboard-heatmap-empty"
        className="h-[340px] rounded-lg border border-[#243442] bg-[#0F171E] flex flex-col items-center justify-center p-6 text-center"
      >
        <div className="text-sm font-semibold text-[#DCE3E8]">
          {t.threeD.heatmapEmptyTitle}
        </div>
        <p className="text-xs text-[#8495A5] mt-1 max-w-sm">
          {t.threeD.heatmapEmptyDesc}
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid="dashboard-heatmap-3d"
      className="relative h-[340px] sm:h-[360px] w-full rounded-lg border border-[#243442] bg-[#0F171E] overflow-hidden"
    >
      <div className="absolute inset-0 precision-grid-dark opacity-70 pointer-events-none" />

      {webglReady ? (
        <Suspense fallback={null}>
          <Canvas
            frameloop={isSoftwareGl || !isInView ? 'demand' : 'always'}
            dpr={isSoftwareGl ? 1 : [1, 2]}
            camera={{ position: [0, 3.8, 5.2], fov: 34, near: 0.1, far: 40 }}
            gl={{
              antialias: !isSoftwareGl,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
            }}
            onCreated={({ gl }) => {
              const canvas = gl.domElement;
              canvas.addEventListener('webglcontextlost', (e) => {
                e.preventDefault();
                setWebglReady(false);
              });
              canvas.addEventListener('webglcontextrestored', () => {
                setWebglReady(true);
              });
            }}
          >
            <HeatmapScene
              inspection={inspection}
              markers={markers}
              selectedFeatureId={selectedFeatureId}
              onSelectFeature={onSelectFeature}
              isSoftwareGl={isSoftwareGl}
              isInView={isInView}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </Suspense>
      ) : (
        <div className="w-full h-full flex items-center justify-center p-6 text-xs font-mono text-[#8495A5]">
          {t.threeD.heatmapWebglFallback}
        </div>
      )}

      {/* Corner Heatmap Telemetry Overlay */}
      <div className="pointer-events-none absolute top-3 left-3 z-20 rounded bg-[#0F171E]/85 border border-[#283948] px-2.5 py-1.5 text-[11px] font-mono">
        <div className="text-[#35D0BE] font-semibold">
          {t.threeD.heatmapHeader} · {inspection.id}
        </div>
        <div className="text-[#94A3B3]">
          {inspection.shapeClass === 'round' ? `${t.threeD.heatmapPhysicalHoles} · ` : ''}
          {markers.length} {t.threeD.heatmapMarkersHint}
        </div>
      </div>

      {/* Compact Legend Strip */}
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-[#CBD5E0]">
        <div className="flex flex-wrap items-center gap-3 bg-[#0F171E]/85 border border-[#283948] px-2.5 py-1 rounded">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#16A36A]" /> {getStatusLabel('OK', language)}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#A3B832]" /> {getStatusLabel('DETECTED', language)}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#DC5454]" /> {t.threeD.heatmapDeviatesUnk}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#C0448A]" /> {getStatusLabel('MISSING', language)}
          </span>
        </div>
        {inspection.isDemoData && (
          <span className="bg-[#0F171E]/85 border border-[#283948] px-2 py-1 rounded text-[#35D0BE]">
            {t.threeD.heatmapDemoGeom}
          </span>
        )}
      </div>
    </div>
  );
}
