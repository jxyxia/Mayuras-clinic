import React, { useState } from 'react';
import { CLINIC_CONFIG } from '../config/clinicData';

export const FloatingWhatsApp: React.FC = () => {
  const [hovered, setHovered] = useState(false);
  const message = encodeURIComponent(
    "Hello Dr. Mayura, I would like to inquire about a consultation at Mayura's Skin & Hair Clinic."
  );
  const waUrl = `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${message}`;

  return (
    <aside
      aria-label="Direct WhatsApp consultation inquiry"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Gentle helper pill on hover or for awareness */}
      <div
        className={`hidden sm:flex items-center gap-1.5 py-1.5 px-3 bg-[#FAF8F5] border border-[#E2DBD0] shadow-sm text-xs text-[#1C1815] transition-all duration-200 ${
          hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 pointer-events-none'
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#4F5D3A]"></span>
        <span>Chat on WhatsApp</span>
      </div>

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open WhatsApp to chat with Mayura's Skin & Hair Clinic"
        className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] text-white shadow-[0_4px_16px_rgba(37,211,102,0.25)] hover:bg-[#1EBE5D] transition-transform duration-200 hover:scale-105"
      >
        {/* WhatsApp SVG Icon */}
        <svg
          className="w-6 h-6 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.301-.15-1.782-.879-2.057-.98-.276-.1-.476-.15-.676.15s-.777.98-.952 1.18c-.176.2-.351.226-.652.075s-1.272-.469-2.423-1.496c-.896-.799-1.501-1.787-1.677-2.088-.175-.301-.019-.464.132-.614.135-.135.301-.351.452-.527.15-.175.2-.301.301-.501.1-.2.05-.376-.025-.526s-.676-1.63-.927-2.232c-.244-.588-.493-.508-.676-.517-.175-.01-.376-.01-.577-.01s-.526.075-.802.376c-.276.301-1.053 1.028-1.053 2.508s1.078 2.908 1.228 3.109c.15.2 2.122 3.24 5.14 4.544.718.31 1.279.495 1.716.634.721.229 1.378.197 1.897.119.579-.087 1.782-.727 2.033-1.43.25-.702.25-1.304.175-1.43-.075-.125-.276-.201-.577-.351zM12.04 21.75c-1.75 0-3.418-.465-4.887-1.28l-.35-.198-3.642.955.972-3.551-.228-.363a9.704 9.704 0 01-1.492-5.188c0-5.385 4.382-9.767 9.77-9.767 2.607 0 5.058 1.016 6.901 2.86 1.843 1.844 2.858 4.296 2.857 6.904-.002 5.386-4.384 9.768-9.901 9.768zm0-17.75c-4.407 0-7.992 3.585-7.992 7.982 0 1.543.44 2.992 1.212 4.225l.385.613-.574 2.097 2.149-.564.595.353a7.942 7.942 0 004.225 1.216c4.408 0 7.994-3.585 7.995-7.983 0-2.133-.831-4.139-2.34-5.649-1.509-1.51-3.515-2.34-5.65-2.34z" />
        </svg>

        {/* Pulse ping ring on load for awareness */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-20 animate-ping -z-10 pointer-events-none"></span>
      </a>
    </aside>
  );
};
