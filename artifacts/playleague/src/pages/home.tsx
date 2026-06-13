import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "@/components/navbar";
import { PlayerCard } from "@/components/player-card";
import { AnimatedText } from "@/components/animated-text";
import { ImageReveal } from "@/components/image-reveal";
import { LineReveal } from "@/components/line-reveal";
import { Marquee } from "@/components/marquee";
import { ArrowRight, MapPin, Users, BarChart3, Play, ChevronDown } from "lucide-react";
import { DemoSection } from "@/components/demo-section";

gsap.registerPlugin(ScrollTrigger);

// Scroll-to-top on mount
export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const howItWorksRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    // Hero entrance animation
    const heroTl = gsap.timeline({ delay: 0.3 });
    heroTl
      .from(".hero-title-line", {
        y: 120,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
      })
      .from(".hero-subtitle", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      }, "-=0.6")
      .from(".hero-cta", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power4.out",
      }, "-=0.5")
      .from(".hero-scroll", {
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      }, "-=0.3");

    // Scroll indicator bounce
    gsap.to(".hero-scroll", {
      y: 12,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // How it works cards
    const cards = howItWorksRef.current?.querySelectorAll(".step-card");
    if (cards) {
      gsap.from(cards, {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: howItWorksRef.current,
          start: "top 75%",
        },
      });
    }

    // Stats counter animation
    const statItems = statsRef.current?.querySelectorAll(".stat-number");
    if (statItems) {
      statItems.forEach((item) => {
        const target = parseInt(item.getAttribute("data-target") || "0", 10);
        gsap.to(item, {
          innerText: target,
          duration: 2.5,
          ease: "power2.out",
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
          },
        });
      });
    }

    // Parallax for hero image
    const heroImg = heroRef.current?.querySelector(".hero-bg-img");
    if (heroImg) {
      gsap.to(heroImg, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger === heroRef.current || t.vars.trigger === howItWorksRef.current || t.vars.trigger === statsRef.current) {
          t.kill();
        }
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f2f0ec] text-[#1a1a1a] grain-overlay">
      <Navbar />

      <main>
        {/* ============ HERO ============ */}
        <section
          ref={heroRef}
          className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden pt-24 pb-12 px-6 md:px-12"
        >
          {/* Background subtle texture */}
          <div className="absolute inset-0 bg-[#f2f0ec]" />
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: "radial-gradient(circle, #1a1a1a 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }} />

          {/* Hero image as background */}
          <div className="hero-bg-img absolute inset-0 overflow-hidden">
            <div className="absolute bottom-0 right-0 w-[60%] h-[80%] opacity-[0.08]">
              <div
                className="w-full h-full"
                style={{
                  background: "radial-gradient(ellipse at bottom right, #3a5f3a 0%, transparent 60%)",
                }}
              />
            </div>
          </div>

          <div className="relative z-10 w-full max-w-[1400px] mx-auto flex flex-col items-center text-center">
            {/* Eyebrow */}
            <div className="hero-subtitle mb-6 md:mb-8">
              <span className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-[#d4d0c8] text-[#666] text-xs font-medium uppercase tracking-[0.2em]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3a5f3a] animate-pulse" />
                The streets are calling
              </span>
            </div>

            {/* Main Title */}
            <div className="overflow-hidden">
              <h1 className="hero-title-line text-[clamp(3rem,12vw,10rem)] font-serif font-normal leading-[0.9] tracking-tight text-[#1a1a1a]">
                PlayLeague
              </h1>
            </div>
            <div className="overflow-hidden mt-2">
              <h1 className="hero-title-line text-[clamp(2rem,7vw,6rem)] font-serif font-normal leading-[1] tracking-tight text-[#3a5f3a] italic">
                your city. your league.
              </h1>
            </div>

            {/* Subtitle */}
            <div className="hero-subtitle mt-8 md:mt-12 max-w-xl mx-auto">
              <p className="text-lg md:text-xl font-sans font-normal text-[#666] leading-relaxed">
                Where street sport becomes professional. Organise games, earn your digital card, and build your path from the playground to the big stage.
              </p>
            </div>

            {/* CTA */}
            <div className="hero-cta mt-10 md:mt-14">
              <a
                href="#concept"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-[#3a5f3a] text-white rounded-full font-semibold text-sm uppercase tracking-wider hover:bg-[#2a4f2a] transition-all duration-500"
                data-cursor-hover
                data-testid="button-hero-cta"
              >
                Start Playing Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </div>
          </div>

          {/* Scroll indicator */}
          <div ref={scrollIndicatorRef} className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-[#999]">
            <span className="text-[10px] uppercase tracking-[0.3em] font-medium">Scroll</span>
            <ChevronDown className="w-4 h-4" />
          </div>
        </section>

        {/* ============ DEMO SECTION ============ */}
        <DemoSection />

        {/* ============ MARQUEE DIVIDER ============ */}
        <div className="py-16 border-y border-[#d4d0c8]">
          <Marquee
            items={["PlayLeague", "Football", "Basketball", "Tennis", "Running", "Volleyball", "Skate", "Street Workout", "Rugby"]}
            speed={40}
          />
        </div>

        {/* ============ THE CONCEPT / CARD SECTION ============ */}
        <section id="concept" className="py-32 md:py-48 px-6 md:px-12">
          <div className="max-w-[1400px] mx-auto">
            {/* Section Header */}
            <div className="mb-20 md:mb-32">
              <AnimatedText
                text="Earn Your"
                tag="h2"
                className="text-[clamp(2.5rem,8vw,7rem)] font-serif font-normal leading-[0.95] tracking-tight text-[#1a1a1a]"
                splitBy="word"
                triggerOnScroll={true}
              />
              <AnimatedText
                text="Digital Card"
                tag="h2"
                className="text-[clamp(2.5rem,8vw,7rem)] font-serif font-normal leading-[0.95] tracking-tight text-[#3a5f3a] italic"
                splitBy="word"
                triggerOnScroll={true}
                delay={0.2}
              />
            </div>

            <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
              {/* Left: Card */}
              <div className="flex justify-center lg:justify-start">
                <div className="relative">
                  <PlayerCard />
                  {/* Card shadow */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[70%] h-8 bg-[#1a1a1a]/10 rounded-full blur-xl" />
                </div>
              </div>

              {/* Right: Content */}
              <div className="space-y-10">
                <AnimatedText
                  text="Your performance is your currency. Every match, every goal, every moment of brilliance is tracked and converted into a dynamic FIFA-style player card."
                  tag="p"
                  className="text-xl md:text-2xl font-sans font-normal text-[#444] leading-relaxed"
                  splitBy="word"
                  triggerOnScroll={true}
                />

                <LineReveal className="max-w-md" />

                <div className="space-y-8">
                  {[
                    {
                      icon: <BarChart3 className="w-5 h-5" />,
                      title: "Dynamic Rating",
                      desc: "Stats update in real-time based on every match result. Your OVR reflects your true form.",
                    },
                    {
                      icon: <Users className="w-5 h-5" />,
                      title: "Team Drafts",
                      desc: "Captains use your card to scout and draft you into local tournaments. Your reputation precedes you.",
                    },
                    {
                      icon: <MapPin className="w-5 h-5" />,
                      title: "Position Mastery",
                      desc: "Unlock badges and perks for your specialized role. From striker to goalkeeper, every position has its path.",
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-5 group">
                      <div className="w-12 h-12 rounded-full bg-[#3a5f3a]/10 flex items-center justify-center shrink-0 text-[#3a5f3a] group-hover:bg-[#3a5f3a] group-hover:text-white transition-all duration-500">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[#1a1a1a] mb-1">{item.title}</h3>
                        <p className="text-[#666] leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ HOW IT WORKS ============ */}
        <section id="card" className="py-32 md:py-48 bg-[#1a1a1a] text-[#f2f0ec] overflow-hidden">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            {/* Section Header */}
            <div className="mb-20 md:mb-28">
              <AnimatedText
                text="The Playbook"
                tag="h2"
                className="text-[clamp(2.5rem,8vw,7rem)] font-serif font-normal leading-[0.95] tracking-tight text-[#f2f0ec]"
                splitBy="word"
                triggerOnScroll={true}
              />
              <AnimatedText
                text="Three steps to take over your neighborhood"
                tag="p"
                className="mt-6 text-xl md:text-2xl font-sans font-normal text-[#888] leading-relaxed max-w-2xl"
                splitBy="word"
                triggerOnScroll={true}
                delay={0.15}
              />
            </div>

            {/* Steps */}
            <div ref={howItWorksRef} className="grid md:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  step: "01",
                  title: "Claim Your Pitch",
                  desc: "Drop a pin on your local court, field, or playground. Set the rules, set the time, and make it yours.",
                },
                {
                  step: "02",
                  title: "Rally the Squad",
                  desc: "Broadcast your game. Players nearby get instantly pinged to join the lobby. Build your team in minutes.",
                },
                {
                  step: "03",
                  title: "Play & Record",
                  desc: "Ball out. Log the final score. Watch your player card evolve with every match, every win, every record.",
                },
              ].map((item, i) => (
                <div key={i} className="step-card relative group p-8 md:p-10 rounded-2xl bg-[#222] border border-[#333] hover:border-[#3a5f3a]/40 transition-all duration-500">
                  {/* Step number */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-4xl font-serif font-normal text-[#3a5f3a]/30 leading-none">
                      {item.step}
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-r from-[#3a5f3a]/30 to-transparent" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-serif font-normal text-[#f2f0ec] mb-4 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[#999] leading-relaxed font-sans text-sm md:text-base">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ SPORTS SECTION ============ */}
        <section id="sports" className="py-32 md:py-48 px-6 md:px-12">
          <div className="max-w-[1400px] mx-auto">
            {/* Section Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 md:mb-32 gap-8">
              <div>
                <AnimatedText
                  text="Any Game."
                  tag="h2"
                  className="text-[clamp(2.5rem,8vw,7rem)] font-serif font-normal leading-[0.95] tracking-tight text-[#1a1a1a]"
                  splitBy="word"
                  triggerOnScroll={true}
                />
                <AnimatedText
                  text="Any Court."
                  tag="h2"
                  className="text-[clamp(2.5rem,8vw,7rem)] font-serif font-normal leading-[0.95] tracking-tight text-[#3a5f3a] italic"
                  splitBy="word"
                  triggerOnScroll={true}
                  delay={0.15}
                />
              </div>
              <AnimatedText
                text="Football, basketball, street tennis, parkour, or anything else. If you can play it outside, you can league it on PlayLeague."
                tag="p"
                className="text-lg font-sans font-normal text-[#666] leading-relaxed max-w-md"
                splitBy="word"
                triggerOnScroll={true}
              />
            </div>

            {/* Sports Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[
                { name: "Football", color: "#3a5f3a" },
                { name: "Basketball", color: "#8B4513" },
                { name: "Tennis", color: "#c4a35a" },
                { name: "Volleyball", color: "#d4a574" },
                { name: "Skate", color: "#5a5a5a" },
                { name: "Rugby", color: "#4a4a3a" },
                { name: "Running", color: "#6a5a4a" },
                { name: "Parkour", color: "#3a5a6a" },
              ].map((sport, i) => (
                <div
                  key={sport.name}
                  className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#e8e4dc] cursor-none"
                  data-cursor-hover
                >
                  {/* Hover color fill */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{ backgroundColor: sport.color }}
                  />
                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-between p-6 z-10">
                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#999] group-hover:text-white/60 transition-colors duration-500">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-xl md:text-2xl font-serif font-normal text-[#1a1a1a] group-hover:text-white transition-colors duration-500">
                      {sport.name}
                    </span>
                  </div>
                  {/* Hover arrow */}
                  <div className="absolute top-6 right-6 w-8 h-8 rounded-full border border-[#1a1a1a]/20 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:border-white/40 transition-all duration-500">
                    <ArrowRight className="w-3 h-3 text-[#1a1a1a] group-hover:text-white transition-colors duration-500" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ MARQUEE DIVIDER 2 ============ */}
        <div className="py-16 border-y border-[#d4d0c8] bg-[#1a1a1a]">
          <Marquee
            items={["Every Kid", "Every Ball", "Every Court", "Every Dream", "Every League", "Every Shot"]}
            speed={35}
          />
        </div>

        {/* ============ COMMUNITY / STATS ============ */}
        <section id="community" ref={statsRef} className="py-32 md:py-48 px-6 md:px-12">
          <div className="max-w-[1400px] mx-auto">
            {/* Section Header */}
            <div className="mb-20 md:mb-32 text-center">
              <AnimatedText
                text="The Movement"
                tag="h2"
                className="text-[clamp(2.5rem,8vw,7rem)] font-serif font-normal leading-[0.95] tracking-tight text-[#1a1a1a]"
                splitBy="word"
                triggerOnScroll={true}
              />
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-12 md:gap-16">
              {[
                { val: 14029, suffix: "", label: "Registered Athletes" },
                { val: 850, suffix: "+", label: "Active Leagues" },
                { val: 240, suffix: "K", label: "Matches Played" },
              ].map((stat, i) => (
                <div key={i} className="text-center group">
                  <div className="text-[clamp(3rem,8vw,6rem)] font-serif font-normal text-[#1a1a1a] leading-none">
                    <span className="stat-number" data-target={stat.val}>0</span>
                    <span className="text-[#3a5f3a]">{stat.suffix}</span>
                  </div>
                  <div className="h-px w-16 bg-[#d4d0c8] mx-auto my-6 group-hover:w-24 group-hover:bg-[#3a5f3a] transition-all duration-500" />
                  <div className="text-sm font-medium uppercase tracking-[0.2em] text-[#666]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ EDITORIAL IMAGE + TEXT ============ */}
        <section className="py-0 px-0">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[500px] lg:min-h-[700px] overflow-hidden">
              <div className="absolute inset-0 bg-[#2a4a2a]" />
              <div className="absolute inset-0 flex items-center justify-center p-12">
                <div className="text-[#f2f0ec]">
                  <AnimatedText
                    text="You're a stranger here but once"
                    tag="h2"
                    className="text-[clamp(2rem,5vw,4rem)] font-serif font-normal leading-[1.1] tracking-tight text-[#f2f0ec]"
                    splitBy="line"
                    triggerOnScroll={true}
                  />
                  <div className="mt-8 max-w-md">
                    <p className="text-lg font-sans font-normal text-[#aaa] leading-relaxed">
                      PlayLeague is your bridge from the playground to the professional stage. Every game is a step, every card is a story, every athlete is a potential champion.
                    </p>
                  </div>
                  <div className="mt-10">
                    <a
                      href="#concept"
                      className="group inline-flex items-center gap-3 text-[#f2f0ec] text-sm font-medium uppercase tracking-[0.2em] hover:text-[#ccff00] transition-colors duration-500"
                      data-cursor-hover
                    >
                      <Play className="w-4 h-4" />
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative min-h-[500px] lg:min-h-[700px] overflow-hidden">
              <div className="absolute inset-0 bg-[#e8e4dc]" />
              <div className="absolute inset-0 flex items-center justify-center p-12">
                <div className="max-w-md">
                  <p className="text-lg font-sans font-normal text-[#666] leading-relaxed mb-8">
                    Welcome to PlayLeague. We are building the most accessible sports platform for young athletes. With millions invested, we proudly offer a challenging yet fair system for all skill levels.
                  </p>
                  <p className="text-lg font-sans font-normal text-[#666] leading-relaxed mb-8">
                    Amateurs for athletes and non-athletes alike, and panoramic views of the rolling hills surrounding every playground.
                  </p>
                  <a
                    href="#join"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-[#3a5f3a] text-white rounded-full font-semibold text-sm uppercase tracking-wider hover:bg-[#2a4f2a] transition-all duration-500"
                    data-cursor-hover
                    data-testid="button-learn-more"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ CTA / JOIN ============ */}
        <section id="join" className="py-32 md:py-48 px-6 md:px-12 bg-[#1a1a1a] text-[#f2f0ec]">
          <div className="max-w-[1400px] mx-auto text-center">
            <AnimatedText
              text="Ready for the"
              tag="h2"
              className="text-[clamp(2.5rem,8vw,7rem)] font-serif font-normal leading-[0.95] tracking-tight text-[#f2f0ec]"
              splitBy="word"
              triggerOnScroll={true}
            />
            <AnimatedText
              text="Big Stage?"
              tag="h2"
              className="text-[clamp(2.5rem,8vw,7rem)] font-serif font-normal leading-[0.95] tracking-tight text-[#3a5f3a] italic"
              splitBy="word"
              triggerOnScroll={true}
              delay={0.15}
            />

            <AnimatedText
              text="Join the beta. Claim your username. Start building your legacy before the rest of the world catches on."
              tag="p"
              className="mt-8 md:mt-12 text-xl md:text-2xl font-sans font-normal text-[#888] leading-relaxed max-w-2xl mx-auto"
              splitBy="word"
              triggerOnScroll={true}
              delay={0.3}
            />

            <div className="mt-12 md:mt-16">
              <a
                href="#"
                className="group inline-flex items-center gap-3 px-10 py-5 bg-[#3a5f3a] text-white rounded-full font-semibold text-lg uppercase tracking-wider hover:bg-[#4a7f4a] transition-all duration-500 shadow-[0_0_60px_rgba(58,95,58,0.3)]"
                data-cursor-hover
                data-testid="button-footer-cta"
              >
                Create Your Card
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </div>
          </div>
        </section>

        {/* ============ FOOTER ============ */}
        <footer className="py-16 px-6 md:px-12 border-t border-[#d4d0c8] bg-[#f2f0ec]">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#3a5f3a] flex items-center justify-center">
                <span className="text-white font-serif text-sm font-bold">P</span>
              </div>
              <span className="text-lg font-semibold tracking-tight text-[#1a1a1a] uppercase">
                PlayLeague
              </span>
            </div>
            <div className="flex items-center gap-8 text-sm text-[#999]">
              <a href="#" className="hover:text-[#1a1a1a] transition-colors duration-300" data-cursor-hover>Privacy</a>
              <a href="#" className="hover:text-[#1a1a1a] transition-colors duration-300" data-cursor-hover>Terms</a>
              <a href="#" className="hover:text-[#1a1a1a] transition-colors duration-300" data-cursor-hover>Contact</a>
            </div>
            <p className="text-xs text-[#bbb] uppercase tracking-[0.2em]">
              &copy; 2025 PlayLeague
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
