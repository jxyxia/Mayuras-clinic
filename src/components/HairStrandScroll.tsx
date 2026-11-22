import React, { useEffect, useState } from 'react';

export const HairStrandScroll: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // Respect prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setScrollProgress(1);
      return;
    }

    const updateScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        const progress = Math.min(1, Math.max(0, window.scrollY / scrollHeight));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  // Total path length estimation for dashoffset
  const pathLength = 1200;
  const dashOffset = pathLength * (1 - scrollProgress);

  return (
    <div
      className="hidden lg:block absolute left-8 top-32 bottom-20 w-8 pointer-events-none z-10 opacity-30 select-none"
      aria-hidden="true"
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 32 1200"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft ghost background guide */}
        <path
          d="M 16,0 C 8,200 24,400 16,600 C 8,800 24,1000 16,1200"
          stroke="var(--line)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Dynamic drawn hair strand line */}
        <path
          d="M 16,0 C 8,200 24,400 16,600 C 8,800 24,1000 16,1200"
          stroke="var(--accent)"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeDasharray={pathLength}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 0.15s ease-out' }}
        />

        {/* Small microscopic bulb marker at top */}
        <circle cx="16" cy="12" r="3.5" fill="var(--accent)" opacity={scrollProgress > 0.02 ? 1 : 0.4} />
      </svg>
    </div>
  );
};
