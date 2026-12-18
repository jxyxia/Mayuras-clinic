import React from 'react';
import { useReveal } from '../utils/motion';

interface SkinCrossSectionDiagramProps {
  activeLayer: string | null;
  onSelectLayer: (layer: string) => void;
}

export const SkinCrossSectionDiagram: React.FC<SkinCrossSectionDiagramProps> = ({
  activeLayer,
  onSelectLayer,
}) => {
  const { ref: diagramRef, revealed } = useReveal<HTMLDivElement>({ threshold: 0.2 });

  return (
    <div ref={diagramRef} className="py-8 px-6 bg-[var(--bg-alt)] border border-[var(--line-soft)] rounded-2xl">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-6">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl text-[var(--ink)] font-normal">
            Where treatments work
          </h2>
          <p className="text-sm text-[var(--ink-soft)] mt-1">
            Different skin and hair concerns sit at different depths. Select a layer to filter treatments.
          </p>
        </div>

        {activeLayer && (
          <button
            type="button"
            onClick={() => onSelectLayer('')}
            className="motion-link text-xs text-[var(--accent)] font-medium underline decoration-[var(--accent)] decoration-1 underline-offset-4 self-start sm:self-auto hover:text-[var(--accent-hover)] cursor-pointer"
          >
            Show all treatments
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
        {/* SVG Diagram with dedicated graphic zone and clean leader lines to separate label zone */}
        <div className="lg:col-span-7 select-none">
          <svg
            className="w-full h-auto"
            viewBox="0 0 620 280"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* ========================================================
                GRAPHIC AREA: X = 20 to X = 230 (Pure graphic, NO text inside)
               ======================================================== */}

            {/* Layer 1: Outer skin layer (Epidermis) */}
            <g
              className="cursor-pointer transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                opacity: revealed ? 1 : 0,
                transform: revealed ? 'none' : 'translate3d(0, 8px, 0)',
                transitionDelay: '0ms',
              }}
              onClick={() => onSelectLayer(activeLayer === 'epidermis' ? '' : 'epidermis')}
            >
              <rect
                x="30"
                y="20"
                width="140"
                height="55"
                fill={activeLayer === 'epidermis' ? 'var(--accent-tint)' : 'var(--field)'}
                stroke={activeLayer === 'epidermis' ? 'var(--accent)' : 'var(--line)'}
                strokeWidth={activeLayer === 'epidermis' ? 2 : 1}
              />
              <path
                d="M 30,26 Q 50,22 70,26 T 110,26 T 150,26 T 170,26"
                stroke="var(--accent)"
                strokeWidth="1"
                opacity="0.6"
              />
              <line
                x1="30"
                y1="70"
                x2="170"
                y2="70"
                stroke="var(--accent)"
                strokeWidth="0.8"
                strokeDasharray="3 2"
                opacity="0.4"
              />
            </g>

            {/* Layer 2: Deeper skin layer (Dermis) */}
            <g
              className="cursor-pointer transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                opacity: revealed ? 1 : 0,
                transform: revealed ? 'none' : 'translate3d(0, 8px, 0)',
                transitionDelay: '150ms',
              }}
              onClick={() => onSelectLayer(activeLayer === 'dermis' ? '' : 'dermis')}
            >
              <rect
                x="30"
                y="85"
                width="140"
                height="95"
                fill={activeLayer === 'dermis' ? 'var(--accent-tint)' : 'var(--field)'}
                stroke={activeLayer === 'dermis' ? 'var(--accent)' : 'var(--line)'}
                strokeWidth={activeLayer === 'dermis' ? 2 : 1}
              />
              <path
                d="M 45,115 C 75,105 105,125 135,115"
                stroke="var(--accent)"
                strokeWidth="0.75"
                opacity="0.35"
              />
              <path
                d="M 45,145 C 75,135 105,155 135,145"
                stroke="var(--accent)"
                strokeWidth="0.75"
                opacity="0.35"
              />
            </g>

            {/* Layer 3: Lower tissue (Hypodermis) */}
            <g
              className="cursor-pointer transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                opacity: revealed ? 1 : 0,
                transform: revealed ? 'none' : 'translate3d(0, 8px, 0)',
                transitionDelay: '300ms',
              }}
              onClick={() => onSelectLayer(activeLayer === 'hypodermis' ? '' : 'hypodermis')}
            >
              <rect
                x="30"
                y="190"
                width="140"
                height="65"
                fill={activeLayer === 'hypodermis' ? 'var(--accent-tint)' : 'var(--field)'}
                stroke={activeLayer === 'hypodermis' ? 'var(--accent)' : 'var(--line)'}
                strokeWidth={activeLayer === 'hypodermis' ? 2 : 1}
              />
              <circle cx="55" cy="222" r="10" stroke="var(--ink-soft)" strokeWidth="0.75" opacity="0.35" />
              <circle cx="85" cy="224" r="11" stroke="var(--ink-soft)" strokeWidth="0.75" opacity="0.35" />
              <circle cx="115" cy="220" r="9" stroke="var(--ink-soft)" strokeWidth="0.75" opacity="0.35" />
              <circle cx="142" cy="224" r="10" stroke="var(--ink-soft)" strokeWidth="0.75" opacity="0.35" />
            </g>

            {/* Hair and Root Column */}
            <g
              className="cursor-pointer transition-opacity duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                opacity: revealed ? 1 : 0,
                transitionDelay: '380ms',
              }}
              onClick={() => onSelectLayer(activeLayer === 'follicle' ? '' : 'follicle')}
            >
              <rect
                x="185"
                y="20"
                width="65"
                height="235"
                fill={activeLayer === 'follicle' ? 'var(--accent-tint)' : 'var(--field)'}
                stroke={activeLayer === 'follicle' ? 'var(--accent)' : 'var(--line)'}
                strokeWidth={activeLayer === 'follicle' ? 2 : 1}
              />
              {/* Hair strand — draws smoothly via stroke-dashoffset */}
              <path
                d="M 217,215 L 217,45 Q 217,20 225,5"
                stroke="var(--ink)"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{
                  strokeDasharray: 240,
                  strokeDashoffset: revealed ? 0 : 240,
                  transition: 'stroke-dashoffset 850ms cubic-bezier(0.22, 1, 0.36, 1) 450ms',
                }}
              />
              {/* Sheath — draws smoothly via stroke-dashoffset */}
              <path
                d="M 208,60 C 208,120 205,180 208,205 C 210,220 224,220 226,205 C 229,180 226,120 226,60"
                stroke="var(--accent)"
                strokeWidth="1"
                fill="none"
                opacity="0.7"
                style={{
                  strokeDasharray: 360,
                  strokeDashoffset: revealed ? 0 : 360,
                  transition: 'stroke-dashoffset 900ms cubic-bezier(0.22, 1, 0.36, 1) 520ms',
                }}
              />
              {/* Root bulb */}
              <circle cx="217" cy="215" r="9" fill="var(--accent)" opacity="0.25" />
              <circle cx="217" cy="217" r="4" fill="var(--accent)" />
            </g>

            {/* ========================================================
                THIN LEADER LINES (Connecting Graphic to Labels Zone)
               ======================================================== */}
            <line
              x1="170"
              y1="47"
              x2="275"
              y2="47"
              stroke="var(--accent)"
              strokeWidth="0.8"
              opacity={activeLayer === 'epidermis' ? 1 : 0.5}
            />
            <circle cx="170" cy="47" r="2" fill="var(--accent)" />

            <line
              x1="170"
              y1="132"
              x2="275"
              y2="115"
              stroke="var(--accent)"
              strokeWidth="0.8"
              opacity={activeLayer === 'dermis' ? 1 : 0.5}
            />
            <circle cx="170" cy="132" r="2" fill="var(--accent)" />

            <line
              x1="250"
              y1="180"
              x2="275"
              y2="180"
              stroke="var(--accent)"
              strokeWidth="0.8"
              opacity={activeLayer === 'follicle' ? 1 : 0.5}
            />
            <circle cx="250" cy="180" r="2" fill="var(--accent)" />

            <line
              x1="170"
              y1="222"
              x2="275"
              y2="242"
              stroke="var(--accent)"
              strokeWidth="0.8"
              opacity={activeLayer === 'hypodermis' ? 1 : 0.5}
            />
            <circle cx="170" cy="222" r="2" fill="var(--accent)" />

            {/* ========================================================
                LABEL ZONE: X = 285 onwards (Completely clear of lines)
               ======================================================== */}

            {/* Label 1: Outer layer */}
            <g
              className="cursor-pointer"
              onClick={() => onSelectLayer(activeLayer === 'epidermis' ? '' : 'epidermis')}
            >
              <text
                x="285"
                y="44"
                fill={activeLayer === 'epidermis' ? 'var(--accent)' : 'var(--ink)'}
                fontSize="13"
                fontFamily="sans-serif"
                fontWeight="600"
              >
                Outer skin layer
              </text>
              <text x="285" y="60" fill="var(--ink-soft)" fontSize="11" fontFamily="sans-serif">
                Surface pigment, sun marks, peels, fungal care
              </text>
            </g>

            {/* Label 2: Deeper layer */}
            <g
              className="cursor-pointer"
              onClick={() => onSelectLayer(activeLayer === 'dermis' ? '' : 'dermis')}
            >
              <text
                x="285"
                y="112"
                fill={activeLayer === 'dermis' ? 'var(--accent)' : 'var(--ink)'}
                fontSize="13"
                fontFamily="sans-serif"
                fontWeight="600"
              >
                Deeper skin layer
              </text>
              <text x="285" y="128" fill="var(--ink-soft)" fontSize="11" fontFamily="sans-serif">
                Acne cysts, scars, collagen care, mole checks
              </text>
            </g>

            {/* Label 3: Hair root */}
            <g
              className="cursor-pointer"
              onClick={() => onSelectLayer(activeLayer === 'follicle' ? '' : 'follicle')}
            >
              <text
                x="285"
                y="176"
                fill={activeLayer === 'follicle' ? 'var(--accent)' : 'var(--ink)'}
                fontSize="13"
                fontFamily="sans-serif"
                fontWeight="600"
              >
                Hair root and scalp
              </text>
              <text x="285" y="192" fill="var(--ink-soft)" fontSize="11" fontFamily="sans-serif">
                Hair shedding, thinning, scalp care, and PRP
              </text>
            </g>

            {/* Label 4: Lower tissue */}
            <g
              className="cursor-pointer"
              onClick={() => onSelectLayer(activeLayer === 'hypodermis' ? '' : 'hypodermis')}
            >
              <text
                x="285"
                y="238"
                fill={activeLayer === 'hypodermis' ? 'var(--accent)' : 'var(--ink)'}
                fontSize="13"
                fontFamily="sans-serif"
                fontWeight="600"
              >
                Lower tissue
              </text>
              <text x="285" y="254" fill="var(--ink-soft)" fontSize="11" fontFamily="sans-serif">
                Structural firmness and underlying skin support
              </text>
            </g>
          </svg>
        </div>

        {/* Right side: Quick selection buttons */}
        <div className="lg:col-span-5 flex flex-col gap-2">
          <span className="text-xs text-[var(--ink-soft)] font-medium mb-1">
            Filter treatments by layer:
          </span>

          {[
            { id: '', label: 'All layers', desc: 'Show all 28 clinic skin and hair treatments' },
            { id: 'epidermis', label: 'Outer skin layer', desc: 'Acne spots, peels, brightening, microdermabrasion, lasers' },
            { id: 'dermis', label: 'Deeper skin layer', desc: 'Acne scars, wrinkles, microneedling, vampire facial, tattoo removal' },
            { id: 'follicle', label: 'Hair root and scalp', desc: 'Hairfall, dandruff, alopecia areata, PRP, GFC, meso hair' },
            { id: 'hypodermis', label: 'Lower tissue', desc: 'HIFU deep tissue lifting and structural support' },
          ].map((item) => {
            const isSelected = activeLayer === item.id || (!activeLayer && item.id === '');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectLayer(item.id)}
                className={`text-left p-3 border transition-colors text-xs rounded-xl ${
                  isSelected
                    ? 'border-[var(--accent)] bg-[var(--accent-tint)] text-[var(--ink)]'
                    : 'border-[var(--line)] bg-[var(--field)] hover:bg-[var(--bg)] text-[var(--ink-soft)]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-semibold ${isSelected ? 'text-[var(--accent)]' : 'text-[var(--ink)]'}`}>
                    {item.label}
                  </span>
                  {isSelected && <span className="text-[11px] text-[var(--accent)] font-medium">Selected</span>}
                </div>
                <p className="text-xs text-[var(--ink-soft)] mt-0.5">{item.desc}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
