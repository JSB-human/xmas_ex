"use client";

import { useEffect, useRef, useState } from "react";

export interface SnowFlakeProps {
  id: number;
  left: string;
  animationDuration: string;
  opacity: number;
  size: string;
  blur: string; // Added for depth effect
}

const AuroraBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#0f0c29]">
      {/* Base Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0c29] via-[#302b63] to-[#24243e] opacity-90"></div>

      {/* Aurora Layers */}
      <div
        className="absolute top-[-20%] left-[-20%] w-[140%] h-[80%] rounded-[100%] blur-[80px] opacity-60 mix-blend-screen animate-[aurora-shift_15s_ease-in-out_infinite]"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.4) 0%, rgba(139,92,246,0) 70%)",
        }}
      ></div>

      <div
        className="absolute top-[10%] right-[-10%] w-[100%] h-[70%] rounded-[100%] blur-[90px] opacity-50 mix-blend-screen animate-[aurora-shift_20s_ease-in-out_infinite_reverse]"
        style={{
          background:
            "radial-gradient(circle, rgba(167,243,208,0.3) 0%, rgba(56,189,248,0) 70%)",
        }}
      ></div>

      <div
        className="absolute bottom-[-10%] left-[20%] w-[80%] h-[60%] rounded-[100%] blur-[100px] opacity-40 mix-blend-screen animate-[aurora-shift_12s_ease-in-out_infinite]"
        style={{
          background:
            "radial-gradient(circle, rgba(232,121,249,0.3) 0%, rgba(139,92,246,0) 70%)",
        }}
      ></div>

      {/* Floating Particles/Bokeh */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white blur-md animate-pulse"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
            opacity: Math.random() * 0.4 + 0.1,
            animationDuration: `${Math.random() * 3 + 2}s`,
          }}
        />
      ))}
    </div>
  );
};

