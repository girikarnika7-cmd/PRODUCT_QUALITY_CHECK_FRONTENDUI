import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { detectSoftwareWebGL } from './flangeBuilder';
import { HARDWARE_MODEL_SPECS, type HardwareModelId } from './hardwareSpecs';
import { MachinedFlangeAssembly } from './MachinedFlangeR3F';
import { stepSpring, type SpringState } from '../../lib/springPhysics';
import { useApp } from '../../context/AppContext';
import { localizeHardwareSpec } from '../../i18n/localizedData';

interface HeroFlange3DProps {
  modelId?: HardwareModelId;
  reducedMotion?: boolean;
}

interface SceneProps {
  modelId: HardwareModelId;
  reducedMotion: boolean;
  isSoftwareGl: boolean;
  isInView: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

function SwiftShaderPacer({ active }: { active: boolean }) {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      invalidate();
    }, 105);
    return () => window.clearInterval(id);
  }, [active, invalidate]);
  return null;
}

function HeroSceneContent({
  modelId,
  reducedMotion,
  isSoftwareGl,
  isInView,
  pointerRef,
}: SceneProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const springXRef = useRef<SpringState>({ value: 0.56, velocity: 0 });
  const springZRef = useRef<SpringState>({ value: -0.14, velocity: 0 });
  const spinRef = useRef<number>(0.42);
  const { gl, invalidate } = useThree();
  const maxAniso = isSoftwareGl ? 1 : Math.min(4, gl.capabilities.getMaxAnisotropy());

  useEffect(() => {
    invalidate();
  }, [modelId, invalidate]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group || !isInView) return;
    const dt = Math.min(delta, 0.08);

    if (!reducedMotion) {
      spinRef.current += dt * 0.45;
      group.rotation.y = spinRef.current;
    }

    const targetX = 0.56 + pointerRef.current.y * 0.16;
    const targetZ = -0.14 - pointerRef.current.x * 0.14;

    springXRef.current = stepSpring(springXRef.current, targetX, dt, {
      stiffness: 180,
      damping: 20,
      mass: 1,
    });
    springZRef.current = stepSpring(springZRef.current, targetZ, dt, {
      stiffness: 180,
      damping: 20,
      mass: 1,
    });

    group.rotation.x = springXRef.current.value;
    group.rotation.z = springZRef.current.value;
  });

  return (
    <>
      <color attach="background" args={['#17232D']} />
      <fog attach="fog" args={['#17232D', 12, 26]} />

      <SwiftShaderPacer active={isSoftwareGl && !reducedMotion && isInView} />

      {/* Three-Point Industrial Studio Lighting + Teal Highlight Rim */}
      <hemisphereLight args={['#dfe8f0', '#202d38', 0.72]} />
      <directionalLight
        position={[4.8, 6.2, 4.4]}
        intensity={1.85}
        color="#fff6ea"
        castShadow={!isSoftwareGl}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-5.2, 2.6, -4.4]} intensity={1.7} color="#35D0BE" />
      <directionalLight position={[-3.2, -1.6, 4.2]} intensity={0.85} color="#b8c6d4" />
      <pointLight position={[0, 3.2, 2.2]} intensity={0.7} color="#35D0BE" distance={8} />

      <Environment frames={1} resolution={isSoftwareGl ? 32 : 256}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={1.65}
            color="#ffffff"
            position={[0, 4, 2]}
            scale={[10, 4, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#35D0BE"
            position={[-6, 1, -2]}
            scale={[6, 2.5, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#c9d6e2"
            position={[6, -1, 3]}
            scale={[5, 3, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={0.95}
            color="#9aa8b6"
            position={[0, -5, 0]}
            scale={6}
            target={[0, 0, 0]}
          />
        </group>
      </Environment>

      {/* Precision Metrology Stage Grid & Contact Shadow Disc */}
      <gridHelper args={[14, 28, '#2b4454', '#1d2d3a']} position={[0, -1.35, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.31, 0]}>
        <circleGeometry args={[2.35, 48]} />
        <meshBasicMaterial color="#0a1117" transparent opacity={0.5} depthWrite={false} />
      </mesh>

      {/* Continuously Rotating 3D Machined Hardware Assembly */}
      <group ref={groupRef} rotation={[0.56, 0.42, -0.14]} scale={0.93}>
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
        dampingFactor={0.08}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.1}
      />
    </>
  );
}

export function HeroFlange3D({
  modelId = 'model-a',
  reducedMotion = false,
}: HeroFlange3DProps) {
  const { t, language } = useApp();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(true);
  const [isInView, setIsInView] = useState(true);
  const [isSoftwareGl] = useState(() => detectSoftwareWebGL());
  const pointerRef = useRef({ x: 0, y: 0 });
  const spec = localizeHardwareSpec(HARDWARE_MODEL_SPECS[modelId], language);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 },
    );
    io.observe(el);
    const handlePointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };
    el.addEventListener('pointermove', handlePointerMove);
    return () => {
      io.disconnect();
      el.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  if (!webglReady) {
    return (
      <div
        data-testid="hero-3d-fallback"
        className="w-full h-[420px] sm:h-[480px] lg:h-[540px] flex items-center justify-center rounded-xl bg-[#17232D] border border-[#2C3C4A] p-8"
      >
        <svg viewBox="0 0 320 320" className="w-64 h-64">
          <defs>
            <radialGradient id="heroFallbackMetal" cx="42%" cy="38%" r="65%">
              <stop offset="0%" stopColor="#E6EDF4" />
              <stop offset="55%" stopColor="#9AA8B6" />
              <stop offset="100%" stopColor="#566575" />
            </radialGradient>
          </defs>
          {spec.shapeClass === 'round' ? (
            <>
              <circle cx="160" cy="160" r="126" fill="url(#heroFallbackMetal)" stroke="#DCE3E8" strokeWidth="3" />
              <circle cx="160" cy="160" r="34" fill="#17232D" stroke="#35D0BE" strokeWidth="3" />
            </>
          ) : (
            <>
              <rect x="65" y="75" width="190" height="170" rx="18" fill="url(#heroFallbackMetal)" stroke="#DCE3E8" strokeWidth="3" />
              <rect x="122" y="138" width="76" height="68" fill="#17232D" stroke="#35D0BE" strokeWidth="3" />
            </>
          )}
          {spec.holes.map((h) => (
            <circle
              key={h.id}
              cx={160 + h.x * 56}
              cy={160 + h.z * 56}
              r={Math.max(4, h.radius * 58)}
              fill="#17232D"
              stroke="#DCE3E8"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[440px] sm:h-[500px] lg:h-[560px] rounded-xl bg-[#17232D] border border-[#2B3B48] overflow-hidden"
    >
      <div
        className="absolute inset-0 precision-grid-dark pointer-events-none"
        aria-hidden="true"
      />
      <div
        data-testid="hero-flange-canvas-container"
        data-model-id={modelId}
        data-hole-count={spec.peripheralHoleCount}
        data-bore-count={spec.centralBoreCount}
        className="w-full h-full relative z-10 cursor-grab active:cursor-grabbing"
        aria-label={`Interactive 3D ${spec.title}`}
      >
        <Suspense fallback={null}>
          <Canvas
            frameloop={isSoftwareGl || !isInView ? 'demand' : 'always'}
            dpr={isSoftwareGl ? 1 : [1, 2]}
            shadows={!isSoftwareGl}
            camera={{ position: [0, 3.6, 6.9], fov: 33, near: 0.1, far: 50 }}
            gl={{
              antialias: !isSoftwareGl,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 0.96,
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
            <HeroSceneContent
              modelId={modelId}
              reducedMotion={reducedMotion}
              isSoftwareGl={isSoftwareGl}
              isInView={isInView}
              pointerRef={pointerRef}
            />
          </Canvas>
        </Suspense>
      </div>

      {/* Edge-pinned geometry labels derived strictly from visible reference geometry */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 z-20 rounded bg-[#17232D]/82 border border-[#2B3B48]/80 px-2.5 py-1.5 text-xs font-mono text-[#DCE3E8]">
        <div className="text-[#35D0BE] font-medium">{spec.code}</div>
        <div className="text-[#94A3B3]">
          {spec.shapeClass === 'round'
            ? t.threeD.machinedProfileNote
            : t.threeD.irregularProfileNote}
        </div>
      </div>

      <div className="pointer-events-none absolute top-3.5 right-3.5 z-20 hidden sm:block rounded bg-[#17232D]/82 border border-[#2B3B48]/80 px-2.5 py-1.5 text-right text-xs font-mono text-[#DCE3E8]">
        <div className="text-[#35D0BE] font-medium">
          {spec.centralBoreCount > 0
            ? `${t.threeD.centralBoreHeader} · ${spec.centralBoreCount}`
            : t.threeD.centralOpeningHeader}
        </div>
        <div className="text-[#94A3B3]">
          {spec.centralBoreCount > 0
            ? t.threeD.centralBoreSub
            : t.threeD.centralOpeningSub}
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-3.5 left-3.5 z-20 rounded bg-[#17232D]/82 border border-[#2B3B48]/80 px-2.5 py-1.5 text-xs font-mono text-[#DCE3E8]">
        <div className="text-[#35D0BE] font-medium">
          {t.threeD.peripheralHolesHeader.replace('{count}', String(spec.peripheralHoleCount))}
        </div>
        <div className="text-[#94A3B3]">
          {modelId === 'model-a' || modelId === 'model-d'
            ? t.threeD.clusterSub
            : modelId === 'model-b'
              ? t.threeD.collarSub
              : t.threeD.bracketSub}
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-3.5 right-3.5 z-20 hidden sm:block rounded bg-[#17232D]/82 border border-[#2B3B48]/80 px-2.5 py-1.5 text-right text-xs font-mono text-[#94A3B3]">
        <div>{t.threeD.orbitHint}</div>
        <div className="text-[#35D0BE]">{t.threeD.modelFromRefHint}</div>
      </div>
    </div>
  );
}
