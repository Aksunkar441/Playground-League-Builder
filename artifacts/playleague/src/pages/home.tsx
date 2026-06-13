import { motion } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { PlayerCard } from "@/components/player-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Trophy, Users, Globe2, Activity } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-zinc-950 bg-noise">
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="relative min-h-[100dvh] flex flex-col items-center justify-center pt-20 px-6">
          {/* Abstract background blobs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-50 mix-blend-screen" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-600/20 blur-[100px] rounded-full pointer-events-none opacity-40 mix-blend-screen" />

          <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/80 border border-primary/30 text-primary text-xs font-bold uppercase tracking-widest mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              The streets are calling
            </motion.div>

            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="text-6xl md:text-8xl lg:text-[140px] font-black uppercase tracking-tighter leading-[0.85] text-white"
            >
              Your City. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-400">Your League.</span>
            </motion.h1>

            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="mt-8 max-w-2xl text-lg md:text-2xl font-medium text-zinc-400"
            >
              PlayLeague is where street sport becomes professional. Organise games, dominate the local pitch, and earn your digital player card. Every kid with a ball gets a shot.
            </motion.p>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="mt-12 flex flex-col sm:flex-row items-center gap-4"
            >
              <Button size="lg" className="h-16 px-10 rounded-full bg-primary hover:bg-primary/90 text-zinc-950 font-black text-lg uppercase tracking-wide" data-testid="button-hero-cta">
                Start Playing Now <ArrowRight className="ml-2 w-6 h-6" />
              </Button>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 uppercase text-xs font-bold tracking-widest"
          >
            Scroll to discover
            <motion.div 
              animate={{ y: [0, 8, 0] }} 
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent"
            />
          </motion.div>
        </section>

        {/* THE CARD SECTION (SCROLL TRIGGERED) */}
        <section id="the-card" className="relative py-32 px-6 bg-zinc-950 border-y border-zinc-900 overflow-hidden">
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "radial-gradient(#ccff00 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
          
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex justify-center lg:justify-end"
            >
              <PlayerCard />
            </motion.div>

            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white mb-6">
                Earn Your <span className="text-primary">Status</span>
              </h2>
              <p className="text-xl text-zinc-400 font-medium mb-8">
                Your performance dictates your stats. Win games, score points, and watch your OVR rise. A dynamic, FIFA-style digital player card that proves you run the streets.
              </p>
              
              <ul className="space-y-6">
                {[
                  { icon: Trophy, title: "Dynamic Rating", desc: "Your stats update in real-time based on match results." },
                  { icon: Activity, title: "Position Mastery", desc: "Unlock badges and perks for your specialized role." },
                  { icon: Users, title: "Team Drafts", desc: "Captains use your card to draft you into local tournaments." }
                ].map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + (i * 0.1) }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white uppercase">{item.title}</h3>
                      <p className="text-zinc-500 font-medium">{item.desc}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-32 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tight text-white">The Playbook</h2>
              <p className="text-xl text-zinc-400 mt-4 max-w-2xl mx-auto">Three steps to take over your neighborhood.</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 relative">
              <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent hidden md:block" />
              
              {[
                { step: "01", title: "Claim Your Pitch", desc: "Drop a pin on your local court. Set the rules, set the time." },
                { step: "02", title: "Rally the Squad", desc: "Broadcast your game. Players nearby get pinged to join the lobby." },
                { step: "03", title: "Play & Record", desc: "Ball out. Log the final score. Watch your player card evolve." }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.2 }}
                  className="relative bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-3xl p-8 hover:bg-zinc-900 transition-colors"
                >
                  <span className="absolute -top-6 left-8 text-6xl font-black text-transparent [-webkit-text-stroke:2px_theme(colors.zinc.800)] opacity-50">{item.step}</span>
                  <h3 className="text-2xl font-black uppercase text-white mt-4 mb-2">{item.title}</h3>
                  <p className="text-zinc-400 font-medium leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ANY SPORT SECTION */}
        <section id="sports" className="py-32 bg-primary">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8"
            >
              <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-zinc-950 leading-none">
                Any Game.<br />Any Court.
              </h2>
              <p className="text-xl font-bold text-zinc-800 max-w-md">
                Football, basketball, street tennis, or parkour. If you can play it outside, you can league it on PlayLeague.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Football', 'Basketball', 'Tennis', 'Volleyball', 'Skate', 'Rugby', 'Running', 'Street Workout'].map((sport, i) => (
                <motion.div
                  key={sport}
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="aspect-square bg-zinc-950 rounded-2xl flex items-center justify-center p-6 group cursor-pointer overflow-hidden relative"
                >
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="text-xl md:text-2xl font-black uppercase text-white tracking-widest group-hover:scale-110 transition-transform duration-500">{sport}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SOCIAL PROOF */}
        <section id="community" className="py-32 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <Globe2 className="w-16 h-16 text-primary mx-auto mb-8" />
              <h2 className="text-4xl md:text-6xl font-black uppercase text-white mb-16">The Movement</h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-12 border-y border-zinc-800 py-16">
              {[
                { val: "14,029", label: "Registered Athletes" },
                { val: "850+", label: "Active Leagues" },
                { val: "2.4M", label: "Minutes Played" }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, type: "spring", bounce: 0.4 }}
                >
                  <div className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500 mb-2">
                    {stat.val}
                  </div>
                  <div className="text-lg font-bold text-primary uppercase tracking-widest">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-40 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary opacity-10 blur-[150px] pointer-events-none" />
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="text-5xl md:text-8xl font-black uppercase text-white leading-none tracking-tighter mb-8"
            >
              Ready for the<br />Big Stage?
            </motion.h2>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl md:text-2xl font-medium text-zinc-400 mb-12"
            >
              Join the beta. Claim your username. Start building your legacy before the rest of the world catches on.
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Button size="lg" className="h-20 px-12 rounded-full bg-primary hover:bg-white text-zinc-950 font-black text-2xl uppercase tracking-wide shadow-[0_0_40px_rgba(204,255,0,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] transition-all duration-300" data-testid="button-footer-cta">
                Create Your Card
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="py-8 border-t border-zinc-900 text-center">
        <p className="text-zinc-600 font-bold uppercase tracking-widest text-sm">© 2025 PlayLeague. Built for the streets.</p>
      </footer>
    </div>
  );
}
