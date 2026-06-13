import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ChevronLeft, ChevronRight, User, MapPin, Trophy, CreditCard, Coins, Zap, Shield, ArrowUpRight, TrendingUp, Award, Users } from "lucide-react";

const AUTO_ADVANCE_MS = 4000;

/* ============ STEP DATA ============ */
const steps = [
  {
    id: 1,
    num: "01",
    icon: <User className="w-5 h-5" />,
    title: "Create Your Profile",
    subtitle: "Set your name, position, city, and initial stats.",
    mockup: ProfileMockup,
  },
  {
    id: 2,
    num: "02",
    icon: <MapPin className="w-5 h-5" />,
    title: "Create a Match",
    subtitle: "Pin your pitch, set the date, pick a format, and send invites.",
    mockup: MatchFormMockup,
  },
  {
    id: 3,
    num: "03",
    icon: <Trophy className="w-5 h-5" />,
    title: "Play & Track Live",
    subtitle: "Score, time, goals, and assists tracked in real time.",
    mockup: ScoreboardMockup,
  },
  {
    id: 4,
    num: "04",
    icon: <CreditCard className="w-5 h-5" />,
    title: "Card Levels Up",
    subtitle: "Your digital player card evolves with every match played.",
    mockup: CardUpgradeMockup,
  },
  {
    id: 5,
    num: "05",
    icon: <Coins className="w-5 h-5" />,
    title: "Earn Real Rewards",
    subtitle: "Match commissions, rank bonuses, and referral rewards.",
    mockup: EarningsMockup,
  },
];

