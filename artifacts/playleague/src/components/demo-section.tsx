import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ChevronLeft, ChevronRight, User, Users, MapPin, Trophy, CreditCard, Coins, Zap, Shield, ArrowUpRight, TrendingUp, Award } from "lucide-react";

const AUTO_ADVANCE_MS = 3500;

const steps = [
  {
    id: 1,
    icon: <User className="w-5 h-5" />,
    title: "Create Your Profile",
    subtitle: "Set your name, position, city, and initial stats.",
    mockup: ProfileMockup,
  },
  {
    id: 2,
    icon: <MapPin className="w-5 h-5" />,
    title: "Create a Match",
    subtitle: "Pin your pitch, set the date, pick a format, and send invites.",
    mockup: MatchFormMockup,
  },
  {
    id: 3,
    icon: <Trophy className="w-5 h-5" />,
    title: "Play & Track Live",
    subtitle: "Score, time, goals, and assists tracked in real time.",
    mockup: ScoreboardMockup,
  },
  {
    id: 4,
    icon: <CreditCard className="w-5 h-5" />,
    title: "Card Levels Up",
    subtitle: "Your digital player card evolves with every match played.",
    mockup: CardUpgradeMockup,
  },
  {
    id: 5,
    icon: <Coins className="w-5 h-5" />,
    title: "Earn Real Rewards",
    subtitle: "Match commissions, rank bonuses, and referral rewards.",
    mockup: EarningsMockup,
  },
];

