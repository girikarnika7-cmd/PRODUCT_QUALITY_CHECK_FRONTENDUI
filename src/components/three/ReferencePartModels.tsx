import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { detectSoftwareWebGL } from './flangeBuilder';
import { HARDWARE_MODEL_SPECS, type HardwareModelId } from './hardwareSpecs';
import { MachinedFlangeAssembly } from './MachinedFlangeR3F';

function ViewerPacer({ active }: { active: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => invalidate(), 120);
    return () => window.clearInterval(id);
  }, [active, invalidate]);
  return null;
}

function ReferenceModelScene({
  modelId,
  isSoftwareGl,
  reducedMotion,
  isInView,
}: {
  modelId: HardwareModelId;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
  isInView: boolean;
}) {
  const rotRef = useRef<THREE.Group | null>(null);
  const { gl, invalidate } = useThree();
  const maxAniso = isSoftwareGl ? 1 : Math.min(4, gl.capabilities.getMaxAnisotropy());

  useEffect(() => {
    invalidate();
  }, [modelId, invalidate]);

  useFrame((_, delta) => {
    if (!rotRef.current || reducedMotion || !isInView) return;
    rotRef.current.rotation.y += Math.min(delta, 0.08) * 0.42;
  });

  return (
    <>
      <color attach="background" args={['#17232D']} />
      <ViewerPacer active={isSoftwareGl && !reducedMotion && isInView} />
      <hemisphereLight args={['#dfe8f0', '#202d38', 0.78]} />
      <directionalLight position={[4.2, 5.5, 4.0]} intensity={1.9} color="#fff5e6" />
      <directionalLight position={[-4.2, 2.2, -3.5]} intensity={1.6} color="#35D0BE" />

      <Environment frames={1} resolution={isSoftwareGl ? 32 : 128}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#ffffff"
            position={[0, 4, 2]}
            scale={[8, 4, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            color="#35D0BE"
            position={[-5, 1, -2]}
            scale={[5, 2, 1]}
            target={[0, 0, 0]}
          />
        </group>
      </Environment>

      <gridHelper args={[10, 20, '#2b4454', '#1d2d3a']} position={[0, -1.0, 0]} />

      <group ref={rotRef} rotation={[0.45, 0.35, -0.08]} scale={0.94}>
        <MachinedFlangeAssembly
          modelId={modelId}
          anisotropy={maxAniso}
          castShadow={!isSoftwareGl}
          heroMode
          isSoftwareGl={isSoftwareGl}
        />
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.1}
      />
    </>
  );
}

export function ReferenceModel3DViewer({
  modelId,
  reducedMotion = false,
}: {
  modelId: HardwareModelId;
  reducedMotion?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(true);
  const [isSoftwareGl] = useState(() => detectSoftwareWebGL());
  const spec = HARDWARE_MODEL_SPECS[modelId];

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="rounded-xl border border-[#DCE3E8] bg-[#FFFFFF] overflow-hidden">
      <div
        data-testid="explorer-3d-canvas-container"
        data-model-id={modelId}
        data-hole-count={spec.peripheralHoleCount}
        data-bore-count={spec.centralBoreCount}
        className="relative h-[340px] sm:h-[380px] bg-[#17232D]"
      >
        <div
          className="absolute inset-0 precision-grid-dark pointer-events-none"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute top-3 left-3 z-20 rounded bg-[#17232D]/85 border border-[#2B3B48] px-2.5 py-1 text-[11px] font-mono text-[#35D0BE]">
          {spec.code}
        </div>
        <div className="pointer-events-none absolute top-3 right-3 z-20 rounded bg-[#17232D]/85 border border-[#2B3B48] px-2.5 py-1 text-[11px] font-mono text-[#DCE3E8] tabular-nums">
          {spec.peripheralHoleCount} HOLES · {spec.centralBoreCount} BORE
        </div>
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#94A3B3]">
          <span className="bg-[#17232D]/85 px-2 py-0.5 rounded border border-[#2B3B48]">
            Extruded 3D Geometry ({spec.shapeClass === 'round' ? 'Circular' : 'Irregular'})
          </span>
          <span className="bg-[#17232D]/85 px-2 py-0.5 rounded border border-[#2B3B48]">
            Illustrative 3D visualization (non-CAD)
          </span>
        </div>

        <Suspense fallback={null}>
          <Canvas
            frameloop={isSoftwareGl || !isInView ? 'demand' : 'always'}
            dpr={isSoftwareGl ? 1 : [1, 2]}
            camera={{ position: [0, 3.2, 6.2], fov: 33, near: 0.1, far: 40 }}
            gl={{
              antialias: !isSoftwareGl,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 0.96,
            }}
          >
            <ReferenceModelScene
              modelId={modelId}
              isSoftwareGl={isSoftwareGl}
              reducedMotion={reducedMotion}
              isInView={isInView}
            />
          </Canvas>
        </Suspense>
      </div>

      <div className="p-4 bg-[#FFFFFF] border-t border-[#DCE3E8]">
        <div className="text-sm font-semibold text-[#17232D]">{spec.title}</div>
        <p className="text-xs text-[#455563] mt-1 leading-relaxed">{spec.geometrySummary}</p>
      </div>
    </div>
  );
}
