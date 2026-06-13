import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, User, Users, MapPin, Trophy, CreditCard, Coins } from "lucide-react";

const AUTO_ADVANCE_MS = 3500;

const steps = [
  {
    id: 1,
    icon: <User className="w-5 h-5" />,
    title: "Create Your Profile",
    subtitle: "Set your name, position, city, and initial stats.",
    mockup: <ProfileMockup />,
  },
  {
    id: 2,
    icon: <MapPin className="w-5 h-5" />,
    title: "Create a Match",
    subtitle: "Pin your pitch, set the date, pick a format, and send invites.",
    mockup: <MatchFormMockup />,
  },
  {
    id: 3,
    icon: <Trophy className="w-5 h-5" />,
    title: "Play & Track Live",
    subtitle: "Score, time, goals, and assists tracked in real time.",
    mockup: <ScoreboardMockup />,
  },
  {
    id: 4,
    icon: <CreditCard className="w-5 h-5" />,
    title: "Card Levels Up",
    subtitle: "Your digital player card evolves with every match played.",
    mockup: <CardUpgradeMockup />,
  },
  {
    id: 5,
    icon: <Coins className="w-5 h-5" />,
    title: "Earn Real Rewards",
    subtitle: "Match commissions, rank bonuses, and referral rewards.",
    mockup: <EarningsMockup />,
  },
];

export function DemoSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<number | null>(null);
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
          <div className="relative min-h-[420px] md:min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                className="absolute inset-0"
              >
                {steps[currentStep].mockup}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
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
    <div className="w-full max-w-[380px] mx-auto bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] overflow-hidden border border-[#e8e4dc]">
      {/* Phone status bar */}
      <div className="bg-[#1a1a1a] px-6 py-3 flex items-center justify-between">
        <span className="text-[10px] text-white font-medium tracking-wider">9:41</span>
        <div className="w-16 h-4 bg-[#333] rounded-full" />
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-full bg-[#333]" />
          <div className="w-3 h-3 rounded-full bg-[#333]" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Avatar */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#3a5f3a] to-[#5a8f5a] flex items-center justify-center">
            <span className="text-white text-xl font-serif font-bold">K</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#1a1a1a]">K. Jenkins</h3>
            <p className="text-xs text-[#999] uppercase tracking-wider">Striker</p>
          </div>
        </div>

        {/* Fields */}
        <div className="space-y-3">
          <div className="p-3 bg-[#f8f7f4] rounded-xl">
            <p className="text-[10px] text-[#999] uppercase tracking-wider mb-1">City</p>
            <p className="text-sm font-medium text-[#1a1a1a]">London, UK</p>
          </div>
          <div className="p-3 bg-[#f8f7f4] rounded-xl">
            <p className="text-[10px] text-[#999] uppercase tracking-wider mb-1">Position</p>
            <p className="text-sm font-medium text-[#1a1a1a]">Forward (ST)</p>
          </div>
          <div className="p-3 bg-[#f8f7f4] rounded-xl">
            <p className="text-[10px] text-[#999] uppercase tracking-wider mb-1">Primary Stats</p>
            <div className="flex gap-2 mt-2">
              <div className="px-3 py-1.5 rounded-full bg-[#3a5f3a]/10 text-[10px] font-bold text-[#3a5f3a] uppercase tracking-wider">PAC 82</div>
              <div className="px-3 py-1.5 rounded-full bg-[#3a5f3a]/10 text-[10px] font-bold text-[#3a5f3a] uppercase tracking-wider">SHO 76</div>
              <div className="px-3 py-1.5 rounded-full bg-[#3a5f3a]/10 text-[10px] font-bold text-[#3a5f3a] uppercase tracking-wider">DRI 80</div>
            </div>
          </div>
        </div>

        {/* Button */}
        <button className="w-full mt-4 py-3 bg-[#3a5f3a] text-white rounded-xl font-semibold text-sm tracking-wider">
          Create Profile
        </button>
      </div>
    </div>
  );
}

