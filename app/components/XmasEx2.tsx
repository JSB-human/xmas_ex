"use client";

import { useEffect, useState } from "react";

export interface SnowFlakeProps {
  id: number;
  left: string;
  animationDuration: string;
  opacity: number;
  size: string;
  blur: string; // Added for depth effect
  animationDelay: string;
}
const Snowfall: React.FC = () => {
  const [snowflakes, setSnowflakes] = useState<SnowFlakeProps[]>([]);

  useEffect(() => {
    const createSnowflakes = () => {
      const flakes: SnowFlakeProps[] = [];
      const count = 70; // Increased count

      for (let i = 0; i < count; i++) {
        const sizeValue = Math.random() * 5 + 2;
        // Smaller flakes are further away, so they are blurrier and move slower
        const isFar = sizeValue < 4;

        flakes.push({
          id: i,
          left: `${Math.random() * 100}%`,
          animationDuration: `${Math.random() * 5 + (isFar ? 5 : 3)}s`,
          opacity: Math.random() * 0.5 + 0.3,
          size: `${sizeValue}px`,
          blur: isFar ? "2px" : "0px",
          animationDelay: `${Math.random() * 5}s`,
        });
      }
      setSnowflakes(flakes);
    };

    createSnowflakes();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            animationDuration: flake.animationDuration,
            opacity: flake.opacity,
            width: flake.size,
            height: flake.size,
            filter: `blur(${flake.blur})`,
            animationDelay: flake.animationDelay,
          }}
        />
      ))}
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

interface DustParticle {
  id: number;
  cx: number;
  cy: number;
  r: number;
  dur: number;
  begin: number;
}

const FlyingSanta: React.FC = () => {
  const [dusts, setDusts] = useState<DustParticle[]>([]);

  useEffect(() => {
    setDusts(
      [...Array(12)].map((_, i) => ({
        id: i,
        cx: Math.random() * 50,
        cy: 60 + Math.random() * 30,
        r: Math.random() * 2 + 0.5,
        dur: 0.5 + Math.random(),
        begin: Math.random(),
      }))
    );
  }, []);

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
          {dusts.map((dust) => (
            <circle
              key={`dust-${dust.id}`}
              cx={dust.cx}
              cy={dust.cy}
              r={dust.r}
              fill="#fbbf24"
              opacity="0.8"
            >
              <animate
                attributeName="opacity"
                values="0;1;0"
                dur={`${dust.dur}s`}
                repeatCount="indefinite"
                begin={`${dust.begin}s`}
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

interface BgStar {
  id: number;
  top: string;
  left: string;
  width: string;
  height: string;
  backgroundColor: string;
  opacity: number;
  animationDelay: string;
  boxShadow: string;
}

export const XmasEx2: React.FC = () => {
  const [stars, setStars] = useState<BgStar[]>([]);

  useEffect(() => {
    setStars(
      [...Array(50)].map((_, i) => ({
        id: i,
        top: `${Math.random() * 60}%`,
        left: `${Math.random() * 100}%`,
        width: `${Math.random() * 2 + 1}px`,
        height: `${Math.random() * 2 + 1}px`,
        backgroundColor: Math.random() > 0.7 ? "#fefce8" : "#e2e8f0",
        opacity: Math.random() * 0.7 + 0.3,
        animationDelay: `${Math.random() * 5}s`,
        boxShadow:
          Math.random() > 0.9 ? "0 0 4px rgba(253, 224, 71, 0.6)" : "none",
      }))
    );
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#020617] overflow-hidden flex flex-col items-center selection:bg-amber-500/30">
      {/* Premium Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1e1b4b] via-[#0f172a] to-[#020617] z-0"></div>

      {/* Vignette Overlay for Depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_50%,rgba(0,0,0,0.8)_100%)] pointer-events-none z-10"></div>

      {/* Background Elements */}
      <Moon />

      {/* Stars with subtle gold tint */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="star absolute rounded-full"
          style={{
            top: star.top,
            left: star.left,
            width: star.width,
            height: star.height,
            backgroundColor: star.backgroundColor,
            opacity: star.opacity,
            animationDelay: star.animationDelay,
            boxShadow: star.boxShadow,
          }}
        />
      ))}

      <Snowfall />
      <Landscape />

      {/* Flying Santa Animation */}
      <FlyingSanta />

      {/* Main Content Area */}
      <main className="relative z-30 container mx-auto px-4 flex flex-col items-center justify-center min-h-screen py-10">
        {/* Title Section - Luxurious Gold Typography */}
        <div className="text-center mb-8 md:mb-12 mt-12 animate-fade-in-up flex flex-col items-center">
          <div className="relative">
            <h1 className="font-cinzel text-5xl md:text-8xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[#bf953f] via-[#fcf6ba] to-[#b38728] drop-shadow-2xl text-gold-glow uppercase">
              Merry Christmas
            </h1>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 md:w-48 h-[1px] bg-gradient-to-r from-transparent via-[#bf953f] to-transparent opacity-80"></div>
          </div>

          <p className="font-serif text-lg md:text-xl text-[#e2e8f0] mt-4 font-light tracking-[0.2em] opacity-80 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#bf953f] opacity-50"></span>
            세밥과 함께하는 크리스마스
            <span className="w-8 h-[1px] bg-[#bf953f] opacity-50"></span>
          </p>
        </div>

        <div className="w-full max-w-2xl"></div>
      </main>

      {/* Footer */}
      <footer className="absolute bottom-3 left-0 w-full z-30 text-center text-slate-500/60 text-[10px] uppercase tracking-widest font-cinzel">
        <p>랜딩페이지2</p>
      </footer>
    </div>
  );
};
