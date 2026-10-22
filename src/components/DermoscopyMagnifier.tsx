import React, { useState, useRef, useEffect } from 'react';

/**
 * Hero macro photo slot option.
 * If provided with an image URL, this macro photo is used as the base layer
 * with the magnifier overlay on top. If left empty (""), the organic SVG skin
 * and hair texture is rendered automatically.
 */
export const HERO_IMAGE_SRC = "";

export const DermoscopyMagnifier: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lensPos, setLensPos] = useState({ x: 50, y: 50 }); // percentages
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Check device type and motion preference
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(motionQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || ('ontouchstart' in window));
    };

    checkMobile();
    motionQuery.addEventListener('change', handleMotionChange);
    window.addEventListener('resize', checkMobile);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Desktop: mouse move listener to position lens smoothly
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || isMobile) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setLensPos({
      x: Math.max(12, Math.min(88, x)),
      y: Math.max(15, Math.min(85, y)),
    });
  };

  // Mobile / idle: gentle, slow organic drift (disabled if prefers-reduced-motion is active)
  useEffect(() => {
    if (reducedMotion) return;
    if (!isMobile && isHovered) return;

    let angle = 0;
    const interval = setInterval(() => {
      angle += 0.012;
      const x = 50 + Math.cos(angle) * 22 + Math.sin(angle * 1.4) * 8;
      const y = 50 + Math.sin(angle * 1.1) * 18;
      setLensPos({ x, y });
    }, 40);

    return () => clearInterval(interval);
  }, [isMobile, isHovered, reducedMotion]);

  const lensRadius = isMobile ? 85 : 120;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full h-[380px] sm:h-[460px] lg:h-[500px] bg-[#E7DECF] border border-[#CFC4B5] overflow-hidden select-none cursor-crosshair rounded-xl"
      aria-label="Magnification view showing skin and hair up close"
    >
      {/* 1. LAYER ONE: Normal Outer Surface (distinct oat/sand fill #E7DECF) */}
      <div className="absolute inset-0 bg-[#E7DECF]">
        {HERO_IMAGE_SRC ? (
          <img
            src={HERO_IMAGE_SRC}
            alt="Skin and hair close view"
            className="w-full h-full object-cover"
          />
        ) : (
          <svg
            className="absolute inset-0 w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <defs>
              {/* Fine wavy skin grain lines and tiny pores in warm brown (35% opacity) */}
              <pattern
                id="skin-grain-outer"
                width="36"
                height="36"
                patternUnits="userSpaceOnUse"
              >
                {/* Wavy grain lines */}
                <path
                  d="M 0,9 Q 9,4 18,9 T 36,9 M 0,27 Q 9,22 18,27 T 36,27"
                  fill="none"
                  stroke="#685544"
                  strokeWidth="0.8"
                  opacity="0.35"
                />
                <path
                  d="M 9,0 Q 14,9 9,18 T 9,36 M 27,0 Q 32,9 27,18 T 27,36"
                  fill="none"
                  stroke="#685544"
                  strokeWidth="0.75"
                  opacity="0.32"
                />
                {/* Tiny scattered pores */}
                <circle cx="8" cy="8" r="1.1" fill="#685544" opacity="0.38" />
                <circle cx="26" cy="26" r="1.2" fill="#685544" opacity="0.4" />
                <circle cx="18" cy="20" r="0.8" fill="#685544" opacity="0.32" />
                <circle cx="31" cy="11" r="0.9" fill="#685544" opacity="0.35" />
              </pattern>
            </defs>

            <rect width="100%" height="100%" fill="url(#skin-grain-outer)" />

            {/* 5 to 6 fine hair strands crossing the panel in darker brown with gentle curves */}
            {/* Hair Strand 1 */}
            <path
              d="M 40,480 C 160,340 230,220 310,30"
              fill="none"
              stroke="#34261C"
              strokeWidth="1.3"
              strokeLinecap="round"
              opacity="0.55"
            />
            {/* Hair Strand 2 */}
            <path
              d="M 160,510 C 270,360 360,250 490,40"
              fill="none"
              stroke="#2E2117"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.5"
            />
            {/* Hair Strand 3 */}
            <path
              d="M 330,490 C 410,330 490,210 610,60"
              fill="none"
              stroke="#38291F"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.55"
            />
            {/* Hair Strand 4 */}
            <path
              d="M 520,495 C 590,340 680,240 790,50"
              fill="none"
              stroke="#34261C"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.48"
            />
            {/* Hair Strand 5 */}
            <path
              d="M -10,320 C 140,240 310,190 520,110"
              fill="none"
              stroke="#2E2117"
              strokeWidth="1.1"
              strokeLinecap="round"
              opacity="0.45"
            />
            {/* Hair Strand 6 */}
            <path
              d="M 720,470 C 780,310 820,200 930,40"
              fill="none"
              stroke="#34261C"
              strokeWidth="1.3"
              strokeLinecap="round"
              opacity="0.5"
            />
          </svg>
        )}

        {/* Clean, simple label */}
        <div className="absolute top-4 left-5 flex items-center gap-2 text-xs text-[#585048]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4F5D3A]"></span>
          <span>Magnified view</span>
        </div>
        <div className="absolute bottom-4 left-5 text-xs text-[#6B5F54]">
          {isMobile ? 'Viewing skin and hair under magnification' : 'Move cursor across the surface to look closer'}
        </div>
      </div>

      {/* 2. LAYER TWO: Magnified Layer under lens (scaled up 2.5x, high contrast dark ink brown 75-80%) */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          clipPath: `circle(${lensRadius}px at ${lensPos.x}% ${lensPos.y}%)`,
          backgroundColor: '#DDD2C1',
        }}
      >
        {HERO_IMAGE_SRC ? (
          <img
            src={HERO_IMAGE_SRC}
            alt="Skin and hair close view magnified"
            className="w-full h-full object-cover"
            style={{
              transform: `scale(2.5)`,
              transformOrigin: `${lensPos.x}% ${lensPos.y}%`,
            }}
          />
        ) : (
          <svg
            className="absolute inset-0 w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <defs>
              {/* Magnified skin grain: 2.5x scale (90px x 90px), sharp, dark ink brown (#1C1815) at 75% opacity */}
              <pattern
                id="skin-grain-magnified"
                width="90"
                height="90"
                patternUnits="userSpaceOnUse"
              >
                {/* Visible skin ridges */}
                <path
                  d="M 0,22.5 Q 22.5,10 45,22.5 T 90,22.5 M 0,67.5 Q 22.5,55 45,67.5 T 90,67.5"
                  fill="none"
                  stroke="#1C1815"
                  strokeWidth="1.6"
                  opacity="0.75"
                />
                <path
                  d="M 22.5,0 Q 35,22.5 22.5,45 T 22.5,90 M 67.5,0 Q 80,22.5 67.5,45 T 67.5,90"
                  fill="none"
                  stroke="#1C1815"
                  strokeWidth="1.5"
                  opacity="0.7"
                />
                {/* Secondary fine ridges */}
                <path
                  d="M 0,45 Q 22.5,35 45,45 T 90,45"
                  fill="none"
                  stroke="#1C1815"
                  strokeWidth="1.0"
                  opacity="0.5"
                />
                {/* Larger pores */}
                <circle cx="20" cy="20" r="3.2" fill="#1C1815" opacity="0.78" />
                <circle cx="65" cy="65" r="3.5" fill="#1C1815" opacity="0.8" />
                <circle cx="45" cy="50" r="2.2" fill="#1C1815" opacity="0.7" />
                <circle cx="78" cy="28" r="2.6" fill="#1C1815" opacity="0.75" />
              </pattern>
            </defs>

            <rect width="100%" height="100%" fill="url(#skin-grain-magnified)" />

            {/* 2 to 3 thick hair strands with visible follicle bulbs at the root */}
            <g opacity="0.85">
              {/* Follicle 1 & Thick Hair Strand */}
              <ellipse cx="44%" cy="50%" rx="13" ry="11" fill="#CBBFAA" stroke="#1C1815" strokeWidth="1.5" />
              <ellipse cx="44%" cy="50%" rx="6.5" ry="5.5" fill="#1C1815" />
              <path
                d="M 44% 50% C 54% 34% 64% 22% 76% 8%"
                fill="none"
                stroke="#1C1815"
                strokeWidth="3.4"
                strokeLinecap="round"
              />

              {/* Follicle 2 & Thick Hair Strand */}
              <ellipse cx="56%" cy="58%" rx="12" ry="10" fill="#CBBFAA" stroke="#1C1815" strokeWidth="1.5" />
              <ellipse cx="56%" cy="58%" rx="6" ry="5" fill="#1C1815" />
              <path
                d="M 56% 58% C 65% 44% 76% 36% 88% 22%"
                fill="none"
                stroke="#1C1815"
                strokeWidth="3.0"
                strokeLinecap="round"
              />

              {/* Strand 3 crossing across lower quadrant */}
              <path
                d="M 18% 74% C 34% 60% 50% 64% 72% 48%"
                fill="none"
                stroke="#1C1815"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </g>
          </svg>
        )}
      </div>

      {/* 3. LENS RIM: 1.5px dark ink ring, thin inner accent ring, two tiny tick marks at edges, NO soft glow shadow */}
      <div
        className="absolute pointer-events-none transition-transform duration-75"
        style={{
          left: `${lensPos.x}%`,
          top: `${lensPos.y}%`,
          width: `${lensRadius * 2}px`,
          height: `${lensRadius * 2}px`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className="w-full h-full rounded-full border-[1.5px] border-[#1C1815] relative">
          {/* Thin inner ring in accent color */}
          <div className="absolute inset-1.5 rounded-full border border-[#4F5D3A]" />

          {/* Two tiny tick marks at the edges */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-2 bg-[#1C1815]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-2 bg-[#1C1815]" />
        </div>
      </div>
    </div>
  );
};
