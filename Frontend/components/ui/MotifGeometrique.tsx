import React from 'react';

const MotifGeometrique: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full text-[#00a8ff] drop-shadow-[0_0_20px_rgba(0,168,255,0.3)] hover:scale-110 transition-transform duration-500"
      >
        {/* Outer Large Square Frame */}
        <rect
          x="40"
          y="40"
          width="320"
          height="320"
          stroke="currentColor"
          strokeWidth="4"
          className="opacity-100"
        />

        {/* Small corner squares */}
        <rect x="60" y="60" width="30" height="30" fill="currentColor" className="opacity-40" />
        <rect x="310" y="60" width="30" height="30" fill="currentColor" className="opacity-40" />
        <rect x="60" y="310" width="30" height="30" fill="currentColor" className="opacity-40" />
        <rect x="310" y="310" width="30" height="30" fill="currentColor" className="opacity-40" />

        {/* Center Static Square */}
        <rect
          x="135"
          y="135"
          width="130"
          height="130"
          stroke="currentColor"
          strokeWidth="3"
          className="opacity-100"
        />

        {/* Rotating Square 1 (Clockwise) */}
        <g className="animate-[spin_10s_linear_infinite]" style={{ transformOrigin: '200px 200px' }}>
          <rect
            x="115"
            y="115"
            width="170"
            height="170"
            stroke="currentColor"
            strokeWidth="3"
            className="opacity-80"
          />
        </g>

        {/* Rotating Square 2 (Counter-Clockwise) */}
        <g className="animate-[spin_15s_linear_infinite_reverse]" style={{ transformOrigin: '200px 200px' }}>
          <rect
            x="115"
            y="115"
            width="170"
            height="170"
            stroke="currentColor"
            strokeWidth="2"
            className="opacity-40"
            transform="rotate(45 200 200)"
          />
        </g>

        {/* Central Circle & Dot */}
        <g className="animate-pulse" style={{ transformOrigin: '200px 200px' }}>
          <circle
            cx="200"
            cy="200"
            r="45"
            stroke="currentColor"
            strokeWidth="3"
            className="opacity-100"
          />
          
          {/* CNI Logo in the center */}
          <image 
            href="/assets/images/logo/cni_logo.png" 
            x="175" 
            y="175" 
            width="50" 
            height="50" 
            className="opacity-100 drop-shadow-md"
          />
        </g>

        {/* Extra decorative pulsing circles */}
        <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="1" className="opacity-[0.05] animate-pulse" />
      </svg>
    </div>
  );
};

export default MotifGeometrique;
