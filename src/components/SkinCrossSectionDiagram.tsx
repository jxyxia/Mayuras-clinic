import React from 'react';

interface SkinCrossSectionDiagramProps {
  activeLayer: string | null;
  onSelectLayer: (layer: string) => void;
}

export const SkinCrossSectionDiagram: React.FC<SkinCrossSectionDiagramProps> = ({
  activeLayer,
  onSelectLayer,
}) => {
  return (
    <div className="py-8 border-y border-[#E2DBD0]">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-6">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1815] font-normal">
            Where treatments work
          </h2>
          <p className="text-sm text-[#585048] mt-1">
            Different skin and hair concerns sit at different depths. Select a layer to filter treatments.
          </p>
        </div>

        {activeLayer && (
          <button
            type="button"
            onClick={() => onSelectLayer('')}
            className="text-xs text-[#4F5D3A] font-medium underline self-start sm:self-auto hover:text-[#3E492D]"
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
              className="cursor-pointer"
              onClick={() => onSelectLayer(activeLayer === 'epidermis' ? '' : 'epidermis')}
            >
              <rect
                x="30"
                y="20"
                width="140"
                height="55"
                fill={activeLayer === 'epidermis' ? '#F0F3EC' : '#FAF8F5'}
                stroke={activeLayer === 'epidermis' ? '#4F5D3A' : '#CFC4B5'}
                strokeWidth={activeLayer === 'epidermis' ? 2 : 1}
              />
              <path
                d="M 30,26 Q 50,22 70,26 T 110,26 T 150,26 T 170,26"
                stroke="#4F5D3A"
                strokeWidth="1"
                opacity="0.6"
              />
              <line
                x1="30"
                y1="70"
                x2="170"
                y2="70"
                stroke="#4F5D3A"
                strokeWidth="0.8"
                strokeDasharray="3 2"
                opacity="0.4"
              />
            </g>

            {/* Layer 2: Deeper skin layer (Dermis) */}
            <g
              className="cursor-pointer"
              onClick={() => onSelectLayer(activeLayer === 'dermis' ? '' : 'dermis')}
            >
              <rect
                x="30"
                y="85"
                width="140"
                height="95"
                fill={activeLayer === 'dermis' ? '#F0F3EC' : '#FAF8F5'}
                stroke={activeLayer === 'dermis' ? '#4F5D3A' : '#CFC4B5'}
                strokeWidth={activeLayer === 'dermis' ? 2 : 1}
              />
              <path
                d="M 45,115 C 75,105 105,125 135,115"
                stroke="#4F5D3A"
                strokeWidth="0.75"
                opacity="0.3"
              />
              <path
                d="M 45,145 C 75,135 105,155 135,145"
                stroke="#4F5D3A"
                strokeWidth="0.75"
                opacity="0.3"
              />
            </g>

            {/* Layer 3: Lower tissue (Hypodermis) */}
            <g
              className="cursor-pointer"
              onClick={() => onSelectLayer(activeLayer === 'hypodermis' ? '' : 'hypodermis')}
            >
              <rect
                x="30"
                y="190"
                width="140"
                height="65"
                fill={activeLayer === 'hypodermis' ? '#F0F3EC' : '#FAF8F5'}
                stroke={activeLayer === 'hypodermis' ? '#4F5D3A' : '#CFC4B5'}
                strokeWidth={activeLayer === 'hypodermis' ? 2 : 1}
              />
              <circle cx="55" cy="222" r="10" stroke="#84796F" strokeWidth="0.75" opacity="0.3" />
              <circle cx="85" cy="224" r="11" stroke="#84796F" strokeWidth="0.75" opacity="0.3" />
              <circle cx="115" cy="220" r="9" stroke="#84796F" strokeWidth="0.75" opacity="0.3" />
              <circle cx="142" cy="224" r="10" stroke="#84796F" strokeWidth="0.75" opacity="0.3" />
            </g>

            {/* Hair and Root Column */}
            <g
              className="cursor-pointer"
              onClick={() => onSelectLayer(activeLayer === 'follicle' ? '' : 'follicle')}
            >
              <rect
                x="185"
                y="20"
                width="65"
                height="235"
                fill={activeLayer === 'follicle' ? '#F0F3EC' : '#FAF8F5'}
                stroke={activeLayer === 'follicle' ? '#4F5D3A' : '#CFC4B5'}
                strokeWidth={activeLayer === 'follicle' ? 2 : 1}
              />
              {/* Hair strand */}
              <path
                d="M 217,215 L 217,45 Q 217,20 225,5"
                stroke="#1C1815"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Sheath */}
              <path
                d="M 208,60 C 208,120 205,180 208,205 C 210,220 224,220 226,205 C 229,180 226,120 226,60"
                stroke="#4F5D3A"
                strokeWidth="1"
                fill="none"
                opacity="0.7"
              />
              {/* Root bulb */}
              <circle cx="217" cy="215" r="9" fill="#4F5D3A" opacity="0.25" />
              <circle cx="217" cy="217" r="4" fill="#4F5D3A" />
            </g>

            {/* ========================================================
                THIN LEADER LINES (Connecting Graphic to Labels Zone)
               ======================================================== */}
            {/* Leader 1: to Outer skin layer */}
            <line
              x1="170"
              y1="47"
              x2="275"
              y2="47"
              stroke="#4F5D3A"
              strokeWidth="0.8"
              opacity={activeLayer === 'epidermis' ? 1 : 0.5}
            />
            <circle cx="170" cy="47" r="2" fill="#4F5D3A" />

            {/* Leader 2: to Deeper skin layer */}
            <line
              x1="170"
              y1="132"
              x2="275"
              y2="115"
              stroke="#4F5D3A"
              strokeWidth="0.8"
              opacity={activeLayer === 'dermis' ? 1 : 0.5}
            />
            <circle cx="170" cy="132" r="2" fill="#4F5D3A" />

            {/* Leader 3: to Hair root */}
            <line
              x1="250"
              y1="180"
              x2="275"
              y2="180"
              stroke="#4F5D3A"
              strokeWidth="0.8"
              opacity={activeLayer === 'follicle' ? 1 : 0.5}
            />
            <circle cx="250" cy="180" r="2" fill="#4F5D3A" />

            {/* Leader 4: to Lower tissue */}
            <line
              x1="170"
              y1="222"
              x2="275"
              y2="242"
              stroke="#4F5D3A"
              strokeWidth="0.8"
              opacity={activeLayer === 'hypodermis' ? 1 : 0.5}
            />
            <circle cx="170" cy="222" r="2" fill="#4F5D3A" />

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
                fill={activeLayer === 'epidermis' ? '#4F5D3A' : '#1C1815'}
                fontSize="13"
                fontFamily="sans-serif"
                fontWeight="600"
              >
                Outer skin layer
              </text>
              <text x="285" y="60" fill="#585048" fontSize="11" fontFamily="sans-serif">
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
                fill={activeLayer === 'dermis' ? '#4F5D3A' : '#1C1815'}
                fontSize="13"
                fontFamily="sans-serif"
                fontWeight="600"
              >
                Deeper skin layer
              </text>
              <text x="285" y="128" fill="#585048" fontSize="11" fontFamily="sans-serif">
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
                fill={activeLayer === 'follicle' ? '#4F5D3A' : '#1C1815'}
                fontSize="13"
                fontFamily="sans-serif"
                fontWeight="600"
              >
                Hair root and scalp
              </text>
              <text x="285" y="192" fill="#585048" fontSize="11" fontFamily="sans-serif">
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
                fill={activeLayer === 'hypodermis' ? '#4F5D3A' : '#1C1815'}
                fontSize="13"
                fontFamily="sans-serif"
                fontWeight="600"
              >
                Lower tissue
              </text>
              <text x="285" y="254" fill="#585048" fontSize="11" fontFamily="sans-serif">
                Structural firmness and underlying skin support
              </text>
            </g>
          </svg>
        </div>

        {/* Right side: Quick selection pill-free buttons */}
        <div className="lg:col-span-5 flex flex-col gap-2">
          <span className="text-xs text-[#84796F] font-medium mb-1">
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
                    ? 'border-[#4F5D3A] bg-[#F0F3EC] text-[#1C1815] shadow-xs'
                    : 'border-[#E2DBD0] bg-transparent hover:bg-[#FAF8F5] text-[#585048]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-semibold ${isSelected ? 'text-[#4F5D3A]' : 'text-[#1C1815]'}`}>
                    {item.label}
                  </span>
                  {isSelected && <span className="text-[10px] text-[#4F5D3A] font-medium">Selected</span>}
                </div>
                <p className="text-[11px] text-[#84796F] mt-0.5">{item.desc}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