/* ============ MOCKUP: MATCH FORM ============ */
function MatchFormMockup() {
  return (
    <div className="w-full max-w-[380px] mx-auto bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] overflow-hidden border border-[#e8e4dc]">
      <div className="bg-[#1a1a1a] px-6 py-3 flex items-center justify-between">
        <span className="text-[10px] text-white font-medium tracking-wider">9:41</span>
        <div className="w-16 h-4 bg-[#333] rounded-full" />
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold text-[#1a1a1a] mb-1">Create Match</h3>
        <p className="text-xs text-[#999] mb-6">Set up your next game</p>

        <div className="space-y-4">
          <div className="p-3 bg-[#f8f7f4] rounded-xl border border-[#e8e4dc]">
            <p className="text-[10px] text-[#999] uppercase tracking-wider mb-1">Pitch</p>
            <p className="text-sm font-medium text-[#1a1a1a]">Hackney Marshes Field 3</p>
            <div className="flex items-center gap-1 mt-1 text-[#3a5f3a]">
              <MapPin className="w-3 h-3" />
              <span className="text-[10px]">East London, 0.8 mi</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-[#f8f7f4] rounded-xl border border-[#e8e4dc]">
              <p className="text-[10px] text-[#999] uppercase tracking-wider mb-1">Date</p>
              <p className="text-sm font-medium text-[#1a1a1a]">Sat, Jun 14</p>
            </div>
            <div className="p-3 bg-[#f8f7f4] rounded-xl border border-[#e8e4dc]">
              <p className="text-[10px] text-[#999] uppercase tracking-wider mb-1">Format</p>
              <p className="text-sm font-medium text-[#1a1a1a]">5v5</p>
            </div>
          </div>

          <div className="p-3 bg-[#f8f7f4] rounded-xl border border-[#e8e4dc]">
            <p className="text-[10px] text-[#999] uppercase tracking-wider mb-2">Players Joined</p>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-br from-[#3a5f3a] to-[#5a8f5a] border-2 border-white flex items-center justify-center text-[8px] text-white font-bold">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
                <div className="w-7 h-7 rounded-full bg-[#e8e4dc] border-2 border-white flex items-center justify-center text-[8px] text-[#666] font-bold">
                  +2
                </div>
              </div>
              <span className="text-xs text-[#999]">6 / 10</span>
            </div>
          </div>
        </div>

        <button className="w-full mt-4 py-3 bg-[#3a5f3a] text-white rounded-xl font-semibold text-sm tracking-wider">
          Publish Match
        </button>
      </div>
    </div>
  );
}

/* ============ MOCKUP: SCOREBOARD ============ */
function ScoreboardMockup() {
  return (
    <div className="w-full max-w-[380px] mx-auto bg-[#1a1a1a] rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] overflow-hidden border border-[#333]">
      <div className="px-6 py-3 flex items-center justify-between">
        <span className="text-[10px] text-white font-medium tracking-wider">Live</span>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] text-[#999] tracking-wider">88:32</span>
        </div>
      </div>

      <div className="px-6 pb-6">
        {/* Teams */}
        <div className="flex items-center justify-between py-6">
          <div className="text-center flex-1">
            <div className="w-12 h-12 rounded-full bg-[#3a5f3a] mx-auto mb-2 flex items-center justify-center text-white font-bold text-sm">
              A
            </div>
            <p className="text-xs text-[#999] tracking-wider">Team A</p>
          </div>
          <div className="px-6">
            <div className="text-4xl font-serif font-bold text-white tracking-tight">
              3 <span className="text-[#3a5f3a]">:</span> 2
            </div>
          </div>
          <div className="text-center flex-1">
            <div className="w-12 h-12 rounded-full bg-[#8B4513] mx-auto mb-2 flex items-center justify-center text-white font-bold text-sm">
              B
            </div>
            <p className="text-xs text-[#999] tracking-wider">Team B</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-[#222] rounded-xl p-3 text-center">
            <p className="text-[10px] text-[#999] uppercase tracking-wider mb-1">Goals</p>
            <p className="text-xl font-bold text-[#ccff00]">2</p>
          </div>
          <div className="bg-[#222] rounded-xl p-3 text-center">
            <p className="text-[10px] text-[#999] uppercase tracking-wider mb-1">Assists</p>
            <p className="text-xl font-bold text-[#ccff00]">1</p>
          </div>
          <div className="bg-[#222] rounded-xl p-3 text-center">
            <p className="text-[10px] text-[#999] uppercase tracking-wider mb-1">Touches</p>
            <p className="text-xl font-bold text-white">47</p>
          </div>
        </div>

        {/* Recent events */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-3 text-xs">
            <span className="text-[#999] font-mono">87:12</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00]" />
            <span className="text-[#aaa]">Goal — K. Jenkins</span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="text-[#999] font-mono">72:05</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#3a5f3a]" />
            <span className="text-[#aaa]">Assist — K. Jenkins</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============ MOCKUP: CARD UPGRADE ============ */
function CardUpgradeMockup() {
  return (
    <div className="w-full max-w-[380px] mx-auto">
      <div className="bg-[#1a1a1a] rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] overflow-hidden border border-[#333] p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-[10px] text-[#999] uppercase tracking-wider">Before</p>
            <div className="text-2xl font-bold text-[#666] font-serif">82 OVR</div>
          </div>
          <div className="flex items-center gap-2">
            <ChevronRight className="w-4 h-4 text-[#3a5f3a]" />
          </div>
          <div className="text-right">
            <p className="text-[10px] text-[#999] uppercase tracking-wider">After</p>
            <div className="text-2xl font-bold text-[#ccff00] font-serif">89 OVR</div>
          </div>
        </div>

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
                <span className="text-[10px] text-[#999] uppercase tracking-wider font-bold">{stat.label}</span>
                <span className="text-xs font-bold text-[#ccff00]">+{stat.after - stat.before}</span>
              </div>
              <div className="relative h-2 rounded-full bg-[#333]">
                <div
                  className="absolute top-0 left-0 h-full rounded-full bg-[#666]"
                  style={{ width: `${stat.before}%` }}
                />
                <motion.div
                  className="absolute top-0 left-0 h-full rounded-full bg-[#ccff00]"
                  initial={{ width: `${stat.before}%` }}
                  animate={{ width: `${stat.after}%` }}
                  transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Badges */}
        <div className="flex gap-2 mt-6">
          <div className="px-3 py-1.5 rounded-full bg-[#ccff00]/10 text-[10px] font-bold text-[#ccff00] uppercase tracking-wider">
            Level Up
          </div>
          <div className="px-3 py-1.5 rounded-full bg-[#3a5f3a]/20 text-[10px] font-bold text-[#5a8f5a] uppercase tracking-wider">
            New Badge
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============ MOCKUP: EARNINGS ============ */
function EarningsMockup() {
  return (
    <div className="w-full max-w-[380px] mx-auto bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] overflow-hidden border border-[#e8e4dc] p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-[#1a1a1a] mb-1">Your Rewards</h3>
        <p className="text-xs text-[#999]">This month</p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-4 p-4 bg-[#f8f7f4] rounded-xl border border-[#e8e4dc]">
          <div className="w-10 h-10 rounded-full bg-[#3a5f3a]/10 flex items-center justify-center text-[#3a5f3a]">
            <Coins className="w-4 h-4" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-[#1a1a1a]">Match Commission</p>
            <p className="text-[10px] text-[#999] uppercase tracking-wider">Per match organized</p>
          </div>
          <span className="text-lg font-bold text-[#3a5f3a]">$12.50</span>
        </div>

        <div className="flex items-center gap-4 p-4 bg-[#f8f7f4] rounded-xl border border-[#e8e4dc]">
          <div className="w-10 h-10 rounded-full bg-[#c4a35a]/10 flex items-center justify-center text-[#c4a35a]">
            <CreditCard className="w-4 h-4" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-[#1a1a1a]">Card Rank Bonus</p>
            <p className="text-[10px] text-[#999] uppercase tracking-wider">Gold tier reward</p>
          </div>
          <span className="text-lg font-bold text-[#c4a35a]">$25.00</span>
        </div>

        <div className="flex items-center gap-4 p-4 bg-[#f8f7f4] rounded-xl border border-[#e8e4dc]">
          <div className="w-10 h-10 rounded-full bg-[#8B4513]/10 flex items-center justify-center text-[#8B4513]">
            <Users className="w-4 h-4" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-[#1a1a1a]">Referral Rewards</p>
            <p className="text-[10px] text-[#999] uppercase tracking-wider">3 friends joined</p>
          </div>
          <span className="text-lg font-bold text-[#8B4513]">$15.00</span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[#e8e4dc] flex items-center justify-between">
        <span className="text-sm font-medium text-[#666]">Total</span>
        <span className="text-2xl font-bold text-[#1a1a1a]">$52.50</span>
      </div>
    </div>
  );
}