export function DemoSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const progressRef = useRef<number | null>(null);

  const startTimer = useCallback(() => {
    const start = performance.now();
    const tick = () => {
      const elapsed = performance.now() - start;
      const pct = Math.min((elapsed / AUTO_ADVANCE_MS) * 100, 100);
      setProgress(pct);
      if (pct < 100) {
        progressRef.current = requestAnimationFrame(tick);
      } else {
        setCurrentStep((prev) => (prev + 1) % steps.length);
      }
    };
    progressRef.current = requestAnimationFrame(tick);
  }, []);

  const stopTimer = useCallback(() => {
    if (progressRef.current) {
      cancelAnimationFrame(progressRef.current);
      progressRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isPaused) {
      setProgress(0);
      startTimer();
    }
    return () => stopTimer();
  }, [currentStep, isPaused, startTimer, stopTimer]);

  const goTo = (idx: number) => {
    stopTimer();
    setProgress(0);
    setCurrentStep(idx);
  };

  const goPrev = () => {
    goTo((currentStep - 1 + steps.length) % steps.length);
  };

  const goNext = () => {
    goTo((currentStep + 1) % steps.length);
  };

  const CurrentMockup = steps[currentStep].mockup;

  return (
    <section
      id="demo"
      className="py-32 md:py-48 px-6 md:px-12 bg-[#f2f0ec]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#999] mb-4">
            The Journey
          </p>
          <h2 className="text-[clamp(2.5rem,8vw,7rem)] font-serif font-normal leading-[0.95] tracking-tight text-[#1a1a1a]">
            How It Works
          </h2>
        </div>

        {/* Progress Bar */}
        <div className="mb-12 h-px bg-[#d4d0c8] w-full relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-[#3a5f3a]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Main Content: Path + Mockup */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          {/* Left: Path Visualization */}
          <div className="relative">
            <PathSteps currentStep={currentStep} onStepClick={goTo} />

            {/* Nav Controls */}
            <div className="flex items-center gap-4 mt-8">
              <button
                onClick={goPrev}
                className="w-12 h-12 rounded-full border border-[#d4d0c8] flex items-center justify-center text-[#666] hover:border-[#3a5f3a] hover:text-[#3a5f3a] transition-colors duration-300"
                data-cursor-hover
                data-testid="button-demo-prev"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={goNext}
                className="w-12 h-12 rounded-full border border-[#d4d0c8] flex items-center justify-center text-[#666] hover:border-[#3a5f3a] hover:text-[#3a5f3a] transition-colors duration-300"
                data-cursor-hover
                data-testid="button-demo-next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 ml-4">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-500 ${
                      i === currentStep
                        ? "bg-[#3a5f3a] w-6"
                        : "bg-[#d4d0c8] hover:bg-[#999]"
                    }`}
                    data-cursor-hover
                    data-testid={`dot-demo-${i}`}
                  />
                ))}
              </div>
              <span className="text-xs font-medium text-[#999] ml-2 tabular-nums">
                {String(currentStep + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Right: Mockup Area */}
          <div className="relative min-h-[420px] md:min-h-[500px] flex items-center justify-center px-4">
            <div className="relative w-full min-h-[420px] md:min-h-[500px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, y: 30, scale: 0.95, rotateY: -10 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, y: -30, scale: 0.95, rotateY: 10 }}
                  transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                  className="w-full flex items-center justify-center"
                  style={{ perspective: 1000 }}
                >
                  <CurrentMockup />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ PREMIUM CARD WRAPPER ============ */
function PremiumCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full max-w-[380px] rounded-3xl cursor-none group ${className}`}
      data-cursor-hover
    >
      {/* Outer glow border */}
      <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-br from-[#3a5f3a] via-[#5a8f5a] to-[#3a5f3a] opacity-60 blur-md group-hover:opacity-100 transition-opacity duration-700" />

      {/* Inner border */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#3a5f3a]/80 via-[#4a7f4a]/40 to-[#2a4f2a]/80 p-[2px]">
        <div
          className="relative w-full h-full rounded-3xl overflow-hidden flex flex-col p-6"
          style={{
            transform: "translateZ(30px)",
            background: "linear-gradient(145deg, #1a3a1a 0%, #0f2f0f 50%, #1a3a1a 100%)",
          }}
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: "radial-gradient(circle, #5a8f5a 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
          </div>

          {/* Watermark shield */}
          <div className="absolute top-4 right-4 opacity-10 pointer-events-none">
            <Shield className="w-32 h-32 text-[#5a8f5a]" />
          </div>

          {/* Content */}
          <div className="relative z-10">
            {children}
          </div>

          {/* Shine overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.03] to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-20" />

          {/* Bottom glow line */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#ccff00] to-transparent opacity-30 group-hover:opacity-60 transition-opacity duration-700" />
        </div>
      </div>
    </motion.div>
  );
}

/* ============ PATH STEPS ============ */
function PathSteps({ currentStep, onStepClick }: { currentStep: number; onStepClick: (idx: number) => void }) {
  const pathD = "M 20 360 Q 160 360, 280 280 T 520 160 T 780 60";

  return (
    <div className="relative w-full h-[420px]">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid meet">
        {/* Background path */}
        <path d={pathD} fill="none" stroke="#d4d0c8" strokeWidth="2" strokeLinecap="round" />
        {/* Active path */}
        <motion.path
          d={pathD}
          fill="none"
          stroke="#3a5f3a"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="800"
          strokeDashoffset={800 - (currentStep / (steps.length - 1)) * 800}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
        {/* Step dots along the path */}
        {steps.map((step, i) => {
          const t = i / (steps.length - 1);
          const x = 20 + t * 760;
          const y = 360 - Math.sin(t * Math.PI * 0.6) * 300;
          return (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r={i === currentStep ? 12 : 8}
                fill={i === currentStep ? "#3a5f3a" : "#d4d0c8"}
                className="transition-all duration-500"
              />
              {i === currentStep && (
                <circle
                  cx={x}
                  cy={y}
                  r={20}
                  fill="none"
                  stroke="#3a5f3a"
                  strokeWidth="1"
                  opacity="0.3"
                >
                  <animate
                    attributeName="r"
                    values="20;24;20"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.3;0.1;0.3"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}
            </g>
          );
        })}
      </svg>

      {/* Step labels */}
      {steps.map((step, i) => {
        const t = i / (steps.length - 1);
        const x = 20 + t * 760;
        const y = 360 - Math.sin(t * Math.PI * 0.6) * 300;
        return (
          <button
            key={i}
            onClick={() => onStepClick(i)}
            className="absolute cursor-none text-left"
            style={{
              left: `${(x / 800) * 100}%`,
              top: `${(y / 400) * 100}%`,
              transform: `translate(-50%, -50%)`,
            }}
            data-cursor-hover
          >
            <div className={`transition-all duration-500 ${i === currentStep ? "opacity-100" : "opacity-40 hover:opacity-70"}`}>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#3a5f3a]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {step.icon}
              </div>
              <p className="text-sm font-semibold text-[#1a1a1a] max-w-[140px]">
                {step.title}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

/* ============ MOCKUP: PROFILE ============ */
function ProfileMockup() {
  return (
    <PremiumCard>
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#ccff00] to-[#5a8f5a] flex items-center justify-center shadow-lg shadow-[#ccff00]/20">
          <span className="text-[#1a3a1a] text-xl font-serif font-bold">K</span>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">K. Jenkins</h3>
          <p className="text-xs text-[#5a8f5a] uppercase tracking-wider font-bold">Elite Striker</p>
        </div>
        <div className="ml-auto flex flex-col items-center gap-1">
          <div className="w-8 h-8 rounded-full bg-[#ccff00] flex items-center justify-center">
            <Zap className="w-4 h-4 text-[#1a3a1a]" fill="currentColor" />
          </div>
          <span className="text-xs font-bold tracking-widest text-[#8a9f8a]">ST</span>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#3a5f3a] to-transparent mb-5" />

      {/* Fields */}
      <div className="space-y-3">
        <div className="p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
          <p className="text-[10px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-1">City</p>
          <p className="text-sm font-medium text-[#e8e8e8]">London, UK</p>
        </div>
        <div className="p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
          <p className="text-[10px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-1">Position</p>
          <p className="text-sm font-medium text-[#e8e8e8]">Forward (ST)</p>
        </div>
        <div className="p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
          <p className="text-[10px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-2">Primary Stats</p>
          <div className="flex gap-2">
            <div className="px-3 py-1.5 rounded-full bg-[#ccff00]/10 text-[10px] font-bold text-[#ccff00] uppercase tracking-wider">PAC 82</div>
            <div className="px-3 py-1.5 rounded-full bg-[#ccff00]/10 text-[10px] font-bold text-[#ccff00] uppercase tracking-wider">SHO 76</div>
            <div className="px-3 py-1.5 rounded-full bg-[#ccff00]/10 text-[10px] font-bold text-[#ccff00] uppercase tracking-wider">DRI 80</div>
          </div>
        </div>
      </div>

      {/* Button */}
      <button className="w-full mt-5 py-3 bg-gradient-to-r from-[#3a5f3a] to-[#5a8f5a] text-white rounded-xl font-semibold text-sm tracking-wider hover:from-[#4a7f4a] hover:to-[#6a9f6a] transition-all duration-500 shadow-lg shadow-[#3a5f3a]/20">
        Create Profile
      </button>
    </PremiumCard>
  );
}

/* ============ MOCKUP: MATCH FORM ============ */
function MatchFormMockup() {
  return (
    <PremiumCard>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-semibold text-white">Create Match</h3>
          <p className="text-xs text-[#5a8f5a] uppercase tracking-wider font-bold">Set up your next game</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-[#ccff00]/10 flex items-center justify-center text-[#ccff00]">
          <MapPin className="w-5 h-5" />
        </div>
      </div>

      <div className="space-y-3">
        <div className="p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
          <p className="text-[10px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-1">Pitch</p>
          <p className="text-sm font-medium text-[#e8e8e8]">Hackney Marshes Field 3</p>
          <div className="flex items-center gap-1 mt-1 text-[#ccff00]">
            <MapPin className="w-3 h-3" />
            <span className="text-[10px] font-bold">East London, 0.8 mi</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
            <p className="text-[10px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-1">Date</p>
            <p className="text-sm font-medium text-[#e8e8e8]">Sat, Jun 14</p>
          </div>
          <div className="p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
            <p className="text-[10px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-1">Format</p>
            <p className="text-sm font-medium text-[#e8e8e8]">5v5</p>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
          <p className="text-[10px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-2">Players Joined</p>
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-br from-[#3a5f3a] to-[#5a8f5a] border-2 border-[#1a3a1a] flex items-center justify-center text-[8px] text-white font-bold">
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
              <div className="w-7 h-7 rounded-full bg-[#3a5f3a]/30 border-2 border-[#1a3a1a] flex items-center justify-center text-[8px] text-[#ccff00] font-bold">
                +2
              </div>
            </div>
            <span className="text-xs text-[#8a9f8a] font-bold">6 / 10</span>
          </div>
        </div>
      </div>

      <button className="w-full mt-4 py-3 bg-gradient-to-r from-[#3a5f3a] to-[#5a8f5a] text-white rounded-xl font-semibold text-sm tracking-wider hover:from-[#4a7f4a] hover:to-[#6a9f6a] transition-all duration-500 shadow-lg shadow-[#3a5f3a]/20">
        Publish Match
      </button>
    </PremiumCard>
  );
}

/* ============ MOCKUP: SCOREBOARD ============ */
function ScoreboardMockup() {
  return (
    <PremiumCard>
      {/* Live header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] text-white font-medium tracking-wider uppercase">Live</span>
        </div>
        <span className="text-[10px] text-[#ccff00] font-bold tracking-wider font-mono">88:32</span>
      </div>

      {/* Teams & Score */}
      <div className="flex items-center justify-between py-4 mb-6">
        <div className="text-center flex-1">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#3a5f3a] to-[#5a8f5a] mx-auto mb-2 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-[#3a5f3a]/30">
            A
          </div>
          <p className="text-xs text-[#8a9f8a] tracking-wider font-bold uppercase">Team A</p>
        </div>
        <div className="px-6">
          <div className="text-5xl font-serif font-bold text-white tracking-tight">
            3 <span className="text-[#ccff00]">:</span> 2
          </div>
        </div>
        <div className="text-center flex-1">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#8B4513] to-[#a0522d] mx-auto mb-2 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-[#8B4513]/30">
            B
          </div>
          <p className="text-xs text-[#8a9f8a] tracking-wider font-bold uppercase">Team B</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-[#1a3a1a]/60 rounded-xl p-3 text-center border border-[#3a5f3a]/20">
          <p className="text-[10px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-1">Goals</p>
          <p className="text-xl font-bold text-[#ccff00]">2</p>
        </div>
        <div className="bg-[#1a3a1a]/60 rounded-xl p-3 text-center border border-[#3a5f3a]/20">
          <p className="text-[10px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-1">Assists</p>
          <p className="text-xl font-bold text-[#ccff00]">1</p>
        </div>
        <div className="bg-[#1a3a1a]/60 rounded-xl p-3 text-center border border-[#3a5f3a]/20">
          <p className="text-[10px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-1">Touches</p>
          <p className="text-xl font-bold text-white">47</p>
        </div>
      </div>

      {/* Recent events */}
      <div className="space-y-2">
        <div className="flex items-center gap-3 text-xs">
          <span className="text-[#5a8f5a] font-mono font-bold">87:12</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00]" />
          <span className="text-[#aaa]">Goal — K. Jenkins</span>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="text-[#5a8f5a] font-mono font-bold">72:05</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#3a5f3a]" />
          <span className="text-[#aaa]">Assist — K. Jenkins</span>
        </div>
      </div>
    </PremiumCard>
  );
}

/* ============ MOCKUP: CARD UPGRADE ============ */
function CardUpgradeMockup() {
  return (
    <PremiumCard>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="text-center">
          <p className="text-[10px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-1">Before</p>
          <div className="text-2xl font-bold text-[#666] font-serif">82 OVR</div>
        </div>
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#ccff00]/10">
          <ArrowUpRight className="w-5 h-5 text-[#ccff00]" />
        </div>
        <div className="text-center">
          <p className="text-[10px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-1">After</p>
          <div className="text-2xl font-bold text-[#ccff00] font-serif">89 OVR</div>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#3a5f3a] to-transparent mb-5" />

      {/* Stat bars comparison */}
      <div className="space-y-3">
        {[
          { label: "PAC", before: 78, after: 92 },
          { label: "SHO", before: 72, after: 86 },
          { label: "DRI", before: 75, after: 88 },
          { label: "PAS", before: 70, after: 81 },
        ].map((stat) => (
          <div key={stat.label}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-[#5a8f5a] uppercase tracking-widest font-bold">{stat.label}</span>
              <span className="text-xs font-bold text-[#ccff00]">+{stat.after - stat.before}</span>
            </div>
            <div className="relative h-2 rounded-full bg-[#1a3a1a] overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full rounded-full bg-[#333]"
                style={{ width: `${stat.before}%` }}
              />
              <motion.div
                className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-[#ccff00] to-[#5a8f5a]"
                initial={{ width: `${stat.before}%` }}
                animate={{ width: `${stat.after}%` }}
                transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Badges */}
      <div className="flex gap-2 mt-5">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/30">
          <TrendingUp className="w-3 h-3 text-[#ccff00]" />
          <span className="text-[10px] font-bold text-[#ccff00] uppercase tracking-wider">Level Up</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#3a5f3a]/20 border border-[#3a5f3a]/30">
          <Award className="w-3 h-3 text-[#5a8f5a]" />
          <span className="text-[10px] font-bold text-[#5a8f5a] uppercase tracking-wider">New Badge</span>
        </div>
      </div>
    </PremiumCard>
  );
}

/* ============ MOCKUP: EARNINGS ============ */
function EarningsMockup() {
  return (
    <PremiumCard>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Your Rewards</h3>
          <p className="text-xs text-[#5a8f5a] uppercase tracking-wider font-bold">This month</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-[#ccff00]/10 flex items-center justify-center text-[#ccff00]">
          <Coins className="w-5 h-5" />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-4 p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
          <div className="w-10 h-10 rounded-full bg-[#ccff00]/10 flex items-center justify-center text-[#ccff00] shrink-0">
            <Coins className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#e8e8e8]">Match Commission</p>
            <p className="text-[10px] text-[#5a8f5a] uppercase tracking-wider font-bold">Per match organized</p>
          </div>
          <span className="text-lg font-bold text-[#ccff00] shrink-0">$12.50</span>
        </div>

        <div className="flex items-center gap-4 p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
          <div className="w-10 h-10 rounded-full bg-[#c4a35a]/10 flex items-center justify-center text-[#c4a35a] shrink-0">
            <CreditCard className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#e8e8e8]">Card Rank Bonus</p>
            <p className="text-[10px] text-[#5a8f5a] uppercase tracking-wider font-bold">Gold tier reward</p>
          </div>
          <span className="text-lg font-bold text-[#c4a35a] shrink-0">$25.00</span>
        </div>

        <div className="flex items-center gap-4 p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
          <div className="w-10 h-10 rounded-full bg-[#8B4513]/10 flex items-center justify-center text-[#a0522d] shrink-0">
            <Users className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#e8e8e8]">Referral Rewards</p>
            <p className="text-[10px] text-[#5a8f5a] uppercase tracking-wider font-bold">3 friends joined</p>
          </div>
          <span className="text-lg font-bold text-[#a0522d] shrink-0">$15.00</span>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#3a5f3a]/20 flex items-center justify-between">
        <span className="text-sm font-medium text-[#8a9f8a]">Total</span>
        <span className="text-2xl font-bold text-[#ccff00]">$52.50</span>
      </div>
    </PremiumCard>
  );
}
