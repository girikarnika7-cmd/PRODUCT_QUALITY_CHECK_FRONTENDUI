import { motion } from 'motion/react';
import type { FeatureRecord, InspectionCase } from '../types/inspection';
import { FEATURE_STATUS_STYLES } from './StatusBadge';
import { POINT_TO_POINT_SPRING } from '../lib/motion';

interface PartInspectionCanvasProps {
  inspection: InspectionCase;
  viewMode: 'original' | 'annotated' | 'overlay';
  selectedFeatureId: string | null;
  onSelectFeature?: (featureId: string) => void;
  showFeatureIds?: boolean;
  customPhotoUrl?: string | null;
}

export function PartInspectionCanvas({
  inspection,
  viewMode,
  selectedFeatureId,
  onSelectFeature,
  showFeatureIds = true,
  customPhotoUrl = null,
}: PartInspectionCanvasProps) {
  const selectedFeature: FeatureRecord | undefined =
    inspection.features.find((f) => f.id === selectedFeatureId) ??
    inspection.features[0];

  const isRound = inspection.shapeClass === 'round';
  const showAnnotations = viewMode === 'annotated' || viewMode === 'overlay';
  const showDrawingOverlay = viewMode === 'overlay';

  return (
    <div className="relative w-full aspect-[4/3] rounded-lg border border-[#DCE3E8] bg-[#17232D] overflow-hidden">
      <div
        className="absolute inset-0 precision-grid-dark pointer-events-none"
        aria-hidden="true"
      />

      {customPhotoUrl && viewMode === 'original' ? (
        <img
          src={customPhotoUrl}
          alt={inspection.partName}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain relative z-10"
        />
      ) : null}

      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid meet"
        className={`w-full h-full relative z-20 ${
          customPhotoUrl && viewMode === 'original' ? 'opacity-20 absolute inset-0' : ''
        }`}
        aria-label={`${viewMode} view of ${inspection.partName}`}
      >
        <defs>
          <radialGradient id="partCanvasMetal" cx="44%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#94A3B2" />
            <stop offset="52%" stopColor="#637280" />
            <stop offset="88%" stopColor="#465461" />
            <stop offset="100%" stopColor="#35414C" />
          </radialGradient>
          <radialGradient id="partCanvasHub" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#BCC7D2" />
            <stop offset="65%" stopColor="#6E7E8D" />
            <stop offset="100%" stopColor="#495764" />
          </radialGradient>
        </defs>

        {/* Calibration platen frame + corner datum brackets */}
        <rect
          x="66"
          y="66"
          width="868"
          height="868"
          rx="12"
          fill="none"
          stroke="#2E3F4D"
          strokeWidth="2"
        />
        <g stroke="#35D0BE" strokeWidth="2.5" opacity="0.55">
          <path d="M 66 106 L 66 66 L 106 66" fill="none" />
          <path d="M 894 66 L 934 66 L 934 106" fill="none" />
          <path d="M 66 894 L 66 934 L 106 934" fill="none" />
          <path d="M 894 934 L 934 934 L 934 894" fill="none" />
        </g>

        {/* Subtle 45° calibration axes */}
        <line x1="110" y1="500" x2="890" y2="500" stroke="#35D0BE" strokeWidth="1" opacity="0.16" />
        <line x1="500" y1="110" x2="500" y2="890" stroke="#35D0BE" strokeWidth="1" opacity="0.16" />

        {/* Physical part geometry */}
        {isRound ? (
          <g>
            <circle
              cx="500"
              cy="500"
              r="360"
              fill="url(#partCanvasMetal)"
              stroke="#DCE3E8"
              strokeWidth="4"
            />
            <circle
              cx="500"
              cy="500"
              r="335"
              fill="none"
              stroke="#8999A8"
              strokeWidth="2"
            />
            <circle
              cx="500"
              cy="500"
              r="166"
              fill="url(#partCanvasHub)"
              stroke="#9EADB9"
              strokeWidth="2.5"
            />
            <circle
              cx="500"
              cy="500"
              r="150"
              fill="none"
              stroke="#485664"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <circle
              cx="500"
              cy="500"
              r="120"
              fill="#17232D"
              stroke="#DCE3E8"
              strokeWidth="4"
            />
            {/* Keyway pocket */}
            <rect
              x="480"
              y="614"
              width="40"
              height="24"
              fill="#17232D"
              stroke="#B8C2CC"
              strokeWidth="2.5"
            />
          </g>
        ) : (
          <g>
            <rect
              x="160"
              y="220"
              width="680"
              height="560"
              rx="22"
              fill="url(#partCanvasMetal)"
              stroke="#DCE3E8"
              strokeWidth="4"
            />
            <rect
              x="180"
              y="240"
              width="640"
              height="520"
              rx="14"
              fill="none"
              stroke="#8999A8"
              strokeWidth="1.5"
            />
            <rect
              x="395"
              y="395"
              width="210"
              height="210"
              rx="10"
              fill="#17232D"
              stroke="#DCE3E8"
              strokeWidth="3"
            />
          </g>
        )}

        {/* Drawing Overlay (CAD wireframe alignment) */}
        {showDrawingOverlay && (
          <g opacity="0.9">
            {isRound ? (
              <>
                <circle
                  cx="500"
                  cy="500"
                  r="360"
                  fill="none"
                  stroke="#35D0BE"
                  strokeWidth="2.5"
                  strokeDasharray="12 8"
                />
                <circle
                  cx="500"
                  cy="500"
                  r="250"
                  fill="none"
                  stroke="#35D0BE"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <circle
                  cx="500"
                  cy="500"
                  r="120"
                  fill="none"
                  stroke="#35D0BE"
                  strokeWidth="2.5"
                />
              </>
            ) : (
              <>
                <rect
                  x="160"
                  y="220"
                  width="680"
                  height="560"
                  rx="22"
                  fill="none"
                  stroke="#35D0BE"
                  strokeWidth="2.5"
                  strokeDasharray="12 8"
                />
                <rect
                  x="395"
                  y="395"
                  width="210"
                  height="210"
                  rx="10"
                  fill="none"
                  stroke="#35D0BE"
                  strokeWidth="2"
                />
              </>
            )}
            <line x1="120" y1="500" x2="880" y2="500" stroke="#35D0BE" strokeWidth="1.2" opacity="0.55" />
            <line x1="500" y1="120" x2="500" y2="880" stroke="#35D0BE" strokeWidth="1.2" opacity="0.55" />
          </g>
        )}

        {/* Features rendered on part + interactive annotated markers */}
        {inspection.features.map((feat) => {
          const style = FEATURE_STATUS_STYLES[feat.status];
          const isSelected = feat.id === selectedFeatureId;
          const isOuter = feat.family === 'round_rim' || feat.family === 'outline';
          const isMissing = feat.status === 'MISSING';

          return (
            <g
              key={feat.id}
              onClick={() => onSelectFeature?.(feat.id)}
              className="cursor-pointer"
            >
              {/* Physical hole/cutout fill with chamfer bevel ring */}
              {!isOuter && feat.shape === 'circle' && !isMissing && (
                <>
                  <circle
                    cx={feat.center.x}
                    cy={feat.center.y}
                    r={feat.radius + 7}
                    fill="#9AA9B8"
                    opacity="0.35"
                  />
                  <circle
                    cx={feat.center.x}
                    cy={feat.center.y}
                    r={feat.radius}
                    fill="#17232D"
                    stroke="#DCE3E8"
                    strokeWidth="2.2"
                  />
                </>
              )}

              {/* Annotated outline */}
              {showAnnotations && (
                <>
                  {feat.shape === 'circle' || feat.shape === 'ring' ? (
                    <circle
                      cx={feat.center.x}
                      cy={feat.center.y}
                      r={feat.radius + (isOuter ? 6 : 4)}
                      fill="none"
                      stroke={style.color}
                      strokeWidth={isSelected ? 5 : 3}
                      strokeDasharray={
                        isMissing || feat.status === 'NOT MEASURED'
                          ? '8 6'
                          : undefined
                      }
                    />
                  ) : (
                    <rect
                      x={feat.center.x - feat.radius}
                      y={feat.center.y - feat.radius}
                      width={feat.radius * 2}
                      height={feat.radius * 2}
                      rx="6"
                      fill="none"
                      stroke={style.color}
                      strokeWidth={isSelected ? 5 : 3}
                    />
                  )}

                  {showFeatureIds && !isOuter && (() => {
                    const boxW = Math.max(58, feat.id.length * 10 + 18);
                    let badgeX = feat.center.x + feat.radius + 8;
                    let badgeY = feat.center.y - 14;
                    let leaderStart: { x: number; y: number } | null = null;

                    if (feat.id === 'BORE-1') {
                      // Center cleanly inside the dark through-bore lower quadrant
                      badgeX = feat.center.x - boxW / 2;
                      badgeY = feat.center.y + 38;
                    } else if (feat.id === 'CB-1') {
                      // Position upper-right in open flange quadrant with leader line to counterbore
                      badgeX = feat.center.x + 122;
                      badgeY = feat.center.y - 126;
                      leaderStart = {
                        x: feat.center.x + Math.round(feat.radius * 0.68),
                        y: feat.center.y - Math.round(feat.radius * 0.68),
                      };
                    } else if (feat.id === 'W1') {
                      badgeX = feat.center.x - boxW / 2;
                      badgeY = feat.center.y - 13;
                    }

                    return (
                      <g>
                        {leaderStart && (
                          <line
                            x1={leaderStart.x}
                            y1={leaderStart.y}
                            x2={badgeX}
                            y2={badgeY + 13}
                            stroke={style.color}
                            strokeWidth="1.5"
                            strokeDasharray="4 3"
                          />
                        )}
                        <rect
                          x={badgeX}
                          y={badgeY}
                          width={boxW}
                          height="26"
                          rx="4"
                          fill="#17232D"
                          stroke={style.color}
                          strokeWidth="1.5"
                        />
                        <text
                          x={badgeX + 9}
                          y={badgeY + 18}
                          fill="#FFFFFF"
                          fontSize="15"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="600"
                        >
                          {feat.id}
                        </text>
                      </g>
                    );
                  })()}
                </>
              )}
            </g>
          );
        })}

        {/* Unknown Extra Features (Red outline & marker) */}
        {showAnnotations &&
          inspection.unknownFeatures.map((unk) => (
            <g key={unk.id}>
              <circle
                cx={unk.center.x}
                cy={unk.center.y}
                r={unk.radius}
                fill="#17232D"
                stroke="#DC5454"
                strokeWidth="3.5"
              />
              <circle
                cx={unk.center.x}
                cy={unk.center.y}
                r={unk.radius + 9}
                fill="none"
                stroke="#DC5454"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <rect
                x={unk.center.x + unk.radius + 10}
                y={unk.center.y - 14}
                width="104"
                height="26"
                rx="4"
                fill="#DC5454"
              />
              <text
                x={unk.center.x + unk.radius + 18}
                y={unk.center.y + 4}
                fill="#FFFFFF"
                fontSize="14"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
              >
                {unk.id} UNK
              </text>
            </g>
          ))}

        {/* Point-to-point spring reticle locking onto the currently selected feature */}
        {selectedFeature && (
          <motion.g
            initial={false}
            animate={{
              x: selectedFeature.center.x,
              y: selectedFeature.center.y,
            }}
            transition={POINT_TO_POINT_SPRING}
            className="pointer-events-none"
          >
            <circle
              cx="0"
              cy="0"
              r={Math.min(selectedFeature.radius + 18, 385)}
              fill="none"
              stroke="#35D0BE"
              strokeWidth="2.5"
            />
            <circle
              cx="0"
              cy="0"
              r={Math.min(selectedFeature.radius + 26, 398)}
              fill="none"
              stroke="#35D0BE"
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.6"
            />
            <line x1="-26" y1="0" x2="-8" y2="0" stroke="#35D0BE" strokeWidth="2" />
            <line x1="8" y1="0" x2="26" y2="0" stroke="#35D0BE" strokeWidth="2" />
            <line x1="0" y1="-26" x2="0" y2="-8" stroke="#35D0BE" strokeWidth="2" />
            <line x1="0" y1="8" x2="0" y2="26" stroke="#35D0BE" strokeWidth="2" />
          </motion.g>
        )}

        {/* Scale bar bottom-left inside SVG */}
        <g transform="translate(88, 888)" opacity="0.8">
          <line x1="0" y1="0" x2="120" y2="0" stroke="#35D0BE" strokeWidth="2" />
          <line x1="0" y1="-6" x2="0" y2="6" stroke="#35D0BE" strokeWidth="2" />
          <line x1="60" y1="-4" x2="60" y2="4" stroke="#35D0BE" strokeWidth="1.5" />
          <line x1="120" y1="-6" x2="120" y2="6" stroke="#35D0BE" strokeWidth="2" />
          <text x="0" y="-12" fill="#DCE3E8" fontSize="14" fontFamily="JetBrains Mono, monospace">
            0 — 20 mm SCALE REF
          </text>
        </g>
      </svg>

      {/* Bottom corner metadata strip */}
      <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 z-30 flex items-center justify-between text-[11px] font-mono text-[#DCE3E8]">
        <span className="bg-[#17232D]/85 px-2 py-0.5 rounded border border-[#2E3F4D]">
          {viewMode === 'original'
            ? 'ORIGINAL PHOTOGRAPH (DEMO)'
            : viewMode === 'annotated'
              ? 'ANNOTATED INSPECTION (DEMO)'
              : 'ALIGNED DRAWING OVERLAY (DEMO)'}
        </span>
        <span className="bg-[#17232D]/85 px-2 py-0.5 rounded border border-[#2E3F4D] tabular-nums">
          {inspection.pixelSizeMm.toFixed(3)} mm/px · ±
          {inspection.baseUncertaintyMm.toFixed(3)} mm
        </span>
      </div>
    </div>
  );
}
