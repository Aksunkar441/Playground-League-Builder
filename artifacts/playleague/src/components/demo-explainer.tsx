import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, User, MapPin, Trophy, CreditCard, DollarSign, Users, Calendar, Clock, Target, Zap, ArrowRight } from "lucide-react";

interface DemoStep {
  number: number;
  title: string;
  description: string;
  visual: React.ReactNode;
}

export function DemoExplainer() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const steps: DemoStep[] = [
    {
      number: 1,
      title: "Create your player profile",
      description: "Sign up, choose your position, and set your city. Your journey starts here.",
      visual: (
        <div className="w-full max-w-[280px] mx-auto bg-[#111] rounded-3xl border border-[#1a1a1a] p-5 shadow-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-[#1D9E75]/20 flex items-center justify-center">
              <User className="w-5 h-5 text-[#1D9E75]" />
            </div>
            <div>
              <div className="text-white font-semibold text-sm">Alex M.</div>
              <div className="text-[#666] text-xs">Striker, Moscow</div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-[#666]">Position</span>
              <span className="text-[#1D9E75] font-medium">Forward</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[#666]">City</span>
              <span className="text-white font-medium">Moscow</span>
            </div>
            <div className="h-px bg-[#1a1a1a]" />
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-[#1D9E75] font-bold text-sm">72</div>
                <div className="text-[#666] text-[10px]">Rating</div>
              </div>
              <div>
                <div className="text-white font-bold text-sm">12</div>
                <div className="text-[#666] text-[10px]">Games</div>
              </div>
              <div>
                <div className="text-white font-bold text-sm">8</div>
                <div className="text-[#666] text-[10px]">Goals</div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: 2,
      title: "Add your pitch & create a match",
      description: "Drop a pin on the map, set the date, format, and watch players join.",
      visual: (
        <div className="w-full max-w-[280px] mx-auto bg-[#111] rounded-3xl border border-[#1a1a1a] p-5 shadow-2xl">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-4 h-4 text-[#1D9E75]" />
            <span className="text-white font-semibold text-sm">Create Match</span>
          </div>
          <div className="space-y-3">
            <div className="bg-[#0a0a0a] rounded-xl p-3">
              <div className="text-[#666] text-[10px] uppercase tracking-wider mb-1">Pitch</div>
              <div className="text-white text-sm font-medium">Red Square Field</div>
            </div>
            <div className="flex gap-2">
              <div className="bg-[#0a0a0a] rounded-xl p-3 flex-1">
                <div className="text-[#666] text-[10px] uppercase tracking-wider mb-1">Date</div>
                <div className="text-white text-sm font-medium flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-[#1D9E75]" />
                  Today
                </div>
              </div>
              <div className="bg-[#0a0a0a] rounded-xl p-3 flex-1">
                <div className="text-[#666] text-[10px] uppercase tracking-wider mb-1">Format</div>
                <div className="text-white text-sm font-medium">5v5</div>
              </div>
            </div>
            <div className="bg-[#0a0a0a] rounded-xl p-3">
              <div className="flex items-center justify-between">
                <div className="text-[#666] text-[10px] uppercase tracking-wider">Players joined</div>
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full bg-[#1D9E75]/30 border border-[#111] flex items-center justify-center text-[10px] text-[#1D9E75]">
                      {i}
                    </div>
                  ))}
                  <div className="w-6 h-6 rounded-full bg-[#1a1a1a] border border-[#111] flex items-center justify-center text-[10px] text-[#666]">
                    +3
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: 3,
      title: "Play — stats tracked live",
      description: "Real-time scoreboard tracks goals, assists, and time. Every moment counts.",
      visual: (
        <div className="w-full max-w-[280px] mx-auto bg-[#111] rounded-3xl border border-[#1a1a1a] p-5 shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-red-500 text-xs font-semibold uppercase tracking-wider">Live</span>
            </div>
            <div className="flex items-center gap-1 text-[#666] text-xs">
              <Clock className="w-3 h-3" />
              67:32
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="text-center">
              <div className="text-white font-bold text-lg">Team A</div>
              <div className="text-[#666] text-xs">4 players</div>
            </div>
            <div className="bg-[#0a0a0a] rounded-xl px-4 py-2">
              <div className="text-2xl font-black text-[#1D9E75]">3 : 2</div>
            </div>
            <div className="text-center">
              <div className="text-white font-bold text-lg">Team B</div>
              <div className="text-[#666] text-xs">5 players</div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs">
              <Target className="w-3 h-3 text-[#EF9F27]" />
              <span className="text-[#888]">Alex M. scored a goal</span>
              <span className="text-[#666] ml-auto">65:12</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Zap className="w-3 h-3 text-[#1D9E75]" />
              <span className="text-[#888]">Assist: Dima K.</span>
              <span className="text-[#666] ml-auto">65:12</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: 4,
      title: "Your card levels up",
      description: "Every match upgrades your FIFA-style card. Rating, stats, and shine — all evolve.",
      visual: (
        <div className="w-full max-w-[260px] mx-auto">
          <div className="relative bg-[#111] rounded-2xl border-2 border-[#EF9F27] p-5 shadow-[0_0_30px_rgba(239,159,39,0.2)] card-shine">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#EF9F27] text-[#0a0a0a] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Gold
            </div>
            <div className="flex justify-between items-start mb-3">
              <div className="text-center">
                <div className="text-3xl font-black text-[#EF9F27]">92</div>
                <div className="text-[10px] text-[#666] uppercase tracking-wider">OVR</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-[#888]">ST</div>
                <div className="text-[10px] text-[#666]">Forward</div>
              </div>
            </div>
            <div className="text-center mb-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#1D9E75]/20 flex items-center justify-center mb-2">
                <span className="text-[#1D9E75] font-bold text-lg">AM</span>
              </div>
              <div className="text-white font-bold text-sm">Alex M.</div>
            </div>
            <div className="h-px bg-[#EF9F27]/30 mb-3" />
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-[#EF9F27] font-bold text-sm">14</div>
                <div className="text-[10px] text-[#666]">Goals</div>
              </div>
              <div>
                <div className="text-white font-bold text-sm">18</div>
                <div className="text-[10px] text-[#666]">Games</div>
              </div>
              <div>
                <div className="text-[#1D9E75] font-bold text-sm">78%</div>
                <div className="text-[10px] text-[#666]">Win</div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: 5,
      title: "Earn real money",
      description: "Host matches, earn commissions. Your card rank and referrals boost your income.",
      visual: (
        <div className="w-full max-w-[280px] mx-auto bg-[#111] rounded-3xl border border-[#1a1a1a] p-5 shadow-2xl">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-4 h-4 text-[#1D9E75]" />
            <span className="text-white font-semibold text-sm">Your Earnings</span>
          </div>
          <div className="text-3xl font-black text-[#1D9E75] mb-4">12,450 ₽</div>
          <div className="space-y-3">
            <div className="flex items-center gap-3 bg-[#0a0a0a] rounded-xl p-3">
              <div className="w-8 h-8 rounded-full bg-[#1D9E75]/20 flex items-center justify-center">
                <Trophy className="w-4 h-4 text-[#1D9E75]" />
              </div>
              <div className="flex-1">
                <div className="text-white text-xs font-medium">Per match commission</div>
                <div className="text-[#666] text-[10px]">250 ₽ per hosted game</div>
              </div>
              <div className="text-[#1D9E75] font-bold text-sm">7,500 ₽</div>
            </div>
            <div className="flex items-center gap-3 bg-[#0a0a0a] rounded-xl p-3">
              <div className="w-8 h-8 rounded-full bg-[#EF9F27]/20 flex items-center justify-center">
                <CreditCard className="w-4 h-4 text-[#EF9F27]" />
              </div>
              <div className="flex-1">
                <div className="text-white text-xs font-medium">Card rank bonus</div>
                <div className="text-[#666] text-[10px]">Gold tier multiplier</div>
              </div>
              <div className="text-[#EF9F27] font-bold text-sm">3,200 ₽</div>
            </div>
            <div className="flex items-center gap-3 bg-[#0a0a0a] rounded-xl p-3">
              <div className="w-8 h-8 rounded-full bg-[#3b82f6]/20 flex items-center justify-center">
                <Users className="w-4 h-4 text-[#3b82f6]" />
              </div>
              <div className="flex-1">
                <div className="text-white text-xs font-medium">Referral rewards</div>
                <div className="text-[#666] text-[10px]">12 friends joined</div>
              </div>
              <div className="text-[#3b82f6] font-bold text-sm">1,750 ₽</div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const startAutoPlay = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (progressRef.current) clearInterval(progressRef.current);
    
    setProgress(0);
    
    progressRef.current = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100;
        return prev + (100 / 350);
      });
    }, 10);

    intervalRef.current = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % steps.length);
      setProgress(0);
    }, 3500);
  }, [steps.length]);

  const stopAutoPlay = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (progressRef.current) clearInterval(progressRef.current);
  }, []);

  useEffect(() => {
    if (!isPaused) {
      startAutoPlay();
    } else {
      stopAutoPlay();
    }
    return () => stopAutoPlay();
  }, [isPaused, startAutoPlay, stopAutoPlay]);

  useEffect(() => {
    setProgress(0);
    if (!isPaused) {
      startAutoPlay();
    }
  }, [currentStep, isPaused, startAutoPlay]);

  const goToStep = (index: number) => {
    setIsPaused(true);
    setCurrentStep(index);
    setProgress(0);
  };

  const goNext = () => {
    setIsPaused(true);
    setCurrentStep(prev => (prev + 1) % steps.length);
    setProgress(0);
  };

  const goPrev = () => {
    setIsPaused(true);
    setCurrentStep(prev => (prev - 1 + steps.length) % steps.length);
    setProgress(0);
  };

  return (
    <div className="w-full max-w-[900px] mx-auto">
      {/* Progress bar */}
      <div className="w-full h-1 bg-[#1a1a1a] rounded-full mb-8 overflow-hidden">
        <div
          className="h-full bg-[#1D9E75] rounded-full transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Step content */}
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center min-h-[400px]">
        {/* Left: Visual */}
        <div className="order-2 md:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {steps[currentStep].visual}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Text */}
        <div className="order-1 md:order-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#1D9E75] flex items-center justify-center text-[#0a0a0a] font-bold text-sm">
                  {steps[currentStep].number}
                </div>
                <div className="h-px flex-1 bg-[#1a1a1a]" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                {steps[currentStep].title}
              </h3>
              <p className="text-[#888] text-lg leading-relaxed">
                {steps[currentStep].description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-10">
        <button
          onClick={goPrev}
          className="w-10 h-10 rounded-full border border-[#1a1a1a] flex items-center justify-center text-[#888] hover:text-white hover:border-[#333] transition-all duration-300"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => goToStep(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === currentStep
                  ? "bg-[#1D9E75] w-8"
                  : "bg-[#1a1a1a] hover:bg-[#333]"
              }`}
            />
          ))}
        </div>

        <button
          onClick={goNext}
          className="w-10 h-10 rounded-full border border-[#1a1a1a] flex items-center justify-center text-[#888] hover:text-white hover:border-[#333] transition-all duration-300"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Resume autoplay hint */}
      {isPaused && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setIsPaused(false)}
          className="flex items-center gap-2 mx-auto mt-4 text-[#666] text-sm hover:text-[#1D9E75] transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          Resume autoplay
        </motion.button>
      )}
    </div>
  );
}
