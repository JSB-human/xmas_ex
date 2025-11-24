"use client";

import { useEffect, useState } from "react";

interface DustParticle {
  id: number;
  r: number;
  dur: number;
  begin: number;
}

interface SantaStar {
  id: number;
  dur: number;
}

const FlyingSanta: React.FC = () => {
  const [dusts, setDusts] = useState<DustParticle[]>([]);
  const [stars, setStars] = useState<SantaStar[]>([]);

  useEffect(() => {
    setDusts(
      [...Array(5)].map((_, i) => ({
        id: i,
        r: 1 + Math.random(),
        dur: 0.5 + Math.random(),
        begin: Math.random(),
      }))
    );
    setStars(
      [...Array(5)].map((_, i) => ({
        id: i,
        dur: 0.8 + Math.random(),
      }))
    );
  }, []);

  return (
    <div className="santa-container pointer-events-none">
      <svg
        viewBox="0 0 240 100"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_15px_rgba(255,215,0,0.4)]"
      >
        {/* Magic Dust Trail */}
        <g>
          {dusts.map((dust, i) => (
            <circle
              key={dust.id}
              cx={10 + i * 5}
              cy={35 + (i % 2) * 5}
              r={dust.r}
              fill="#FFD700"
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
                values="0 0; -20 5"
                dur="1s"
                repeatCount="indefinite"
              />
            </circle>
          ))}
          {stars.map((star, i) => (
            <circle
              key={`star-${star.id}`}
              cx={5 + i * 8}
              cy={40 - (i % 2) * 5}
              r={0.5}
              fill="white"
              opacity="0.8"
            >
              <animate
                attributeName="opacity"
                values="0;1;0"
                dur={`${star.dur}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </g>

        {/* Reindeer (Rudolph) */}
        <g transform="translate(180, 40) scale(0.6)">
          {/* Body */}
          <path
            d="M10 20 Q 20 10 40 20 T 60 20 L 60 40 Q 50 50 30 40 Z"
            fill="#78350f"
          />
          {/* Head */}
          <circle cx="65" cy="15" r="12" fill="#78350f" />
          {/* Red Nose (Glowing) */}
          <circle cx="78" cy="15" r="4" fill="#FF0000" filter="url(#glow)">
            <animate
              attributeName="opacity"
              values="0.6;1;0.6"
              dur="1s"
              repeatCount="indefinite"
            />
          </circle>
          {/* Antlers */}
          <path
            d="M60 5 L 55 -10 M 65 5 L 75 -10"
            stroke="#4a3630"
            strokeWidth="3"
          />
          {/* Legs */}
          <path
            d="M15 35 L 10 55 M 25 35 L 25 55 M 50 35 L 50 55 M 60 35 L 65 55"
            stroke="#78350f"
            strokeWidth="4"
          >
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0; 0 -5; 0 0"
              dur="0.4s"
              repeatCount="indefinite"
            />
          </path>
        </g>

        {/* Reins */}
        <path
          d="M130 45 Q 150 55 180 45"
          stroke="#fbbf24"
          strokeWidth="1"
          fill="none"
          opacity="0.6"
        />

        {/* Sleigh */}
        <g transform="translate(60, 30) scale(0.8)">
          {/* Runner */}
          <path
            d="M10 50 Q 50 60 90 40"
            stroke="#cbd5e1"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M20 50 L 20 35 M 70 45 L 70 30"
            stroke="#cbd5e1"
            strokeWidth="3"
          />
          {/* Body */}
          <path
            d="M10 35 Q 10 10 90 20 L 80 45 Q 40 55 10 35 Z"
            fill="#b91c1c"
          />
          {/* Gold Trim */}
          <path
            d="M10 35 Q 10 10 90 20"
            stroke="#fbbf24"
            strokeWidth="2"
            fill="none"
          />
          {/* Presents */}
          <rect x="30" y="15" width="15" height="15" fill="#166534" />
          <rect x="50" y="18" width="12" height="12" fill="#fbbf24" />
        </g>

        {/* Santa */}
        <g transform="translate(85, 25) scale(0.7)">
          {/* Body */}
          <circle cx="20" cy="20" r="18" fill="#b91c1c" />
          {/* Beard */}
          <path d="M10 20 Q 20 35 30 20" fill="white" />
          {/* Face */}
          <circle cx="20" cy="15" r="8" fill="#ffedd5" />
          {/* Hat */}
          <path d="M10 12 Q 20 -5 30 12 Z" fill="#b91c1c" />
          <circle cx="30" cy="12" r="3" fill="white" />
          {/* Arm waving */}
          <path
            d="M25 20 Q 35 10 40 15"
            stroke="#b91c1c"
            strokeWidth="5"
            strokeLinecap="round"
          >
            <animate
              attributeName="d"
              values="M25 20 Q 35 10 40 15; M25 20 Q 35 25 40 20; M25 20 Q 35 10 40 15"
              dur="1s"
              repeatCount="indefinite"
            />
          </path>
        </g>

        {/* Definitions for Glow */}
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>
    </div>
  );
};

// 배경
const Landscape: React.FC = () => {
  return (
    <div className="absolute bottom-0 left-0 w-full z-0 pointer-events-none">
      {/* Background Hills (Darker/Further) */}
      <svg
        className="absolute bottom-0 w-full h-[30vh] md:h-[40vh]"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill="#1e293b"
          fillOpacity="0.8"
          d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        />
      </svg>

      {/* Foreground Hills (Lighter/Closer) */}
      <svg
        className="absolute bottom-0 w-full h-[20vh] md:h-[25vh]"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill="#334155"
          fillOpacity="1"
          d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        />
      </svg>

      {/* Trees */}
      <div className="absolute bottom-0 w-full h-[15vh] flex justify-around items-end opacity-80">
        <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[80px] border-b-[#0f172a] transform -translate-x-10"></div>
        <div className="w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[120px] border-b-[#0f172a] transform translate-x-20"></div>
        <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[60px] border-b-[#0f172a] hidden md:block"></div>
        <div className="w-0 h-0 border-l-[25px] border-l-transparent border-r-[25px] border-r-transparent border-b-[100px] border-b-[#0f172a] transform -translate-x-40 hidden md:block"></div>
      </div>

      {/* Ground Gradient Overlay for smooth blending */}
      <div className="absolute bottom-0 w-full h-[10vh] bg-gradient-to-t from-[#0f172a] to-transparent"></div>
    </div>
  );
};

// 달
const Moon: React.FC = () => {
  return (
    <div className="absolute top-10 right-8 md:right-16 w-28 h-28 md:w-48 md:h-48 rounded-full bg-[#fefce8] shadow-[0_0_80px_rgba(253,224,71,0.5)] z-0">
      {/* Glow Aura */}
      <div className="absolute -inset-2 rounded-full bg-yellow-100 opacity-20 blur-xl"></div>

      {/* Craters */}
      <div className="absolute top-6 left-8 w-6 h-6 bg-[#fef9c3] rounded-full opacity-60 shadow-inner"></div>
      <div className="absolute bottom-10 right-10 w-10 h-10 bg-[#fef9c3] rounded-full opacity-40 shadow-inner"></div>
      <div className="absolute top-1/2 left-4 w-4 h-4 bg-[#fef9c3] rounded-full opacity-50 shadow-inner"></div>
    </div>
  );
};

// 스노우폴
export interface SnowFlakeProps {
  id: number;
  left: string;
  animationDuration: string;
  opacity: number;
  size: string;
  blur: string; // Added for depth effect
  animationDelay: string; // Moved here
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

interface BgStar {
  id: number;
  top: string;
  left: string;
  width: string;
  height: string;
  opacity: number;
  animationDelay: string;
  boxShadow: string;
}

export const XmasEx1: React.FC = () => {
  const [bgStars, setBgStars] = useState<BgStar[]>([]);

  useEffect(() => {
    setBgStars(
      [...Array(40)].map((_, i) => ({
        id: i,
        top: `${Math.random() * 70}%`,
        left: `${Math.random() * 100}%`,
        width: `${Math.random() * 3 + 1}px`,
        height: `${Math.random() * 3 + 1}px`,
        opacity: Math.random() * 0.7 + 0.3,
        animationDelay: `${Math.random() * 4}s`,
        boxShadow: Math.random() > 0.8 ? "0 0 4px white" : "none",
      }))
    );
  }, []);

  return (
    <div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(20,30,80,0.5),transparent_70%)] pointer-events-none z-0"></div>

      {/* Background Elements */}
      <Moon />

      {/* Stars with more variety */}
      {bgStars.map((star) => (
        <div
          key={star.id}
          className="star absolute bg-white rounded-full opacity-0"
          style={{
            top: star.top,
            left: star.left,
            width: star.width,
            height: star.height,
            opacity: star.opacity,
            animationDelay: star.animationDelay,
            boxShadow: star.boxShadow,
          }}
        />
      ))}

      <Snowfall />
      <Landscape />

      {/* Flying Santa Animation - positioned relatively high */}
      <FlyingSanta />

      {/* Main Content Area */}
      <main className="relative z-20 container mx-auto px-4 flex flex-col items-center justify-center min-h-screen py-10">
        {/* Title Section */}
        <div className="text-center mb-6 md:mb-12 mt-10 animate-fade-in-up">
          <h1 className="text-7xl md:text-9xl font-dongle font-bold text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-300 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] text-glow tracking-wide">
            Merry Christmas
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mt-[-10px] font-light tracking-wider drop-shadow-md opacity-90">
            세밥과 함께 따뜻한 크리스마스를 보내세요.
          </p>
        </div>

        {/* Content Section */}
        <div className="w-full"></div>
      </main>
      {/* Footer */}
      <footer className="absolute bottom-3 left-0 w-full z-30 text-center text-slate-500/60 text-[10px] uppercase tracking-widest font-cinzel">
        <p>랜딩페이지1</p>
      </footer>
    </div>
  );
};
