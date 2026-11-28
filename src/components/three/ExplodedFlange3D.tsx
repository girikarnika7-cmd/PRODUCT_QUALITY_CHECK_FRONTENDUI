import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { detectSoftwareWebGL } from './flangeBuilder';
import { HARDWARE_MODEL_SPECS, type HardwareModelId } from './hardwareSpecs';
import { MachinedFlangeAssembly } from './MachinedFlangeR3F';
import { stepSpring, type SpringState } from '../../lib/springPhysics';

gsap.registerPlugin(ScrollTrigger);

interface ExplodedSceneProps {
  modelId: HardwareModelId;
  targetProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isSoftwareGl: boolean;
  invalidateSignal: number;
}

function ExplodedSceneContent({
  modelId,
  targetProgressRef,
  reducedMotion,
  isSoftwareGl,
  invalidateSignal,
}: ExplodedSceneProps) {
  const rootRef = useRef<THREE.Group | null>(null);
  const springRef = useRef<SpringState>({ value: 0, velocity: 0 });
  const explodeValueRef = useRef<number>(0);
  const { camera, gl, invalidate } = useThree();

  const maxAniso = isSoftwareGl ? 1 : Math.min(4, gl.capabilities.getMaxAnisotropy());

  const axisLineObj = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, -1.9, 0),
      new THREE.Vector3(0, 2.5, 0),
    ]);
    const mat = new THREE.LineBasicMaterial({
      color: '#35D0BE',
      transparent: true,
      opacity: 0.35,
    });
    return new THREE.Line(geo, mat);
  }, []);

  useEffect(() => {
    return () => {
      axisLineObj.geometry.dispose();
      (axisLineObj.material as THREE.Material).dispose();
    };
  }, [axisLineObj]);

  useEffect(() => {
    invalidate();
  }, [invalidateSignal, modelId, invalidate]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.08);
    const target = targetProgressRef.current;

    if (reducedMotion) {
      springRef.current = { value: target, velocity: 0 };
    } else {
      springRef.current = stepSpring(springRef.current, target, dt, {
        stiffness: 165,
        damping: 20,
        mass: 1.05,
      });
    }

    const p = springRef.current.value;
    explodeValueRef.current = p;

    if (rootRef.current) {
      rootRef.current.rotation.y = -0.35 + p * 1.15;
      rootRef.current.rotation.x = 0.22 + p * 0.14;
    }

    camera.position.set(p * 1.15, 2.95 + p * 0.85, 7.2 - p * 0.85);
    camera.lookAt(0, 0.22 * p, 0);

    (axisLineObj.material as THREE.LineBasicMaterial).opacity = 0.14 + p * 0.55;

    const stillMoving =
      Math.abs(target - p) > 0.002 || Math.abs(springRef.current.velocity) > 0.004;
    if (stillMoving) {
      invalidate();
    }
  });

  return (
    <>
      <color attach="background" args={['#17232D']} />
      <fog attach="fog" args={['#17232D', 11, 25]} />

      <hemisphereLight args={['#dfe8f0', '#202d38', 0.78]} />
      <directionalLight position={[4.5, 6.4, 4.5]} intensity={1.95} color="#fff5e6" />
      <directionalLight position={[-4.5, 2.2, -3.5]} intensity={1.7} color="#35D0BE" />
      <directionalLight position={[-3.0, -1.5, 4.0]} intensity={0.85} color="#c7d2dc" />

      <Environment frames={1} resolution={isSoftwareGl ? 32 : 256}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={1.75}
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
            color="#d8e3ed"
            position={[6, -1, 3]}
            scale={[5, 3, 1]}
            target={[0, 0, 0]}
          />
        </group>
      </Environment>

      <gridHelper args={[14, 28, '#2b4454', '#1d2d3a']} position={[0, -1.7, 0]} />
      <primitive object={axisLineObj} />

      <group ref={rootRef} rotation={[0.22, -0.35, 0]}>
        <MachinedFlangeAssembly
          modelId={modelId}
          explodeProgressRef={explodeValueRef}
          anisotropy={maxAniso}
          castShadow={!isSoftwareGl}
          isSoftwareGl={isSoftwareGl}
        />
      </group>
    </>
  );
}

const EXPLODED_MODEL_IDS: HardwareModelId[] = ['model-a', 'model-b', 'model-c', 'model-d'];