const FlyingSanta: React.FC = () => {
  return (
    <div className="santa-container pointer-events-none">
      <svg
        viewBox="0 0 400 150"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Luxurious Ruby Red Gradient for Sleigh */}
          <linearGradient id="sleighBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#b91c1c" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </linearGradient>

          {/* Metallic Gold Gradient for Trims */}
          <linearGradient id="goldTrim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fcd34d" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>

          {/* Reindeer Fur Gradient */}
          <linearGradient id="reindeerFur" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a8a29e" />
            <stop offset="50%" stopColor="#78716c" />
            <stop offset="100%" stopColor="#57534e" />
          </linearGradient>

          {/* Magic Glow Filter */}
          <filter id="magicGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* --- Magic Dust Trail (Enhanced) --- */}
        <g transform="translate(-20, 10)">
          {[...Array(12)].map((_, i) => (
            <circle
              key={`dust-${i}`}
              cx={Math.random() * 50}
              cy={60 + Math.random() * 30}
              r={Math.random() * 2 + 0.5}
              fill="#fbbf24"
              opacity="0.8"
            >
              <animate
                attributeName="opacity"
                values="0;1;0"
                dur={`${0.5 + Math.random()}s`}
                repeatCount="indefinite"
                begin={`${Math.random()}s`}
              />
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0 0; -40 10"
                dur="1.5s"
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </g>

        {/* --- Reindeer Team (2 Reindeers for depth) --- */}
        {/* Background Reindeer (Darker, smaller) */}
        <g transform="translate(230, 40) scale(0.85)">
          <path
            d="M10 30 Q 30 15 50 30 T 80 30 L 85 50 Q 70 60 50 50 Z"
            fill="#57534e"
          />{" "}
          {/* Body */}
          <path
            d="M20 50 L 15 70 M 35 50 L 35 70 M 60 50 L 60 70 M 75 50 L 80 70"
            stroke="#44403c"
            strokeWidth="4"
            strokeLinecap="round"
          >
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0; 5 -5; 0 0"
              dur="0.5s"
              repeatCount="indefinite"
              begin="0.1s"
            />
          </path>
          <path
            d="M75 10 L 70 -5 M 85 10 L 95 -5"
            stroke="#44403c"
            strokeWidth="3"
          />{" "}
          {/* Antlers */}
          <circle cx="85" cy="25" r="10" fill="#57534e" /> {/* Head */}
        </g>

        {/* Foreground Reindeer (Rudolph) */}
        <g transform="translate(260, 50)">
          {/* Legs (Animated) */}
          <g stroke="url(#reindeerFur)" strokeWidth="5" strokeLinecap="round">
            <path d="M20 45 L 15 75">
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="-15 20 45; 15 20 45; -15 20 45"
                dur="0.6s"
                repeatCount="indefinite"
              />
            </path>
            <path d="M35 45 L 35 75">
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="10 35 45; -20 35 45; 10 35 45"
                dur="0.6s"
                repeatCount="indefinite"
              />
            </path>
            <path d="M65 45 L 65 75">
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="-20 65 45; 10 65 45; -20 65 45"
                dur="0.6s"
                repeatCount="indefinite"
              />
            </path>
            <path d="M80 45 L 85 75">
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="15 80 45; -15 80 45; 15 80 45"
                dur="0.6s"
                repeatCount="indefinite"
              />
            </path>
          </g>

          {/* Body */}
          <path
            d="M10 30 Q 30 15 55 30 T 85 30 L 90 50 Q 70 65 40 55 Z"
            fill="url(#reindeerFur)"
          />

          {/* Tail */}
          <path d="M10 30 Q 5 25 10 20 Z" fill="white" />

          {/* Neck & Head */}
          <path
            d="M80 35 Q 90 15 85 5 L 95 10 Q 100 30 90 45 Z"
            fill="url(#reindeerFur)"
          />
          <ellipse cx="92" cy="12" rx="12" ry="10" fill="url(#reindeerFur)" />

          {/* Golden Collar & Bells */}
          <path
            d="M83 38 Q 88 42 93 35"
            stroke="url(#goldTrim)"
            strokeWidth="3"
          />
          <circle cx="88" cy="42" r="2" fill="#fbbf24" />

          {/* Antlers */}
          <path
            d="M90 5 L 85 -15 M 90 5 L 80 -5 M 95 5 L 110 -15 M 100 -5 L 105 -15"
            stroke="#57534e"
            strokeWidth="2.5"
          />

          {/* Glowing Red Nose */}
          <circle
            cx="104"
            cy="14"
            r="5"
            fill="#ef4444"
            filter="url(#magicGlow)"
          >
            <animate
              attributeName="opacity"
              values="0.7;1;0.7"
              dur="1.5s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="104" cy="14" r="2" fill="#fca5a5" opacity="0.8" />
        </g>

        {/* Reins (Connecting to Sleigh) */}
        <path
          d="M180 65 Q 220 55 260 55"
          stroke="url(#goldTrim)"
          strokeWidth="1.5"
          fill="none"
          opacity="0.9"
        />

        {/* --- The Sleigh --- */}
        <g transform="translate(60, 40)">
          {/* Back Runner (Darker) */}
          <path
            d="M20 75 Q 70 85 130 65"
            stroke="#94a3b8"
            strokeWidth="3"
            fill="none"
            opacity="0.6"
          />

          {/* Main Sleigh Body */}
          <path
            d="M20 50 C 20 20, 80 20, 130 35 L 120 70 Q 70 85 20 65 Z"
            fill="url(#sleighBody)"
            stroke="#7f1d1d"
            strokeWidth="1"
          />

          {/* Ornate Gold Trim on Sleigh */}
          <path
            d="M20 50 C 20 20, 80 20, 130 35"
            fill="none"
            stroke="url(#goldTrim)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M30 55 Q 50 65 70 55 T 110 55"
            fill="none"
            stroke="url(#goldTrim)"
            strokeWidth="1.5"
            opacity="0.6"
          />

          {/* Front Scroll Detail */}
          <circle cx="130" cy="35" r="3" fill="#fbbf24" />

          {/* Sleigh Runner (Foreground) */}
          <path
            d="M10 75 C 0 65, 5 60, 15 65 L 15 80 Q 70 95 140 60"
            stroke="#cbd5e1"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          {/* Runner Supports */}
          <path
            d="M35 70 L 35 83 M 100 60 L 100 75"
            stroke="#94a3b8"
            strokeWidth="3"
          />

          {/* Gift Bag (Back) */}
          <path d="M30 40 Q 20 10 50 15 Q 80 10 70 45" fill="#15803d" />
          <path
            d="M35 25 Q 45 30 55 25"
            stroke="#fbbf24"
            strokeWidth="2"
            fill="none"
          />
          <rect
            x="50"
            y="20"
            width="15"
            height="15"
            fill="#b91c1c"
            transform="rotate(15)"
          />
          <rect
            x="50"
            y="20"
            width="15"
            height="15"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="2"
            transform="rotate(15)"
          />

          {/* --- Santa Claus --- */}
          <g transform="translate(60, 15)">
            {/* Coat/Body */}
            <path d="M10 35 Q 25 30 40 35 L 45 55 L 5 55 Z" fill="#b91c1c" />
            {/* Belt */}
            <rect x="8" y="48" width="34" height="6" fill="#1e293b" />
            <rect
              x="20"
              y="47"
              width="8"
              height="8"
              stroke="#fbbf24"
              strokeWidth="2"
              fill="none"
            />
            {/* Head/Face */}
            <circle cx="25" cy="25" r="12" fill="#ffedd5" />
            {/* Beard - Fluffy Clouds */}
            <path
              d="M13 30 Q 13 45 25 45 Q 37 45 37 30 Q 37 35 30 35 Q 20 35 13 30"
              fill="white"
            />
            {/* Mustache */}
            <path
              d="M18 30 Q 25 33 32 30"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Eyes */}
            <circle cx="21" cy="23" r="1.5" fill="#1e293b" />
            <circle cx="29" cy="23" r="1.5" fill="#1e293b" />
            {/* Hat */}
            <path d="M11 20 Q 25 -5 40 20" fill="#b91c1c" />
            <path
              d="M9 20 L 42 20"
              stroke="white"
              strokeWidth="5"
              strokeLinecap="round"
            />{" "}
            {/* Hat Trim */}
            <circle cx="40" cy="20" r="4" fill="white" /> {/* Pom pom */}
            {/* Arm Waving */}
            <g>
              <path
                d="M35 40 Q 45 30 55 25"
                stroke="#b91c1c"
                strokeWidth="6"
                strokeLinecap="round"
              >
                <animate
                  attributeName="d"
                  values="M35 40 Q 45 30 55 25; M35 40 Q 45 15 55 10; M35 40 Q 45 30 55 25"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </path>
              {/* Mitten */}
              <circle cx="55" cy="25" r="5" fill="#166534">
                <animate
                  attributeName="cy"
                  values="25; 10; 25"
                  dur="2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="cx"
                  values="55; 55; 55"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
};

const Landscape: React.FC = () => {
  return (
    <div className="absolute bottom-0 left-0 w-full h-[50vh] z-0 pointer-events-none">
      {/* Distant Foggy Mountains */}
      <svg
        className="absolute bottom-0 w-full h-full opacity-60"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="mistGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" stopOpacity="0" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          fill="url(#mistGradient)"
          d="M0,160L48,170.7C96,181,192,203,288,197.3C384,192,480,160,576,149.3C672,139,768,149,864,170.7C960,192,1056,224,1152,218.7C1248,213,1344,171,1392,149.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        />
      </svg>

      {/* Mid-Ground Snowy Hills */}
      <svg
        className="absolute bottom-0 w-full h-[70%]"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="snowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>
        <path
          fill="url(#snowGradient)"
          d="M0,224L60,213.3C120,203,240,181,360,186.7C480,192,600,224,720,229.3C840,235,960,213,1080,192C1200,171,1320,149,1380,138.7L1440,128L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
        />
      </svg>

      {/* Foreground Silhouette (Trees & Ground) */}
      <svg
        className="absolute bottom-0 w-full h-[40%]"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient
            id="foregroundGradient"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#000000" />
          </linearGradient>
        </defs>
        <path
          fill="url(#foregroundGradient)"
          d="M0,128L40,144C80,160,160,192,240,197.3C320,203,400,181,480,165.3C560,149,640,139,720,149.3C800,160,880,192,960,208C1040,224,1120,224,1200,208C1280,192,1360,160,1400,144L1440,128L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"
        />
      </svg>

      {/* Stylized Detailed Trees */}
      <div className="absolute bottom-0 w-full h-full flex justify-between items-end px-10 md:px-32 pointer-events-none z-10">
        {/* Left Tree Group */}
        <div className="relative transform scale-75 md:scale-100 origin-bottom-left">
          <svg width="150" height="250" viewBox="0 0 100 200">
            <path d="M50 0 L 80 180 L 20 180 Z" fill="#020617" />
            <path d="M50 30 L 75 180 L 25 180 Z" fill="#0f172a" opacity="0.5" />
          </svg>
        </div>

        {/* Village Lights - Tiny glowing windows in distance */}
        <div className="absolute bottom-[15%] left-[20%] w-60 h-20 opacity-70">
          <div className="absolute top-2 left-10 w-1 h-1 bg-yellow-200 rounded-full shadow-[0_0_4px_yellow] animate-pulse"></div>
          <div className="absolute top-8 left-20 w-1 h-1 bg-yellow-200 rounded-full shadow-[0_0_4px_yellow] animate-pulse delay-75"></div>
          <div className="absolute top-5 left-32 w-1.5 h-1.5 bg-orange-200 rounded-full shadow-[0_0_6px_orange] animate-pulse delay-150"></div>
          <div className="absolute top-10 left-44 w-1 h-1 bg-yellow-100 rounded-full shadow-[0_0_4px_yellow] animate-pulse delay-300"></div>
        </div>

        {/* Right Tree Group */}
        <div className="relative transform scale-90 md:scale-125 origin-bottom-right translate-x-10">
          <svg width="200" height="300" viewBox="0 0 100 200">
            <path d="M50 10 L 90 200 L 10 200 Z" fill="#020617" />
            <path d="M50 40 L 80 200 L 20 200 Z" fill="#0f172a" opacity="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
};

const Moon: React.FC = () => {
  return (
    <div className="absolute top-12 right-6 md:right-12 w-24 h-24 md:w-40 md:h-40 z-0 opacity-90">
      {/* Realistic Moon Glow */}
      <div className="absolute inset-0 rounded-full bg-[#fefce8] shadow-[0_0_50px_rgba(255,255,255,0.3)]"></div>

      {/* Moon Surface Texture (Simulated with CSS Gradients) */}
      <div className="absolute inset-0 rounded-full overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-[#e2e8f0] opacity-20 blur-md rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-1/3 h-1/3 bg-[#cbd5e1] opacity-30 blur-sm rounded-full"></div>
      </div>

      {/* Halo Effect */}
      <div className="absolute -inset-10 rounded-full bg-radial-gradient from-white/10 to-transparent blur-2xl opacity-40"></div>
    </div>
  );
};

const Snowfall: React.FC = () => {
  const [snowflakes, setSnowflakes] = useState<SnowFlakeProps[]>([]);

  useEffect(() => {
    const createSnowflakes = () => {
      const flakes: SnowFlakeProps[] = [];
      const count = 100; // Increased density for the small globe

      for (let i = 0; i < count; i++) {
        const sizeValue = Math.random() * 4 + 2;
        const isFar = sizeValue < 3;

        flakes.push({
          id: i,
          left: `${Math.random() * 100}%`,
          animationDuration: `${Math.random() * 3 + 2}s`, // Faster fall for small scale
          opacity: Math.random() * 0.7 + 0.3,
          size: `${sizeValue}px`,
          blur: isFar ? "1px" : "0px",
        });
      }
      setSnowflakes(flakes);
    };

    createSnowflakes();
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden rounded-full">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            position: "absolute",
            top: "-10px",
            left: flake.left,
            animation: `fall ${flake.animationDuration} linear infinite`,
            opacity: flake.opacity,
            width: flake.size,
            height: flake.size,
            backgroundColor: "white",
            borderRadius: "50%",
            filter: `blur(${flake.blur})`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
      <style>{`
          @keyframes fall {
            0% { transform: translateY(-20px); }
            100% { transform: translateY(120%); } /* Ensure it falls past the container */
          }
        `}</style>
    </div>
  );
};

const SnowGlobe: React.FC = () => {
  return (
    <div className="relative w-[320px] h-[320px] md:w-[450px] md:h-[450px] mx-auto globe-floating z-10 group cursor-pointer">
      {/* 1. The Glass Sphere Container */}
      <div className="absolute inset-0 rounded-full shadow-[0_0_80px_rgba(139,92,246,0.3)] bg-gradient-to-br from-white/10 to-transparent backdrop-blur-[2px] border border-white/20 overflow-hidden isolate">
        {/* 2. Internal Sky/Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1e1b4b] via-[#312e81] to-[#bfdbfe] opacity-80"></div>

        {/* 3. Internal Snow - Strictly contained within the circle */}
        <div
          className="absolute inset-0 z-0"
          style={{
            WebkitMaskImage:
              "radial-gradient(circle, black 70%, transparent 100%)",
            maskImage: "radial-gradient(circle, black 70%, transparent 100%)",
          }}
        >
          <Snowfall />
        </div>

        {/* 4. The Scene (SVG) */}
        <div className="absolute inset-0 flex items-end justify-center pb-8 md:pb-12 pointer-events-none">
          <svg viewBox="0 0 400 300" className="w-full h-full">
            <defs>
              <linearGradient
                id="iceCastle"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#e0f2fe" />
                <stop offset="50%" stopColor="#bae6fd" />
                <stop offset="100%" stopColor="#7dd3fc" />
              </linearGradient>
              <linearGradient id="goldStand" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#b45309" />
                <stop offset="30%" stopColor="#fcd34d" />
                <stop offset="70%" stopColor="#fcd34d" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* --- Ground --- */}
            <path
              d="M-50 300 L 450 300 L 450 250 Q 200 220 -50 250 Z"
              fill="white"
            />

            {/* --- The Ice Castle --- */}
            <g transform="translate(150, 140)">
              {/* Main Spire */}
              <path
                d="M50 0 L 80 120 L 20 120 Z"
                fill="url(#iceCastle)"
                opacity="0.9"
              />
              <path d="M50 0 L 50 120 L 20 120 Z" fill="#fff" opacity="0.3" />{" "}
              {/* Highlight */}
              {/* Side Spires */}
              <path
                d="M20 40 L 40 120 L 0 120 Z"
                fill="url(#iceCastle)"
                opacity="0.8"
              />
              <path
                d="M80 40 L 100 120 L 60 120 Z"
                fill="url(#iceCastle)"
                opacity="0.8"
              />
              {/* Gate */}
              <path
                d="M40 120 L 40 90 Q 50 80 60 90 L 60 120 Z"
                fill="#1e3a8a"
              />
              {/* Tiny Santa on Balcony */}
              <g transform="translate(50, 60) scale(0.6)">
                <path d="M0 0 L 10 20 L -10 20 Z" fill="#b91c1c" /> {/* Body */}
                <circle cx="0" cy="-5" r="5" fill="#ffedd5" /> {/* Head */}
                <path d="M-6 -5 L 6 -5" stroke="white" strokeWidth="4" />{" "}
                {/* Hat trim */}
                <path d="M0 -5 L 5 -15 L -5 -15 Z" fill="#b91c1c" /> {/* Hat */}
                <circle cx="5" cy="-15" r="2" fill="white" /> {/* Pom */}
                {/* Waving Arm */}
                <path
                  d="M5 5 Q 15 -5 20 0"
                  stroke="#b91c1c"
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <animate
                    attributeName="d"
                    values="M5 5 Q 15 -5 20 0; M5 5 Q 15 5 20 10; M5 5 Q 15 -5 20 0"
                    dur="1s"
                    repeatCount="indefinite"
                  />
                </path>
              </g>
            </g>

            {/* --- Trees --- */}
            <g transform="translate(80, 200)">
              <path d="M20 0 L 40 60 L 0 60 Z" fill="#0f172a" />
              <path d="M20 10 L 40 60 L 0 60 Z" fill="#fff" opacity="0.2" />
            </g>
            <g transform="translate(280, 210) scale(0.8)">
              <path d="M20 0 L 40 60 L 0 60 Z" fill="#0f172a" />
            </g>

            {/* --- Toy Train Track --- */}
            <path
              id="trainTrack"
              d="M 50 260 Q 200 290 350 260 Q 200 230 50 260"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="2"
              strokeDasharray="5,5"
              opacity="0.5"
            />

            {/* --- The Train --- */}
            <g>
              <animateMotion dur="8s" repeatCount="indefinite" rotate="auto">
                <mpath href="#trainTrack" />
              </animateMotion>
              {/* Train Engine */}
              <rect
                x="-15"
                y="-10"
                width="30"
                height="20"
                fill="#b91c1c"
                rx="2"
              />
              <rect x="5" y="-18" width="8" height="10" fill="black" />{" "}
              {/* Chimney */}
              <circle cx="-5" cy="10" r="5" fill="black" />
              <circle cx="10" cy="10" r="5" fill="black" />
              {/* Smoke Puffs */}
              <circle cx="9" cy="-25" r="3" fill="white" opacity="0.7">
                <animate
                  attributeName="cy"
                  values="-25; -40"
                  dur="1s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.7; 0"
                  dur="1s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="r"
                  values="3; 8"
                  dur="1s"
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          </svg>
        </div>

        {/* 5. Glass Reflections (Top Layer) */}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.1)_0%,transparent_60%)] pointer-events-none z-20"></div>
        <div className="absolute top-5 left-10 w-20 h-10 bg-white opacity-20 blur-xl rounded-full transform -rotate-45 pointer-events-none z-20"></div>
        <div className="absolute bottom-5 right-10 w-32 h-10 bg-[#bfdbfe] opacity-10 blur-xl rounded-full transform rotate-12 pointer-events-none z-20"></div>
      </div>

      {/* 6. The Base/Stand */}
      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-[70%] h-12 z-0">
        {/* Main Base */}
        <div className="w-full h-full rounded-b-xl bg-[url(#goldStand)] bg-gradient-to-r from-[#78350f] via-[#f59e0b] to-[#78350f] shadow-lg border-t-4 border-[#451a03]"></div>
        {/* Engraving */}
        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-[60%] h-[1px] bg-[#fcd34d] opacity-50"></div>
        {/* Plaque */}
        <div className="absolute top-3 left-1/2 transform -translate-x-1/2 bg-[#451a03] px-3 py-0.5 rounded border border-[#f59e0b]">
          <span className="text-[8px] text-[#fcd34d] font-playfair tracking-widest block text-center">
            크리스마스
          </span>
        </div>
      </div>
    </div>
  );
};

export interface ChatMessage {
  role: "user" | "model";
  text: string;
}

const ChatInterface: React.FC = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      text: "호호호 선물을 받고싶니?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setIsLoading(true);

    const santaResponse = "하하";

    setMessages((prev) => [...prev, { role: "model", text: santaResponse }]);
    setIsLoading(false);
  };

  return (
    <div className="relative z-30 w-full mx-auto p-4 max-w-2xl">
      {/* Magical Slate Container */}
      <div className="bg-[#1e1b4b]/60 backdrop-blur-xl border border-[#8b5cf6]/30 rounded-3xl shadow-[0_0_40px_rgba(139,92,246,0.2)] overflow-hidden flex flex-col h-[500px] md:h-[600px] transition-all relative">
        {/* Glowing Header */}
        <div className="bg-gradient-to-r from-[#2e1065] via-[#4c1d95] to-[#2e1065] p-4 flex items-center justify-between border-b border-[#a78bfa]/20">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#fcd34d] to-[#b45309] flex items-center justify-center shadow-lg">
              <span className="text-sm">🔮</span>
            </div>
            <div>
              <h2 className="font-playfair text-lg text-[#e9d5ff] font-bold tracking-wider italic">
                소원빌기
              </h2>
              <p className="text-[10px] text-[#a78bfa] font-serif uppercase tracking-widest">
                산타에게 소원을 빌어보세요. 들어줄지도 몰라요!
              </p>
            </div>
          </div>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-[#fcd34d] animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-[#a78bfa] animate-pulse delay-75"></div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth custom-scrollbar">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              } animate-fade-in`}
            >
              <div
                className={`max-w-[85%] px-5 py-3 rounded-2xl text-base relative shadow-md font-serif border ${
                  msg.role === "user"
                    ? "bg-gradient-to-br from-[#4c1d95] to-[#3b0764] text-white border-[#8b5cf6]/40 rounded-tr-none"
                    : "bg-[#0f172a]/60 text-[#e9d5ff] border-[#a78bfa]/20 rounded-tl-none"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-[#2e1065]/50 border border-[#a78bfa]/20 px-4 py-3 rounded-2xl rounded-tl-none shadow-inner flex items-center gap-3">
                <span className="text-xs font-playfair text-[#a78bfa] animate-pulse italic">
                  Summoning answer...
                </span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form
          onSubmit={handleSubmit}
          className="p-4 bg-[#1e1b4b]/80 border-t border-[#8b5cf6]/20"
        >
          <div className="flex gap-3 relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] rounded-xl opacity-20 blur group-hover:opacity-30 transition-opacity"></div>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="소원을 빌어보세요..."
              className="flex-1 bg-[#0f0c29]/80 text-[#e9d5ff] placeholder-[#6b7280] rounded-xl px-5 py-4 border border-[#8b5cf6]/30 focus:outline-none focus:border-[#d8b4fe]/50 transition-all font-serif relative z-10"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="relative z-10 bg-gradient-to-b from-[#8b5cf6] to-[#6d28d9] text-white rounded-xl w-14 flex items-center justify-center transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg border border-[#c4b5fd]/30"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const XmasEx3: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full bg-[#0f0c29] overflow-hidden flex flex-col items-center justify-center selection:bg-purple-500/30">
      {/* 1. Animated Aurora Background */}
      <AuroraBackground />
      <Snowfall />
      {/* 2. Main Layout Container */}
      <main className="relative z-20 container mx-auto px-4 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 min-h-screen py-10">
        {/* Left/Top: The Snow Globe */}
        <div className="flex flex-col items-center">
          <SnowGlobe />
          <Moon />

          <div className="w-[200px] h-[20px] bg-black/40 blur-xl rounded-[100%] mt-[-10px]"></div>

          <div className="mt-8 text-center hidden lg:block">
            <h1 className="font-playfair text-5xl italic text-transparent bg-clip-text bg-gradient-to-b from-[#fcd34d] to-[#b45309] drop-shadow-md">
              제목
            </h1>
            <p className="font-serif text-[#a78bfa] mt-3 tracking-widest text-sm opacity-80">
              부제목
            </p>
          </div>
        </div>

        <div className="w-full max-w-xl flex flex-col items-center">
          <div className="lg:hidden text-center mb-6">
            <h1 className="font-playfair text-4xl italic font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#fcd34d] via-[#fef3c7] to-[#b45309]">
              타이틀입니다.
            </h1>
          </div>
        </div>

        <ChatInterface />
      </main>

      {/* Footer */}
      <footer className="absolute bottom-4 w-full z-20 text-center">
        <p className="text-[#64748b] text-[10px] uppercase tracking-[0.2em] font-playfair">
          랜딩페이지3
        </p>
      </footer>
    </div>
  );
};
