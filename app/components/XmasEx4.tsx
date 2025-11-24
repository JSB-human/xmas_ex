"use client";
import { Sparkles, Copy, Send, Wand2, Star } from "lucide-react";
import { Gift, Music, ChevronDown } from "lucide-react";

export interface WishRequest {
  recipientName: string;
  relationship: string;
  tone: "heartfelt" | "witty" | "formal";
}

export interface NavItem {
  label: string;
  href: string;
}

export enum SectionId {
  HERO = "hero",
  ABOUT = "about",
  WISH = "wish",
  GALLERY = "gallery",
}

import { useEffect, useRef, useState } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline";
}

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  className = "",
  children,
  ...props
}) => {
  const baseStyles =
    "px-8 py-3 rounded-full font-cinzel tracking-wider transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-gradient-to-r from-amber-200 to-amber-500 text-slate-900 shadow-lg hover:shadow-amber-500/20 font-bold",
    outline:
      "border border-amber-200/30 text-amber-100 hover:bg-amber-900/30 hover:border-amber-200",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const images = [
  {
    url: "https://images.unsplash.com/photo-1543258103-a62bdc069871?q=80&w=2669&auto=format&fit=crop",
    title: "Golden Eve",
  },
  {
    url: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=2669&auto=format&fit=crop",
    title: "Silent Snow",
  },
  {
    url: "https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?q=80&w=2670&auto=format&fit=crop",
    title: "Warmth",
  },
  {
    url: "https://images.unsplash.com/photo-1482638213944-a61214a47287?q=80&w=2574&auto=format&fit=crop",
    title: "Feast",
  },
];

const Gallery: React.FC = () => {
  return (
    <section
      id="gallery"
      className="py-32 bg-slate-950 relative overflow-hidden"
    >
      {/* Background noise texture overlay (simulated) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-white/5 pb-8">
          <Reveal>
            <span className="text-amber-500 font-cinzel tracking-[0.4em] text-xs uppercase block mb-3">
              Esthetique
            </span>
            <h2 className="text-4xl md:text-5xl text-white">Holiday Moments</h2>
          </Reveal>
          <Reveal delay={0.2} direction="left">
            <p className="text-slate-400 max-w-md mt-6 md:mt-0 text-right md:text-left font-light text-lg">
              Capturing the silence of snow, the warmth of the hearth, and the
              glimmer of gold.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((img, idx) => (
            <Reveal key={idx} delay={idx * 0.15}>
              <div
                className={`group relative overflow-hidden rounded-xl h-[400px] ${
                  idx % 2 === 0 ? "md:mt-0" : "md:mt-12"
                } transition-all duration-500 hover:shadow-[0_0_30px_rgba(251,191,36,0.2)]`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 z-10" />

                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover transform transition-transform duration-[1.5s] ease-out group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0"
                />

                <div className="absolute bottom-0 left-0 w-full p-8 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="w-8 h-[1px] bg-amber-400 mb-4 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  <h3 className="text-white font-cinzel text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {img.title}
                  </h3>
                  <p className="text-amber-200/60 text-xs tracking-widest uppercase mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                    Collection 2024
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

interface RevealProps {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  width = "fit-content",
  delay = 0,
  direction = "up",
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  const getTranslate = () => {
    switch (direction) {
      case "up":
        return "translateY(75px)";
      case "down":
        return "translateY(-75px)";
      case "left":
        return "translateX(75px)";
      case "right":
        return "translateX(-75px)";
      default:
        return "translateY(75px)";
    }
  };

  return (
    <div ref={ref} style={{ width, position: "relative", overflow: "hidden" }}>
      <div
        style={{
          transform: isVisible ? "translate(0, 0)" : getTranslate(),
          opacity: isVisible ? 1 : 0,
          transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1)",
          transitionDelay: `${delay}s`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

const Snowfall: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    // Added z-depth for 3D feel
    let particles: Array<{
      x: number;
      y: number;
      radius: number;
      speed: number;
      opacity: number;
      sway: number;
      z: number; // 0 is far, 1 is close
    }> = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      const particleCount = Math.floor(window.innerWidth / 5); // More particles
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        const z = Math.random(); // Depth factor
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: z,
          radius: Math.random() * 2 * z + 0.5, // Closer particles are bigger
          speed: (Math.random() * 1.5 + 0.5) * (z + 0.2), // Closer particles move faster
          opacity: Math.random() * 0.4 * z + 0.1, // Closer particles are more opaque
          sway: Math.random() * Math.PI * 2,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Add a subtle glow to the whole snow layer
      ctx.shadowBlur = 5;
      ctx.shadowColor = "white";

      particles.forEach((p) => {
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Update Position
        p.y += p.speed;
        p.sway += 0.01;
        p.x += Math.sin(p.sway) * (0.5 * p.z); // Sway based on depth

        // Reset if out of bounds
        if (p.y > canvas.height) {
          p.y = -10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width) {
          p.x = 0;
        } else if (p.x < 0) {
          p.x = canvas.width;
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 mix-blend-screen"
    />
  );
};

const WishGenerator: React.FC = () => {
  const [formData, setFormData] = useState<WishRequest>({
    recipientName: "",
    relationship: "",
    tone: "heartfelt",
  });
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleGenerate = async () => {
    if (!formData.recipientName || !formData.relationship) return;

    setLoading(true);
    // Reset flip if generating again
    if (isFlipped) {
      setIsFlipped(false);
      // Small delay to allow flip back before new generation starts
      await new Promise((r) => setTimeout(r, 600));
    }

    const wish = "소원을 말해봐";
    setResult(wish);
    setLoading(false);
    setIsFlipped(true);
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
    }
  };

  return (
    <section id="wish" className="relative py-32 px-6 md:px-12 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-slate-950">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-900/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-900/20 rounded-full blur-[120px] animate-pulse" />
      </div>

      <div className="relative max-w-6xl mx-auto z-10">
        <div className="flex flex-col items-center text-center mb-20">
          <Reveal>
            <div className="flex items-center gap-2 justify-center mb-4">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400 animate-spin-slow" />
              <span className="text-amber-400 font-cinzel text-sm tracking-[0.3em] uppercase">
                AI Wish Crafter
              </span>
              <Star className="w-5 h-5 text-amber-400 fill-amber-400 animate-spin-slow" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-5xl md:text-6xl text-white mb-6 italic font-serif">
              The Perfect Sentiment
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-slate-300 max-w-xl mx-auto font-light leading-relaxed text-lg">
              Allow our enchantment engine to weave the perfect words for your
              beloved ones this season.
            </p>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Form Side */}
          <Reveal width="100%" direction="right">
            <div className="bg-white/5 backdrop-blur-xl p-8 md:p-10 rounded-3xl border border-white/10 shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] relative overflow-hidden group">
              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />

              <div className="space-y-8 relative z-10">
                <div className="space-y-2">
                  <label className="text-amber-100 text-xs font-cinzel tracking-widest uppercase">
                    For Whom?
                  </label>
                  <input
                    type="text"
                    value={formData.recipientName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        recipientName: e.target.value,
                      })
                    }
                    className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-amber-400/50 focus:bg-slate-900/80 transition-all duration-300 placeholder:text-slate-600"
                    placeholder="e.g. Grandma, My Love, Bestie"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-amber-100 text-xs font-cinzel tracking-widest uppercase">
                    Relationship
                  </label>
                  <input
                    type="text"
                    value={formData.relationship}
                    onChange={(e) =>
                      setFormData({ ...formData, relationship: e.target.value })
                    }
                    className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-amber-400/50 focus:bg-slate-900/80 transition-all duration-300 placeholder:text-slate-600"
                    placeholder="e.g. Mentor, Childhood Friend"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-amber-100 text-xs font-cinzel tracking-widest uppercase">
                    Desired Tone
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {["heartfelt", "witty", "formal"].map((t) => (
                      <button
                        key={t}
                        onClick={() =>
                          setFormData({ ...formData, tone: t as any })
                        }
                        className={`py-3 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 border ${
                          formData.tone === t
                            ? "bg-amber-500 border-amber-500 text-slate-900 font-bold shadow-[0_0_20px_rgba(245,158,11,0.3)] transform scale-105"
                            : "bg-transparent border-slate-700 text-slate-400 hover:border-amber-500/30 hover:text-amber-200"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={handleGenerate}
                  disabled={loading || !formData.recipientName}
                  className="w-full flex items-center justify-center gap-3 mt-4"
                >
                  {loading ? (
                    <Wand2 className="animate-spin w-5 h-5" />
                  ) : (
                    <Sparkles className="w-5 h-5" />
                  )}
                  {loading ? "Weaving Magic..." : "Generate Wish"}
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Result Side - 3D Card Flip */}
          <div className="perspective-1000 h-[400px] w-full flex items-center justify-center relative">
            <div
              className={`relative w-full max-w-md h-full transition-transform duration-1000 transform-style-3d ${
                isFlipped ? "rotate-y-180" : ""
              }`}
            >
              {/* Front of Card (Waiting State) */}
              <div className="absolute inset-0 backface-hidden">
                <div className="h-full w-full bg-slate-800/30 backdrop-blur-md rounded-2xl border border-white/5 flex flex-col items-center justify-center p-8 text-center shadow-2xl">
                  <div className="w-24 h-24 rounded-full bg-amber-500/10 flex items-center justify-center mb-6 animate-pulse">
                    <Sparkles className="w-10 h-10 text-amber-200" />
                  </div>
                  <h3 className="text-2xl font-serif text-white mb-2">
                    Awaiting Inspiration
                  </h3>
                  <p className="text-slate-400 font-light">
                    Fill in the details to receive your personalized message.
                  </p>
                </div>
              </div>

              {/* Back of Card (Result State) */}
              <div className="absolute inset-0 rotate-y-180 backface-hidden">
                <div className="h-full w-full bg-gradient-to-br from-amber-50 to-white rounded-2xl shadow-[0_0_50px_rgba(251,191,36,0.15)] flex flex-col p-8 relative overflow-hidden border-8 border-double border-amber-100">
                  {/* Decorative Elements */}
                  <div className="absolute top-0 left-0 w-20 h-20 bg-red-900/5 rounded-br-full" />
                  <div className="absolute bottom-0 right-0 w-20 h-20 bg-green-900/5 rounded-tl-full" />
                  <Sparkles className="absolute top-6 right-6 text-amber-300 w-6 h-6 animate-spin-slow" />

                  <div className="flex-1 flex flex-col items-center justify-center text-center">
                    <h4 className="text-amber-900 font-cinzel text-2xl mb-6 border-b border-amber-200 pb-2">
                      Season's Greetings
                    </h4>
                    <p className="text-slate-800 font-serif text-xl leading-relaxed italic">
                      "{result}"
                    </p>
                  </div>

                  <div className="mt-auto pt-6 flex justify-center border-t border-amber-100">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        copyToClipboard();
                      }}
                      className="text-amber-800 hover:text-amber-600 font-cinzel text-sm font-bold tracking-widest flex items-center gap-2 transition-colors"
                    >
                      <Copy className="w-4 h-4" /> Copy Message
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const XmasEx4: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        const x = (clientX - innerWidth / 2) / 50;
        const y = (clientY - innerHeight / 2) / 50;
        setMousePos({ x, y });
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-hidden selection:bg-amber-500/30 selection:text-amber-100 w-full">
      <Snowfall />

      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${
          scrolled
            ? "bg-slate-950/80 backdrop-blur-xl py-4 shadow-[0_4px_30px_rgba(0,0,0,0.1)] border-b border-white/5"
            : "bg-transparent py-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div
            className="text-2xl font-cinzel font-bold text-white flex items-center gap-2 group cursor-pointer"
            onClick={() => scrollTo("hero")}
          >
            <div className="relative">
              <Star className="w-5 h-5 text-amber-400 fill-current group-hover:animate-spin-slow transition-all" />
              <div className="absolute inset-0 bg-amber-400 blur-sm opacity-50 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="tracking-widest">Lumière</span>
          </div>
          <div className="hidden md:flex gap-10 items-center">
            {["About", "Wish", "Gallery"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="relative text-xs uppercase tracking-[0.2em] text-slate-300 hover:text-white transition-colors group overflow-hidden py-1"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-amber-400 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              </button>
            ))}
            <Button
              variant="outline"
              className="px-6 py-2 text-xs border-amber-400/30 hover:bg-amber-400/10"
            >
              Shop Collection
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header
        id="hero"
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/20 to-slate-950 z-10" />
          <div
            className="absolute inset-0 transition-transform duration-100 ease-out"
            style={{
              transform: `scale(1.1) translate(${mousePos.x}px, ${mousePos.y}px)`,
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1543589077-47d81606c1bf?q=80&w=2574&auto=format&fit=crop"
              alt="Elegant Christmas Background"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        <div
          className="relative z-20 text-center max-w-5xl px-6"
          style={{
            transform: `translate(${mousePos.x * -0.5}px, ${
              mousePos.y * -0.5
            }px)`,
          }}
        >
          <Reveal direction="down" delay={0.2}>
            <div className="mb-8 inline-flex items-center gap-3 px-4 py-2 border border-white/10 rounded-full bg-white/5 backdrop-blur-md hover:bg-white/10 transition-colors cursor-default">
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span className="text-amber-100 text-[10px] font-cinzel tracking-[0.3em] uppercase">
                Magic of the Season 2024
              </span>
              <Sparkles className="w-3 h-3 text-amber-300" />
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-white mb-6 leading-none tracking-tight">
              The Art of <br />
              <span className="relative inline-block mt-2">
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-300 to-amber-600 animate-glow">
                  Celebration
                </span>
                <span className="absolute -inset-1 bg-amber-400/20 blur-xl -z-10 animate-pulse" />
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.6}>
            <p className="text-lg md:text-xl text-slate-200 mb-12 font-light max-w-2xl mx-auto leading-relaxed opacity-90">
              Experience the symphony of lights, the warmth of tradition, and
              the elegance of winter.
            </p>
          </Reveal>

          <Reveal delay={0.8}>
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
              <Button
                onClick={() => scrollTo("wish")}
                className="animate-float"
              >
                Create a Wish
              </Button>
              <button
                onClick={() => scrollTo("gallery")}
                className="group flex items-center gap-2 text-white/80 hover:text-white transition-colors uppercase text-xs tracking-widest pb-1 relative"
              >
                View Gallery
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
              </button>
            </div>
          </Reveal>
        </div>

        <button
          onClick={() => scrollTo("about")}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 hover:text-white transition-colors animate-bounce"
        >
          <ChevronDown className="w-10 h-10 font-thin" />
        </button>
      </header>

      {/* Features / About Section */}
      <section
        id="about"
        className="py-32 bg-slate-950 relative overflow-hidden"
      >
        {/* Decorative Circles */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Star,
                title: "Curated Elegance",
                desc: "Handpicked decorations that transform your home into a winter sanctuary.",
              },
              {
                icon: Gift,
                title: "Timeless Gifts",
                desc: "Presents wrapped in luxury, designed to be cherished for generations.",
              },
              {
                icon: Music,
                title: "Festive Harmony",
                desc: "A symphony of sights and sounds to elevate your holiday spirit.",
              },
            ].map((feature, idx) => (
              <Reveal key={idx} delay={idx * 0.2} direction="up">
                <div className="group p-10 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-amber-500/30 hover:bg-white/[0.04] transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
                  {/* Hover gradient sweep */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:border-amber-500/50 transition-all duration-500">
                      <feature.icon className="w-6 h-6 text-amber-400" />
                    </div>
                    <h3 className="text-2xl font-cinzel text-white mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-slate-400 font-light leading-relaxed group-hover:text-slate-200 transition-colors">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WishGenerator />

      <Gallery />

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center relative z-10">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <h4 className="text-3xl font-cinzel text-white mb-4 flex items-center gap-2 justify-center md:justify-start">
              <Star className="w-6 h-6 text-amber-500 fill-amber-500" /> Lumière
            </h4>
            <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
              Crafting memories through the elegance of digital artistry. Merry
              Christmas.
            </p>
          </div>
          <div className="flex gap-10">
            {["Instagram", "Pinterest", "Twitter"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-slate-400 hover:text-amber-400 transition-all text-xs uppercase tracking-widest hover:scale-110 transform"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-16 text-center text-slate-700 text-xs tracking-widest uppercase">
          © 2024 Lumière de Noël. All rights reserved.
        </div>
      </footer>
    </div>
  );
};
