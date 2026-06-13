import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { DemoExplainer } from "@/components/demo-explainer";
import { PlayerCardsSection } from "@/components/player-cards";
import { EarnSection } from "@/components/earn-section";
import { SportsChips } from "@/components/sports-chips";
import { Footer } from "@/components/footer";
import { ArrowRight, Play, ChevronDown, Zap, Globe, Users } from "lucide-react";

function ScrollReveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const demoRef = useRef<HTMLDivElement>(null);

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <main>
        {/* ============ HERO ============ */}
        <section className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 overflow-hidden">
          {/* Background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1D9E75]/5 rounded-full blur-[120px] pointer-events-none" />

          <div className="relative z-10 max-w-[900px] mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111] border border-[#1a1a1a] text-[#666] text-xs font-medium uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1D9E75] animate-pulse" />
                The streets are calling
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-[clamp(3rem,10vw,7rem)] font-black leading-[0.9] tracking-tighter mb-4"
            >
              PlayLeague
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-[clamp(1.2rem,3vw,2rem)] font-medium text-[#666] mb-2"
            >
              your city. your league.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-[#888] text-lg max-w-lg mx-auto mb-10 leading-relaxed"
            >
              Create matches at your local pitch. Track stats. Earn money. Build your player card and climb from the street to the pro stage.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button
                onClick={scrollToDemo}
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-[#1D9E75] text-[#0a0a0a] rounded-full font-semibold text-sm hover:bg-[#1D9E75]/90 transition-all duration-300"
              >
                <Play className="w-4 h-4" />
                Watch Demo
              </button>
              <a
                href="#cards"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-[#111] text-white border border-[#1a1a1a] rounded-full font-semibold text-sm hover:border-[#333] transition-all duration-300"
              >
                View Cards
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#666]"
          >
            <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </motion.div>
        </section>

        {/* ============ DEMO / HOW IT WORKS ============ */}
        <section
          id="demo"
          ref={demoRef}
          className="py-24 md:py-32 px-6 border-t border-[#1a1a1a]"
        >
          <div className="max-w-[1100px] mx-auto">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">
                Как это работает
              </h2>
              <p className="text-[#666] text-lg">How it works — 5 steps to your first match</p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <DemoExplainer />
            </ScrollReveal>
          </div>
        </section>

        {/* ============ PLAYER CARDS ============ */}
        <section id="cards" className="py-24 md:py-32 px-6 border-t border-[#1a1a1a]">
          <div className="max-w-[1100px] mx-auto">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">
                Your Player Card
              </h2>
              <p className="text-[#666] text-lg">Track progress. Climb ranks. Gold, Silver, Bronze.</p>
            </ScrollReveal>

            <PlayerCardsSection />
          </div>
        </section>

        {/* ============ EARN SECTION ============ */}
        <section id="earn" className="py-24 md:py-32 px-6 border-t border-[#1a1a1a]">
          <div className="max-w-[1100px] mx-auto">
            <EarnSection />
          </div>
        </section>

        {/* ============ SPORTS CHIPS ============ */}
        <section id="sports" className="py-16 md:py-24 px-6 border-t border-[#1a1a1a]">
          <div className="max-w-[1100px] mx-auto text-center">
            <ScrollReveal className="mb-8">
              <p className="text-[#666] text-lg mb-4">
                Starting with football, expanding to all sports
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <SportsChips />
            </ScrollReveal>
          </div>
        </section>

        {/* ============ STATS BAR ============ */}
        <section className="py-12 px-6 border-y border-[#1a1a1a]">
          <div className="max-w-[1100px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <Users className="w-5 h-5" />, value: "14,029", label: "Players" },
              { icon: <Zap className="w-5 h-5" />, value: "850+", label: "Matches" },
              { icon: <Globe className="w-5 h-5" />, value: "12", label: "Cities" },
              { icon: <Zap className="w-5 h-5" />, value: "240K", label: "Goals" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-[#1D9E75] mb-2 flex justify-center">{stat.icon}</div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-[#666] text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ============ CTA ============ */}
        <section className="py-24 md:py-32 px-6 text-center">
          <div className="max-w-[600px] mx-auto">
            <ScrollReveal>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
                Ready to play?
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="text-[#888] text-lg mb-8">
                Join thousands of players. Create your first match today.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="#demo"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#1D9E75] text-[#0a0a0a] rounded-full font-bold text-sm hover:bg-[#1D9E75]/90 transition-all duration-300"
                >
                  <Play className="w-4 h-4" />
                  Start Now
                </a>
                <a
                  href="#cards"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#111] text-white border border-[#1a1a1a] rounded-full font-bold text-sm hover:border-[#333] transition-all duration-300"
                >
                  View Cards
                </a>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