export function ExplodedFlange3D({
  modelId: controlledModelId,
  onModelChange,
  reducedMotion = false,
}: {
  modelId?: HardwareModelId;
  onModelChange?: (id: HardwareModelId) => void;
  reducedMotion?: boolean;
}) {
  const [internalModelId, setInternalModelId] = useState<HardwareModelId>('model-a');
  const activeModelId = controlledModelId ?? internalModelId;
  const setModel = (id: HardwareModelId) => {
    if (onModelChange) onModelChange(id);
    else setInternalModelId(id);
    setInvalidateSignal((n) => n + 1);
  };

  const spec = HARDWARE_MODEL_SPECS[activeModelId];

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const targetProgressRef = useRef(0);
  const [explodePct, setExplodePct] = useState(0);
  const [manualOverride, setManualOverride] = useState(false);
  const [invalidateSignal, setInvalidateSignal] = useState(0);
  const [webglReady, setWebglReady] = useState(true);
  const [isSoftwareGl] = useState(() => detectSoftwareWebGL());
  const manualOverrideRef = useRef(manualOverride);
  manualOverrideRef.current = manualOverride;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top 75%',
      end: 'bottom 25%',
      scrub: true,
      onUpdate: (self) => {
        if (manualOverrideRef.current) return;
        const raw = self.progress;
        const triangle = raw <= 0.55 ? raw / 0.55 : (1 - raw) / 0.45;
        const clamped = Math.max(0, Math.min(1, triangle));
        targetProgressRef.current = clamped;
        setExplodePct(Math.round(clamped * 100));
        setInvalidateSignal((n) => n + 1);
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  const handleSliderChange = (value: number) => {
    setManualOverride(true);
    manualOverrideRef.current = true;
    const norm = value / 100;
    targetProgressRef.current = norm;
    setExplodePct(value);
    setInvalidateSignal((n) => n + 1);
  };

  const resetScrollControl = () => {
    setManualOverride(false);
    manualOverrideRef.current = false;
    targetProgressRef.current = 0;
    setExplodePct(0);
    setInvalidateSignal((n) => n + 1);
  };

  const normalized = explodePct / 100;

  return (
    <div
      ref={sectionRef}
      className="relative rounded-xl border border-[#DCE3E8] bg-[#FFFFFF] overflow-hidden"
    >
      {/* Top Bar: Model Selector for Exploded Assembly */}
      <div className="px-5 py-3 bg-[#F8FAFB] border-b border-[#DCE3E8] flex flex-wrap items-center justify-between gap-2">
        <div className="text-[11px] font-mono text-[#087E8B] font-semibold">
          {spec.code} · {spec.peripheralHoleCount} HOLES · {spec.fastenerCount} MATCHED FASTENERS
        </div>
        <div className="inline-flex flex-wrap gap-1.5">
          {EXPLODED_MODEL_IDS.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setModel(id)}
              className={`px-2.5 py-1 rounded text-[11px] font-medium border transition-colors whitespace-nowrap shrink-0 ${
                activeModelId === id
                  ? 'bg-[#087E8B] border-[#087E8B] text-white'
                  : 'bg-[#FFFFFF] border-[#DCE3E8] text-[#455563] hover:bg-[#E9EFF2]'
              }`}
            >
              {HARDWARE_MODEL_SPECS[id].shortLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-[460px] sm:h-[540px] bg-[#17232D]">
        <div
          className="absolute inset-0 precision-grid-dark pointer-events-none"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute top-3.5 left-4 z-20 flex flex-wrap items-center gap-3 text-[11px] font-mono text-[#8495A5]">
          <span className="text-[#35D0BE] font-semibold">
            3D EXPLODED ASSEMBLY · VERIFIED VS ILLUSTRATIVE LAYERS
          </span>
          <span className="hidden sm:inline tabular-nums">
            AXIAL OFFSET {explodePct}%
          </span>
        </div>

        {webglReady ? (
          <div
            data-testid="exploded-flange-canvas-container"
            data-model-id={activeModelId}
            data-fastener-count={spec.fastenerCount}
            data-explode-pct={explodePct}
            className="w-full h-full relative z-10"
            aria-label={`Scroll-controlled exploded 3D assembly for ${spec.title}`}
          >
            <Suspense fallback={null}>
              <Canvas
                frameloop="demand"
                dpr={isSoftwareGl ? 1 : [1, 2]}
                camera={{ position: [0, 2.95, 7.2], fov: 34, near: 0.1, far: 60 }}
                gl={{
                  antialias: !isSoftwareGl,
                  powerPreference: 'high-performance',
                  toneMapping: THREE.ACESFilmicToneMapping,
                  toneMappingExposure: 1.12,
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
                <ExplodedSceneContent
                  modelId={activeModelId}
                  targetProgressRef={targetProgressRef}
                  reducedMotion={reducedMotion}
                  isSoftwareGl={isSoftwareGl}
                  invalidateSignal={invalidateSignal}
                />
              </Canvas>
            </Suspense>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs font-mono text-[#8495A5]">
            3D WebGL Preview Unavailable
          </div>
        )}

        {/* Progressive Annotations Explicitly Distinguishing Verified Geometry vs Illustrative Layers */}
        <div className="pointer-events-none absolute inset-0 z-20 hidden md:block">
          {spec.callouts.map((item) => {
            const visible = normalized >= item.threshold;
            const isVerified = item.sourceClass === 'verified';
            return (
              <div
                key={item.id}
                style={{
                  top: `${item.topPct}%`,
                  opacity: visible ? 1 : 0,
                  transform: visible
                    ? 'translateX(0px)'
                    : `translateX(${item.side === 'left' ? '-10px' : '10px'})`,
                  transition:
                    'opacity 260ms ease, transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className={`absolute ${
                  item.side === 'left' ? 'left-4 text-left' : 'right-4 text-right'
                } max-w-[270px] flex items-center gap-2 ${
                  item.side === 'right' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                <div
                  className={`bg-[#17232D]/92 rounded-md px-3 py-1.5 border ${
                    isVerified ? 'border-[#35D0BE]/50' : 'border-[#E5A12A]/45'
                  }`}
                >
                  <div
                    className={`text-[9px] font-mono font-semibold tracking-wide ${
                      isVerified ? 'text-[#35D0BE]' : 'text-[#E5A12A]'
                    }`}
                  >
                    {isVerified ? 'VERIFIED FROM REFERENCE' : 'ILLUSTRATIVE ASSEMBLY LAYER'}
                  </div>
                  <div className="text-xs font-semibold text-white mt-0.5">
                    {item.label}
                  </div>
                  <div className="text-[11px] font-mono text-[#B8C2CC] mt-0.5 tabular-nums">
                    {item.spec}
                  </div>
                </div>
                <div
                  className={`w-6 h-px shrink-0 ${
                    isVerified ? 'bg-[#35D0BE]/70' : 'bg-[#E5A12A]/60'
                  }`}
                />
                <div
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    isVerified ? 'bg-[#35D0BE]' : 'bg-[#E5A12A]'
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom control dock */}
      <div className="px-5 py-4 bg-[#FFFFFF] border-t border-[#DCE3E8] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-[240px]">
          <label
            htmlFor="explode-slider"
            className="text-xs font-medium text-[#17232D] whitespace-nowrap shrink-0"
          >
            Assembly Separation
          </label>
          <input
            id="explode-slider"
            type="range"
            min={0}
            max={100}
            value={explodePct}
            onChange={(e) => handleSliderChange(Number(e.target.value))}
            className="w-full max-w-xs accent-[#087E8B] cursor-pointer"
          />
          <span className="text-xs font-mono tabular-nums text-[#087E8B] font-semibold w-10 text-right">
            {explodePct}%
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleSliderChange(explodePct > 50 ? 0 : 88)}
            className="px-3.5 py-1.5 rounded-md text-xs font-medium bg-[#087E8B] text-white hover:bg-[#066875] transition-colors whitespace-nowrap shrink-0"
          >
            {explodePct > 50 ? 'Re-form Assembly' : 'Explode Layers'}
          </button>
          {manualOverride && (
            <button
              type="button"
              onClick={resetScrollControl}
              className="px-3 py-1.5 rounded-md text-xs font-medium border border-[#DCE3E8] text-[#455563] hover:bg-[#E9EFF2] transition-colors whitespace-nowrap shrink-0"
            >
              Sync to Scroll
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