/* ============ MAIN SECTION ============ */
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

  const goPrev = () => goTo((currentStep - 1 + steps.length) % steps.length);
  const goNext = () => goTo((currentStep + 1) % steps.length);

  const CurrentMockup = steps[currentStep].mockup;

  return (
    <section
      id="demo"
      className="py-24 md:py-40 px-6 md:px-12 bg-[#f2f0ec]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#999] mb-3">
            The Journey
          </p>
          <h2 className="text-[clamp(2.5rem,7vw,6rem)] font-serif font-normal leading-[0.95] tracking-tight text-[#1a1a1a]">
            How It Works
          </h2>
        </div>

        {/* Progress line */}
        <div className="mb-10 h-px bg-[#d4d0c8] w-full relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-[#3a5f3a]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20 items-center">

          {/* LEFT — step list */}
          <div className="flex flex-col gap-0">
            {steps.map((step, i) => {
              const isActive = i === currentStep;
              const isPast = i < currentStep;
              return (
                <button
                  key={step.id}
                  onClick={() => goTo(i)}
                  data-cursor-hover
                  className="group text-left w-full focus:outline-none"
                >
                  <div
                    className={`flex items-start gap-5 py-5 border-b border-[#d4d0c8] transition-all duration-500 ${
                      isActive ? "opacity-100" : "opacity-40 hover:opacity-70"
                    }`}
                  >
                    {/* Step indicator */}
                    <div className="flex flex-col items-center shrink-0 pt-1">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 text-sm font-bold ${
                          isActive
                            ? "bg-[#3a5f3a] text-white shadow-lg shadow-[#3a5f3a]/30"
                            : isPast
                            ? "bg-[#3a5f3a]/20 text-[#3a5f3a]"
                            : "bg-[#e8e4dc] text-[#999]"
                        }`}
                      >
                        {isPast ? (
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <span className="text-[10px] font-semibold tracking-wider">{step.num}</span>
                        )}
                      </div>
                      {i < steps.length - 1 && (
                        <div
                          className={`w-px flex-1 mt-2 min-h-[20px] transition-all duration-700 ${
                            isPast ? "bg-[#3a5f3a]/40" : "bg-[#d4d0c8]"
                          }`}
                          style={{ minHeight: 20 }}
                        />
                      )}
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0 pb-2">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`transition-colors duration-500 ${
                            isActive ? "text-[#3a5f3a]" : "text-[#aaa]"
                          }`}
                        >
                          {step.icon}
                        </span>
                        <h3
                          className={`text-base md:text-lg font-semibold leading-snug transition-colors duration-500 ${
                            isActive ? "text-[#1a1a1a]" : "text-[#555]"
                          }`}
                        >
                          {step.title}
                        </h3>
                      </div>
                      <p
                        className={`text-sm leading-relaxed transition-all duration-500 ${
                          isActive ? "text-[#666] max-h-20 opacity-100" : "text-[#999] max-h-0 overflow-hidden opacity-0"
                        }`}
                      >
                        {step.subtitle}
                      </p>
                      {/* Active step progress bar */}
                      {isActive && (
                        <div className="mt-3 h-0.5 bg-[#d4d0c8] w-full relative overflow-hidden rounded-full">
                          <motion.div
                            className="absolute top-0 left-0 h-full bg-[#3a5f3a] rounded-full"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}

            {/* Nav controls */}
            <div className="flex items-center gap-3 mt-6">
              <button
                onClick={goPrev}
                className="w-10 h-10 rounded-full border border-[#d4d0c8] flex items-center justify-center text-[#666] hover:border-[#3a5f3a] hover:text-[#3a5f3a] transition-all duration-300"
                data-cursor-hover
                data-testid="button-demo-prev"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={goNext}
                className="w-10 h-10 rounded-full border border-[#d4d0c8] flex items-center justify-center text-[#666] hover:border-[#3a5f3a] hover:text-[#3a5f3a] transition-all duration-300"
                data-cursor-hover
                data-testid="button-demo-next"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5 ml-2">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      i === currentStep ? "bg-[#3a5f3a] w-6" : "bg-[#d4d0c8] w-1.5 hover:bg-[#999]"
                    }`}
                    data-cursor-hover
                    data-testid={`dot-demo-${i}`}
                  />
                ))}
              </div>
              <span className="text-xs font-medium text-[#999] ml-auto tabular-nums">
                {String(currentStep + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* RIGHT — mockup card */}
          <div className="flex items-center justify-center py-8 lg:py-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -24, scale: 0.97 }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                className="w-full max-w-[420px]"
              >
                <CurrentMockup />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ PREMIUM CARD WRAPPER ============ */
function PremiumCard({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className="relative w-full rounded-3xl cursor-none group"
      data-cursor-hover
    >
      {/* Outer glow */}
      <div className="absolute -inset-[2px] rounded-3xl bg-gradient-to-br from-[#3a5f3a] via-[#5a8f5a] to-[#3a5f3a] opacity-50 blur-md group-hover:opacity-90 transition-opacity duration-700 pointer-events-none" />

      {/* Card body */}
      <div className="relative rounded-3xl p-[2px] bg-gradient-to-br from-[#3a5f3a]/80 via-[#4a7f4a]/40 to-[#2a4f2a]/80">
        <div
          className="relative rounded-[calc(1.5rem-2px)] overflow-hidden p-6"
          style={{
            background: "linear-gradient(145deg, #1a3a1a 0%, #0f2f0f 50%, #1a3a1a 100%)",
            transform: "translateZ(20px)",
          }}
        >
          {/* Pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, #5a8f5a 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />

          {/* Shield watermark */}
          <div className="absolute top-3 right-3 opacity-[0.08] pointer-events-none">
            <Shield className="w-28 h-28 text-[#5a8f5a]" />
          </div>

          {/* Shine */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.03] to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-20" />

          {/* Bottom glow line */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#ccff00] to-transparent opacity-30 group-hover:opacity-70 transition-opacity duration-700 pointer-events-none" />

          {/* Content */}
          <div className="relative z-10">
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ============ MOCKUP: PROFILE ============ */
function ProfileMockup() {
  return (
    <PremiumCard>
      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#ccff00] to-[#5a8f5a] flex items-center justify-center shadow-lg shadow-[#ccff00]/20 shrink-0">
          <span className="text-[#1a3a1a] text-xl font-serif font-bold">K</span>
        </div>
        <div>
          <h3 className="text-base font-semibold text-white">K. Jenkins</h3>
          <p className="text-[10px] text-[#5a8f5a] uppercase tracking-wider font-bold">Elite Striker</p>
        </div>
        <div className="ml-auto flex flex-col items-center gap-1 shrink-0">
          <div className="w-8 h-8 rounded-full bg-[#ccff00] flex items-center justify-center">
            <Zap className="w-4 h-4 text-[#1a3a1a]" fill="currentColor" />
          </div>
          <span className="text-[10px] font-bold tracking-widest text-[#8a9f8a]">ST</span>
        </div>
      </div>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#3a5f3a] to-transparent mb-4" />

      <div className="space-y-2.5">
        <div className="p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
          <p className="text-[9px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-0.5">City</p>
          <p className="text-sm font-medium text-[#e8e8e8]">London, UK</p>
        </div>
        <div className="p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
          <p className="text-[9px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-0.5">Position</p>
          <p className="text-sm font-medium text-[#e8e8e8]">Forward (ST)</p>
        </div>
        <div className="p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
          <p className="text-[9px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-1.5">Primary Stats</p>
          <div className="flex gap-2 flex-wrap">
            {["PAC 82", "SHO 76", "DRI 80"].map(s => (
              <div key={s} className="px-2.5 py-1 rounded-full bg-[#ccff00]/10 text-[9px] font-bold text-[#ccff00] uppercase tracking-wider">{s}</div>
            ))}
          </div>
        </div>
      </div>

      <button className="w-full mt-4 py-2.5 bg-gradient-to-r from-[#3a5f3a] to-[#5a8f5a] text-white rounded-xl font-semibold text-sm tracking-wider transition-all duration-500">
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
          <h3 className="text-base font-semibold text-white">Create Match</h3>
          <p className="text-[10px] text-[#5a8f5a] uppercase tracking-wider font-bold">Set up your next game</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-[#ccff00]/10 flex items-center justify-center text-[#ccff00]">
          <MapPin className="w-5 h-5" />
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
          <p className="text-[9px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-0.5">Pitch</p>
          <p className="text-sm font-medium text-[#e8e8e8]">Hackney Marshes Field 3</p>
          <div className="flex items-center gap-1 mt-1 text-[#ccff00]">
            <MapPin className="w-3 h-3" />
            <span className="text-[9px] font-bold">East London, 0.8 mi</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
            <p className="text-[9px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-0.5">Date</p>
            <p className="text-sm font-medium text-[#e8e8e8]">Sat, Jun 14</p>
          </div>
          <div className="p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
            <p className="text-[9px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-0.5">Format</p>
            <p className="text-sm font-medium text-[#e8e8e8]">5v5</p>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
          <p className="text-[9px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-1.5">Players Joined</p>
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-br from-[#3a5f3a] to-[#5a8f5a] border-2 border-[#1a3a1a] flex items-center justify-center text-[8px] text-white font-bold">
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
              <div className="w-7 h-7 rounded-full bg-[#3a5f3a]/30 border-2 border-[#1a3a1a] flex items-center justify-center text-[8px] text-[#ccff00] font-bold">+2</div>
            </div>
            <span className="text-xs text-[#8a9f8a] font-bold">6 / 10</span>
          </div>
        </div>
      </div>

      <button className="w-full mt-4 py-2.5 bg-gradient-to-r from-[#3a5f3a] to-[#5a8f5a] text-white rounded-xl font-semibold text-sm tracking-wider transition-all duration-500">
        Publish Match
      </button>
    </PremiumCard>
  );
}

/* ============ MOCKUP: SCOREBOARD ============ */
function ScoreboardMockup() {
  return (
    <PremiumCard>
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] text-white font-medium tracking-wider uppercase">Live</span>
        </div>
        <span className="text-[10px] text-[#ccff00] font-bold tracking-wider font-mono">88:32</span>
      </div>

      <div className="flex items-center justify-between py-4 mb-5">
        <div className="text-center flex-1">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3a5f3a] to-[#5a8f5a] mx-auto mb-2 flex items-center justify-center text-white font-bold text-base shadow-lg shadow-[#3a5f3a]/30">A</div>
          <p className="text-[9px] text-[#8a9f8a] tracking-wider font-bold uppercase">Team A</p>
        </div>
        <div className="px-4">
          <div className="text-4xl font-serif font-bold text-white tracking-tight">3 <span className="text-[#ccff00]">:</span> 2</div>
        </div>
        <div className="text-center flex-1">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8B4513] to-[#a0522d] mx-auto mb-2 flex items-center justify-center text-white font-bold text-base shadow-lg shadow-[#8B4513]/30">B</div>
          <p className="text-[9px] text-[#8a9f8a] tracking-wider font-bold uppercase">Team B</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {[["Goals","2","#ccff00"],["Assists","1","#ccff00"],["Touches","47","white"]].map(([label, val, color]) => (
          <div key={label} className="bg-[#1a3a1a]/60 rounded-xl p-2.5 text-center border border-[#3a5f3a]/20">
            <p className="text-[9px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-1">{label}</p>
            <p className="text-lg font-bold" style={{ color }}>{val}</p>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {[["87:12","Goal — K. Jenkins"],["72:05","Assist — K. Jenkins"]].map(([time, event]) => (
          <div key={time} className="flex items-center gap-3 text-xs">
            <span className="text-[#5a8f5a] font-mono font-bold text-[10px]">{time}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00] shrink-0" />
            <span className="text-[#aaa]">{event}</span>
          </div>
        ))}
      </div>
    </PremiumCard>
  );
}

/* ============ MOCKUP: CARD UPGRADE ============ */
function CardUpgradeMockup() {
  return (
    <PremiumCard>
      <div className="flex items-center justify-between mb-5">
        <div className="text-center">
          <p className="text-[9px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-0.5">Before</p>
          <div className="text-2xl font-bold text-[#666] font-serif">82 OVR</div>
        </div>
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#ccff00]/10">
          <ArrowUpRight className="w-5 h-5 text-[#ccff00]" />
        </div>
        <div className="text-center">
          <p className="text-[9px] text-[#5a8f5a] uppercase tracking-widest font-bold mb-0.5">After</p>
          <div className="text-2xl font-bold text-[#ccff00] font-serif">89 OVR</div>
        </div>
      </div>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#3a5f3a] to-transparent mb-4" />

      <div className="space-y-3">
        {[
          { label: "PAC", before: 78, after: 92 },
          { label: "SHO", before: 72, after: 86 },
          { label: "DRI", before: 75, after: 88 },
          { label: "PAS", before: 70, after: 81 },
        ].map((stat) => (
          <div key={stat.label}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[9px] text-[#5a8f5a] uppercase tracking-widest font-bold">{stat.label}</span>
              <span className="text-[10px] font-bold text-[#ccff00]">+{stat.after - stat.before}</span>
            </div>
            <div className="relative h-1.5 rounded-full bg-[#1a3a1a] overflow-hidden">
              <div className="absolute top-0 left-0 h-full rounded-full bg-[#333]" style={{ width: `${stat.before}%` }} />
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

      <div className="flex gap-2 mt-5">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/30">
          <TrendingUp className="w-3 h-3 text-[#ccff00]" />
          <span className="text-[9px] font-bold text-[#ccff00] uppercase tracking-wider">Level Up</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#3a5f3a]/20 border border-[#3a5f3a]/30">
          <Award className="w-3 h-3 text-[#5a8f5a]" />
          <span className="text-[9px] font-bold text-[#5a8f5a] uppercase tracking-wider">New Badge</span>
        </div>
      </div>
    </PremiumCard>
  );
}

/* ============ MOCKUP: EARNINGS ============ */
function EarningsMockup() {
  return (
    <PremiumCard>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold text-white">Your Rewards</h3>
          <p className="text-[10px] text-[#5a8f5a] uppercase tracking-wider font-bold">This month</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-[#ccff00]/10 flex items-center justify-center text-[#ccff00]">
          <Coins className="w-5 h-5" />
        </div>
      </div>

      <div className="space-y-2.5">
        {[
          { icon: <Coins className="w-4 h-4" />, iconBg: "#ccff00", label: "Match Commission", sub: "Per match organized", val: "$12.50", valColor: "#ccff00" },
          { icon: <CreditCard className="w-4 h-4" />, iconBg: "#c4a35a", label: "Card Rank Bonus", sub: "Gold tier reward", val: "$25.00", valColor: "#c4a35a" },
          { icon: <Users className="w-4 h-4" />, iconBg: "#a0522d", label: "Referral Rewards", sub: "3 friends joined", val: "$15.00", valColor: "#a0522d" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-[#1a3a1a]/60 border border-[#3a5f3a]/20">
            <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${item.iconBg}15`, color: item.iconBg }}>
              {item.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#e8e8e8] leading-tight">{item.label}</p>
              <p className="text-[9px] text-[#5a8f5a] uppercase tracking-wider font-bold mt-0.5">{item.sub}</p>
            </div>
            <span className="text-base font-bold shrink-0" style={{ color: item.valColor }}>{item.val}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-[#3a5f3a]/20 flex items-center justify-between">
        <span className="text-sm font-medium text-[#8a9f8a]">Total</span>
        <span className="text-2xl font-bold text-[#ccff00]">$52.50</span>
      </div>
    </PremiumCard>
  );
}
