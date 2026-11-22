import React, { useEffect, useState } from 'react';
import { BodyZoneId, ZONE_LABELS } from '../config/dietData';
import { useReveal } from '../utils/motion';

interface DietFigureProps {
  activeZonesPlanA: BodyZoneId[];
  activeZonesPlanB?: BodyZoneId[];
  isCompareMode?: boolean;
  planAName?: string;
  planBName?: string;
  className?: string;
}

export const DietFigure: React.FC<DietFigureProps> = ({
  activeZonesPlanA,
  activeZonesPlanB = [],
  isCompareMode = false,
  planAName = 'Plan A',
  planBName = 'Plan B',
  className = '',
}) => {
  const [drawn, setDrawn] = useState(false);
  const { ref: figureRevealRef, revealed: outlineRevealed } = useReveal<HTMLDivElement>({
    threshold: 0.15,
  });

  useEffect(() => {
    // Check prefers-reduced-motion
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDrawn(true);
      return;
    }

    // Trigger line drawing animation
    setDrawn(false);
    const timer = setTimeout(() => {
      setDrawn(true);
    }, 50);

    return () => clearTimeout(timer);
  }, [activeZonesPlanA, activeZonesPlanB, isCompareMode]);

  // Color tokens
  const ACCENT_COLOR = 'var(--accent)';
  const ACCENT_FILL = 'var(--accent-tint)';
  const SAGE_COLOR = 'var(--secondary)';
  const SAGE_FILL = 'var(--secondary-tint)';
  const SHARED_FILL = 'var(--shared-tint)';
  const INACTIVE_STROKE = 'var(--line)';

  // Zone status evaluation
  const getZoneStatus = (zoneId: BodyZoneId) => {
    const inA = activeZonesPlanA.includes(zoneId);
    const inB = isCompareMode && activeZonesPlanB.includes(zoneId);

    if (inA && inB) return 'shared';
    if (inA) return 'planA';
    if (inB) return 'planB';
    return 'inactive';
  };

  // Coordinates from the plate (x: 58, y: 225) to each zone center
  const zoneCoords: Record<BodyZoneId, { x: number; y: number }> = {
    scalp: { x: 180, y: 44 },
    thyroid: { x: 180, y: 97 },
    heart: { x: 194, y: 158 },
    liver: { x: 168, y: 195 },
    gut: { x: 180, y: 236 },
    blood: { x: 180, y: 172 },
    bones: { x: 180, y: 270 },
    skin: { x: 218, y: 140 },
  };

  const plateOrigin = { x: 58, y: 225 };

  // Generate connection paths from plate to active zones
  const activeZoneList: BodyZoneId[] = Array.from(
    new Set([...activeZonesPlanA, ...(isCompareMode ? activeZonesPlanB : [])])
  );

  return (
    <div ref={figureRevealRef} className={`flex flex-col items-center ${className}`}>
      {/* SVG Canvas - Shape size & proportion NEVER change */}
      <div className="w-full flex justify-center py-2">
        <svg
          viewBox="0 0 320 520"
          className="w-full max-w-[320px] max-h-[360px] lg:max-h-[500px] h-auto overflow-visible select-none"
          role="img"
          aria-label="Diagram of body zones supported by diet plans"
        >
          <defs>
            <style>
              {`
                .zone-trans {
                  transition: fill 400ms ease-out, stroke 400ms ease-out, stroke-width 400ms ease-out;
                }
                .wire-path {
                  transition: stroke-dashoffset 600ms cubic-bezier(0.16, 1, 0.3, 1), opacity 400ms ease-out;
                }
                .figure-outline-draw {
                  transition: stroke-dashoffset 1400ms cubic-bezier(0.22, 1, 0.36, 1), fill 400ms ease-out, stroke 400ms ease-out, stroke-width 400ms ease-out;
                }
                @media (prefers-reduced-motion: reduce) {
                  .figure-outline-draw, .wire-path, .zone-trans {
                    transition: none !important;
                  }
                }
              `}
            </style>
          </defs>

          {/* ========================================================
              PLATE AND FORK (BESIDE THE FIGURE)
             ======================================================== */}
          <g id="diet-plate" aria-hidden="true">
            {/* Outer plate rim */}
            <circle
              cx="38"
              cy="225"
              r="22"
              fill="var(--field)"
              stroke="var(--ink-soft)"
              strokeWidth="1.25"
            />
            {/* Inner rim */}
            <circle
              cx="38"
              cy="225"
              r="15"
              fill="none"
              stroke="var(--line)"
              strokeWidth="0.75"
            />
            {/* Center dot */}
            <circle cx="38" cy="225" r="2.5" fill="var(--accent)" />

            {/* Fork beside plate */}
            <g transform="translate(64, 210)">
              {/* Handle */}
              <line
                x1="0"
                y1="30"
                x2="0"
                y2="12"
                stroke="var(--ink-soft)"
                strokeWidth="1"
                strokeLinecap="round"
              />
              {/* Neck & Head */}
              <path
                d="M -3,12 C -3,7 3,7 3,12"
                fill="none"
                stroke="var(--ink-soft)"
                strokeWidth="1"
              />
              {/* 3 Prongs */}
              <line x1="-3" y1="7" x2="-3" y2="0" stroke="var(--ink-soft)" strokeWidth="1" />
              <line x1="0" y1="7" x2="0" y2="0" stroke="var(--ink-soft)" strokeWidth="1" />
              <line x1="3" y1="7" x2="3" y2="0" stroke="var(--ink-soft)" strokeWidth="1" />
            </g>
          </g>

          {/* ========================================================
              CONNECTING LINES (DRAWN FROM PLATE TO ACTIVE ZONES)
             ======================================================== */}
          <g id="plate-connectors" aria-hidden="true">
            {activeZoneList.map((zId) => {
              const target = zoneCoords[zId];
              const status = getZoneStatus(zId);
              const strokeColor =
                status === 'planB'
                  ? SAGE_COLOR
                  : ACCENT_COLOR;

              // Smooth curve from plate to zone
              const midX = (plateOrigin.x + target.x) / 2;
              const pathData = `M ${plateOrigin.x},${plateOrigin.y} Q ${midX},${target.y} ${target.x},${target.y}`;

              return (
                <path
                  key={`wire-${zId}`}
                  d={pathData}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="1.2"
                  strokeDasharray="300"
                  strokeDashoffset={drawn ? '0' : '300'}
                  className="wire-path"
                  opacity={drawn ? 0.75 : 0}
                />
              );
            })}
          </g>

          {/* ========================================================
              BODY SILHOUETTE (NEUTRAL, GENDERLESS, CALM LINE ART)
              ZONE: SKIN (Whole body outline)
             ======================================================== */}
          {(() => {
            const skinStatus = getZoneStatus('skin');
            const isSkinActive = skinStatus !== 'inactive';
            const skinStroke =
              skinStatus === 'planB'
                ? SAGE_COLOR
                : isSkinActive
                ? ACCENT_COLOR
                : INACTIVE_STROKE;
            const skinFill =
              skinStatus === 'shared'
                ? SHARED_FILL
                : skinStatus === 'planA'
                ? ACCENT_FILL
                : skinStatus === 'planB'
                ? SAGE_FILL
                : 'none';
            const skinStrokeWidth = isSkinActive ? 1.5 : 1;

            return (
              <g
                id="skin"
                className="zone-trans"
                aria-label={`Skin (outer barrier): ${isSkinActive ? 'active' : 'inactive'}`}
              >
                {/* Dual stroke for shared status */}
                {skinStatus === 'shared' && (
                  <path
                    d="
                      M 180,24
                      C 194,24 204,35 204,52
                      C 204,68 195,80 188,84
                      L 188,98
                      C 200,102 218,107 228,114
                      C 232,118 235,140 236,170
                      L 238,220
                      L 242,265
                      C 242,275 239,285 236,290
                      C 234,293 230,290 228,285
                      L 225,250
                      L 222,200
                      C 220,185 218,175 214,165
                      C 214,195 212,230 212,260
                      C 212,280 208,340 205,380
                      L 200,440
                      L 196,485
                      L 204,492
                      L 192,492
                      L 188,485
                      L 186,430
                      L 184,370
                      L 181,305
                      L 180,305
                      L 179,305
                      L 176,370
                      L 174,430
                      L 172,485
                      L 168,492
                      L 156,492
                      L 164,485
                      L 160,440
                      L 155,380
                      C 152,340 148,280 148,260
                      C 148,230 146,195 146,165
                      C 142,175 140,185 138,200
                      L 135,250
                      L 132,285
                      C 130,290 126,293 124,290
                      C 121,285 118,275 118,265
                      L 122,220
                      L 124,170
                      C 125,140 128,118 132,114
                      C 142,107 160,102 172,98
                      L 172,84
                      C 165,80 156,68 156,52
                      C 156,35 166,24 180,24
                      Z
                    "
                    fill="none"
                    stroke={SAGE_COLOR}
                    strokeWidth="3.5"
                    strokeDasharray="4 4"
                    className="zone-trans"
                  />
                )}

                {/* Primary full body outline */}
                <path
                  d="
                    M 180,24
                    C 194,24 204,35 204,52
                    C 204,68 195,80 188,84
                    L 188,98
                    C 200,102 218,107 228,114
                    C 232,118 235,140 236,170
                    L 238,220
                    L 242,265
                    C 242,275 239,285 236,290
                    C 234,293 230,290 228,285
                    L 225,250
                    L 222,200
                    C 220,185 218,175 214,165
                    C 214,195 212,230 212,260
                    C 212,280 208,340 205,380
                    L 200,440
                    L 196,485
                    L 204,492
                    L 192,492
                    L 188,485
                    L 186,430
                    L 184,370
                    L 181,305
                    L 180,305
                    L 179,305
                    L 176,370
                    L 174,430
                    L 172,485
                    L 168,492
                    L 156,492
                    L 164,485
                    L 160,440
                    L 155,380
                    C 152,340 148,280 148,260
                    C 148,230 146,195 146,165
                    C 142,175 140,185 138,200
                    L 135,250
                    L 132,285
                    C 130,290 126,293 124,290
                    C 121,285 118,275 118,265
                    L 122,220
                    L 124,170
                    C 125,140 128,118 132,114
                    C 142,107 160,102 172,98
                    L 172,84
                    C 165,80 156,68 156,52
                    C 156,35 166,24 180,24
                    Z
                  "
                  fill={skinFill}
                  stroke={skinStroke}
                  strokeWidth={skinStrokeWidth}
                  strokeDasharray={1950}
                  strokeDashoffset={outlineRevealed ? 0 : 1950}
                  className="figure-outline-draw"
                />
              </g>
            );
          })()}

          {/* ========================================================
              ZONE: SCALP (Hair roots and crown)
             ======================================================== */}
          {(() => {
            const status = getZoneStatus('scalp');
            const isActive = status !== 'inactive';
            const stroke =
              status === 'planB'
                ? SAGE_COLOR
                : isActive
                ? ACCENT_COLOR
                : INACTIVE_STROKE;
            const fill =
              status === 'shared'
                ? SHARED_FILL
                : status === 'planA'
                ? ACCENT_FILL
                : status === 'planB'
                ? SAGE_FILL
                : 'none';
            const strokeWidth = isActive ? 1.5 : 1;

            return (
              <g
                id="scalp"
                className="zone-trans"
                aria-label={`Scalp and hair roots: ${isActive ? 'active' : 'inactive'}`}
              >
                {status === 'shared' && (
                  <path
                    d="M 160,46 C 160,28 200,28 200,46 C 190,40 170,40 160,46 Z"
                    fill="none"
                    stroke={SAGE_COLOR}
                    strokeWidth="3.5"
                    strokeDasharray="3 3"
                    className="zone-trans"
                  />
                )}
                <path
                  d="M 160,46 C 160,28 200,28 200,46 C 190,40 170,40 160,46 Z"
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  className="zone-trans"
                />
                {/* Subtle follicle root ticks */}
                <line x1="172" y1="36" x2="172" y2="40" stroke={stroke} strokeWidth="0.8" />
                <line x1="180" y1="33" x2="180" y2="38" stroke={stroke} strokeWidth="0.8" />
                <line x1="188" y1="36" x2="188" y2="40" stroke={stroke} strokeWidth="0.8" />
              </g>
            );
          })()}

          {/* ========================================================
              ZONE: THYROID (Neck gland)
             ======================================================== */}
          {(() => {
            const status = getZoneStatus('thyroid');
            const isActive = status !== 'inactive';
            const stroke =
              status === 'planB'
                ? SAGE_COLOR
                : isActive
                ? ACCENT_COLOR
                : INACTIVE_STROKE;
            const fill =
              status === 'shared'
                ? SHARED_FILL
                : status === 'planA'
                ? ACCENT_FILL
                : status === 'planB'
                ? SAGE_FILL
                : 'none';
            const strokeWidth = isActive ? 1.5 : 1;

            return (
              <g
                id="thyroid"
                className="zone-trans"
                aria-label={`Thyroid: ${isActive ? 'active' : 'inactive'}`}
              >
                {status === 'shared' && (
                  <path
                    d="M 175,91 C 170,89 167,93 168,98 C 169,103 176,102 180,99 C 184,102 191,103 192,98 C 193,93 190,89 185,91 C 182,93 178,93 175,91 Z"
                    fill="none"
                    stroke={SAGE_COLOR}
                    strokeWidth="3.5"
                    strokeDasharray="3 3"
                    className="zone-trans"
                  />
                )}
                <path
                  d="M 175,91 C 170,89 167,93 168,98 C 169,103 176,102 180,99 C 184,102 191,103 192,98 C 193,93 190,89 185,91 C 182,93 178,93 175,91 Z"
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  className="zone-trans"
                />
              </g>
            );
          })()}

          {/* ========================================================
              ZONE: BONES (Spine & Joint contours)
             ======================================================== */}
          {(() => {
            const status = getZoneStatus('bones');
            const isActive = status !== 'inactive';
            const stroke =
              status === 'planB'
                ? SAGE_COLOR
                : isActive
                ? ACCENT_COLOR
                : INACTIVE_STROKE;
            const strokeWidth = isActive ? 1.5 : 0.8;

            return (
              <g
                id="bones"
                className="zone-trans"
                aria-label={`Bones and joints: ${isActive ? 'active' : 'inactive'}`}
              >
                {/* Spine segment line */}
                <line
                  x1="180"
                  y1="108"
                  x2="180"
                  y2="265"
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeDasharray="2.5 3.5"
                  className="zone-trans"
                />
                {/* Shoulder joints */}
                <circle cx="140" cy="118" r="3.5" fill="none" stroke={stroke} strokeWidth={strokeWidth} />
                <circle cx="220" cy="118" r="3.5" fill="none" stroke={stroke} strokeWidth={strokeWidth} />
                {/* Elbows */}
                <circle cx="132" cy="190" r="3" fill="none" stroke={stroke} strokeWidth={strokeWidth} />
                <circle cx="228" cy="190" r="3" fill="none" stroke={stroke} strokeWidth={strokeWidth} />
                {/* Hip joints */}
                <circle cx="162" cy="275" r="4" fill="none" stroke={stroke} strokeWidth={strokeWidth} />
                <circle cx="198" cy="275" r="4" fill="none" stroke={stroke} strokeWidth={strokeWidth} />
                {/* Knee joints */}
                <circle cx="168" cy="378" r="3.5" fill="none" stroke={stroke} strokeWidth={strokeWidth} />
                <circle cx="192" cy="378" r="3.5" fill="none" stroke={stroke} strokeWidth={strokeWidth} />
                {/* Ankle joints */}
                <circle cx="170" cy="478" r="3" fill="none" stroke={stroke} strokeWidth={strokeWidth} />
                <circle cx="190" cy="478" r="3" fill="none" stroke={stroke} strokeWidth={strokeWidth} />
              </g>
            );
          })()}

          {/* ========================================================
              ZONE: BLOOD (Vessel lines through torso and limbs)
             ======================================================== */}
          {(() => {
            const status = getZoneStatus('blood');
            const isActive = status !== 'inactive';
            const stroke =
              status === 'planB'
                ? SAGE_COLOR
                : isActive
                ? ACCENT_COLOR
                : INACTIVE_STROKE;
            const strokeWidth = isActive ? 1.5 : 0.75;

            return (
              <g
                id="blood"
                className="zone-trans"
                aria-label={`Blood and iron transport: ${isActive ? 'active' : 'inactive'}`}
              >
                {/* Central main aorta & cava */}
                <path
                  d="M 183,120 L 183,275"
                  fill="none"
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  className="zone-trans"
                />
                {/* Arm vessels */}
                <path
                  d="M 183,128 C 160,135 140,150 134,195 L 126,270"
                  fill="none"
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  className="zone-trans"
                />
                <path
                  d="M 183,128 C 206,135 226,150 232,195 L 240,270"
                  fill="none"
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  className="zone-trans"
                />
                {/* Leg vessels */}
                <path
                  d="M 183,275 C 174,300 170,360 169,470"
                  fill="none"
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  className="zone-trans"
                />
                <path
                  d="M 183,275 C 192,300 196,360 197,470"
                  fill="none"
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  className="zone-trans"
                />
              </g>
            );
          })()}

          {/* ========================================================
              ZONE: HEART (Left upper chest)
             ======================================================== */}
          {(() => {
            const status = getZoneStatus('heart');
            const isActive = status !== 'inactive';
            const stroke =
              status === 'planB'
                ? SAGE_COLOR
                : isActive
                ? ACCENT_COLOR
                : INACTIVE_STROKE;
            const fill =
              status === 'shared'
                ? SHARED_FILL
                : status === 'planA'
                ? ACCENT_FILL
                : status === 'planB'
                ? SAGE_FILL
                : 'none';
            const strokeWidth = isActive ? 1.5 : 1;

            return (
              <g
                id="heart"
                className="zone-trans"
                aria-label={`Heart and circulation: ${isActive ? 'active' : 'inactive'}`}
              >
                {status === 'shared' && (
                  <path
                    d="M 188,148 C 182,148 180,154 182,160 C 185,167 194,172 195,172 C 196,172 205,167 208,160 C 210,154 208,148 202,148 C 198,148 196,151 195,153 C 194,151 192,148 188,148 Z"
                    fill="none"
                    stroke={SAGE_COLOR}
                    strokeWidth="3.5"
                    strokeDasharray="3 3"
                    className="zone-trans"
                  />
                )}
                <path
                  d="M 188,148 C 182,148 180,154 182,160 C 185,167 194,172 195,172 C 196,172 205,167 208,160 C 210,154 208,148 202,148 C 198,148 196,151 195,153 C 194,151 192,148 188,148 Z"
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  className="zone-trans"
                />
              </g>
            );
          })()}

          {/* ========================================================
              ZONE: LIVER (Right upper abdomen)
             ======================================================== */}
          {(() => {
            const status = getZoneStatus('liver');
            const isActive = status !== 'inactive';
            const stroke =
              status === 'planB'
                ? SAGE_COLOR
                : isActive
                ? ACCENT_COLOR
                : INACTIVE_STROKE;
            const fill =
              status === 'shared'
                ? SHARED_FILL
                : status === 'planA'
                ? ACCENT_FILL
                : status === 'planB'
                ? SAGE_FILL
                : 'none';
            const strokeWidth = isActive ? 1.5 : 1;

            return (
              <g
                id="liver"
                className="zone-trans"
                aria-label={`Liver metabolism: ${isActive ? 'active' : 'inactive'}`}
              >
                {status === 'shared' && (
                  <path
                    d="M 158,190 C 160,183 180,183 186,188 C 188,196 182,206 172,207 C 164,207 157,200 158,190 Z"
                    fill="none"
                    stroke={SAGE_COLOR}
                    strokeWidth="3.5"
                    strokeDasharray="3 3"
                    className="zone-trans"
                  />
                )}
                <path
                  d="M 158,190 C 160,183 180,183 186,188 C 188,196 182,206 172,207 C 164,207 157,200 158,190 Z"
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  className="zone-trans"
                />
              </g>
            );
          })()}

          {/* ========================================================
              ZONE: GUT (Lower central abdomen)
             ======================================================== */}
          {(() => {
            const status = getZoneStatus('gut');
            const isActive = status !== 'inactive';
            const stroke =
              status === 'planB'
                ? SAGE_COLOR
                : isActive
                ? ACCENT_COLOR
                : INACTIVE_STROKE;
            const fill =
              status === 'shared'
                ? SHARED_FILL
                : status === 'planA'
                ? ACCENT_FILL
                : status === 'planB'
                ? SAGE_FILL
                : 'none';
            const strokeWidth = isActive ? 1.5 : 1;

            return (
              <g
                id="gut"
                className="zone-trans"
                aria-label={`Gut and digestion: ${isActive ? 'active' : 'inactive'}`}
              >
                {status === 'shared' && (
                  <path
                    d="
                      M 166,224
                      C 174,216 186,216 194,224
                      C 200,230 196,240 188,242
                      C 176,244 172,250 174,258
                      C 176,262 184,264 190,262
                      C 192,261 194,258 194,254
                      C 194,248 184,248 178,244
                      C 172,240 172,230 180,226
                      C 184,224 190,224 194,226
                    "
                    fill="none"
                    stroke={SAGE_COLOR}
                    strokeWidth="3.5"
                    strokeDasharray="3 3"
                    className="zone-trans"
                  />
                )}
                {/* Fill patch for gut */}
                <rect
                  x="166"
                  y="220"
                  width="28"
                  height="42"
                  rx="6"
                  fill={fill}
                  stroke="none"
                  className="zone-trans"
                />
                {/* Calm loop intestinal contour */}
                <path
                  d="
                    M 168,225
                    C 175,220 185,220 192,225
                    C 198,230 196,238 188,240
                    C 178,242 174,248 176,254
                    C 178,258 184,260 190,258
                  "
                  fill="none"
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  className="zone-trans"
                />
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Caption under the figure */}
      <p className="text-[12px] text-[var(--ink-soft)] text-center max-w-xs mt-3 leading-relaxed">
        Highlighted areas show where a plan can support your health. It does not show results.
      </p>

      {/* Legend in compare mode */}
      {isCompareMode && (
        <div className="mt-4 p-3 bg-[var(--field)] border border-[var(--line)] rounded-xl text-xs space-y-2 w-full max-w-xs">
          <div className="font-semibold text-[var(--ink)] uppercase tracking-wider text-[10px] pb-1 border-b border-[var(--line)]">
            Comparison Legend
          </div>
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-sm border shrink-0"
              style={{
                backgroundColor: ACCENT_FILL,
                borderColor: ACCENT_COLOR,
                borderWidth: '1.5px',
              }}
            />
            <span className="text-[var(--ink)] truncate font-medium">{planAName}</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-sm border shrink-0"
              style={{
                backgroundColor: SAGE_FILL,
                borderColor: SAGE_COLOR,
                borderWidth: '1.5px',
              }}
            />
            <span className="text-[var(--ink)] truncate font-medium">{planBName}</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-sm border shrink-0"
              style={{
                backgroundColor: SHARED_FILL,
                borderColor: ACCENT_COLOR,
                borderWidth: '1.5px',
                outline: `1px dashed ${SAGE_COLOR}`,
              }}
            />
            <span className="text-[var(--ink-soft)]">Supported by both plans</span>
          </div>
        </div>
      )}
    </div>
  );
};
