import React, { useState, useRef, useEffect } from 'react';

export const DermoscopyMagnifier: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lensPos, setLensPos] = useState({ x: 50, y: 50 }); // percentages
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || ('ontouchstart' in window));
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // On desktop: mouse move listener to position lens smoothly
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

  // On mobile or when idle: gentle, slow organic drift
  useEffect(() => {
    if (!isMobile && isHovered) return;

    let angle = 0;
    const interval = setInterval(() => {
      angle += 0.015;
      const x = 50 + Math.cos(angle) * 22 + Math.sin(angle * 1.5) * 8;
      const y = 50 + Math.sin(angle * 1.2) * 18;
      setLensPos({ x, y });
    }, 40);

    return () => clearInterval(interval);
  }, [isMobile, isHovered]);

  const lensRadius = isMobile ? 85 : 120;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full h-[380px] sm:h-[460px] lg:h-[500px] bg-[#FAF8F5] border border-[#E2DBD0] overflow-hidden select-none cursor-crosshair rounded-xl shadow-xs"
      aria-label="Magnification view showing skin and hair up close"
    >
      {/* 1. LAYER ONE: Normal Surface Texture */}
      <div className="absolute inset-0 bg-[#FAF8F5]">
        <svg
          className="absolute inset-0 w-full h-full opacity-60"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="skin-macro" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 0,20 Q 10,10 20,20 T 40,20 M 20,0 Q 30,10 20,20 T 20,40"
                fill="none"
                stroke="#E2DBD0"
                strokeWidth="0.8"
              />
              <circle cx="20" cy="20" r="1.5" fill="#D3C7B6" opacity="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#skin-macro)" />
          
          <path
            d="M 50,420 C 180,300 240,180 320,40"
            fill="none"
            stroke="#84796F"
            strokeWidth="1.2"
            opacity="0.4"
          />
          <path
            d="M 380,480 C 440,320 520,220 620,80"
            fill="none"
            stroke="#84796F"
            strokeWidth="1.4"
            opacity="0.35"
          />
          <path
            d="M 120,490 C 260,340 380,260 500,140"
            fill="none"
            stroke="#585048"
            strokeWidth="1"
            opacity="0.3"
          />
          <path
            d="M 680,450 C 740,300 780,210 890,60"
            fill="none"
            stroke="#84796F"
            strokeWidth="1.1"
            opacity="0.4"
          />
        </svg>

        {/* Clean, simple label */}
        <div className="absolute top-4 left-5 flex items-center gap-2 text-xs text-[#585048]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4F5D3A]"></span>
          <span>Magnified view</span>
        </div>
        <div className="absolute bottom-4 left-5 text-xs text-[#84796F]">
          {isMobile ? 'Viewing skin and hair under magnification' : 'Move cursor across the surface to look closer'}
        </div>
      </div>

      {/* 2. LAYER TWO: Revealed Detailed Layer under lens */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          clipPath: `circle(${lensRadius}px at ${lensPos.x}% ${lensPos.y}%)`,
          backgroundColor: '#F2ECE2',
        }}
      >
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="micro-reticulum" width="20" height="20" patternUnits="userSpaceOnUse">
              <polygon
                points="10,0 20,5 20,15 10,20 0,15 0,5"
                fill="none"
                stroke="#4F5D3A"
                strokeWidth="0.75"
                opacity="0.3"
              />
              <circle cx="10" cy="10" r="1.2" fill="#4F5D3A" opacity="0.35" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#micro-reticulum)" />

          <g opacity="0.8">
            <circle cx="48%" cy="46%" r="14" fill="#E8DEC8" stroke="#4F5D3A" strokeWidth="1" />
            <circle cx="48%" cy="46%" r="6" fill="#1C1815" opacity="0.8" />
            <path
              d="M 48% 46% Q 55% 30% 68% 15%"
              fill="none"
              stroke="#1C1815"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            <circle cx="52%" cy="54%" r="12" fill="#E8DEC8" stroke="#4F5D3A" strokeWidth="1" />
            <circle cx="52%" cy="54%" r="5" fill="#1C1815" opacity="0.75" />
            <path
              d="M 52% 54% Q 62% 40% 74% 25%"
              fill="none"
              stroke="#1C1815"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>

          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#4F5D3A" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.3" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#4F5D3A" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.3" />
        </svg>
      </div>

      {/* 3. LENS RIM */}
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
        <div className="w-full h-full rounded-full border border-[#1C1815] shadow-[0_4px_20px_rgba(28,24,21,0.08)] relative">
          <div className="absolute inset-1 rounded-full border border-[#4F5D3A]/30" />
          
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-2.5 bg-[#1C1815]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-2.5 bg-[#1C1815]" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[1px] w-2.5 bg-[#1C1815]" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 h-[1px] w-2.5 bg-[#1C1815]" />
        </div>
      </div>
    </div>
  );
};
