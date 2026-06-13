import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Shield, Zap } from "lucide-react";

export function PlayerCard() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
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
      className="relative w-72 h-[420px] rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-950 p-[2px] cursor-pointer shadow-2xl group"
      data-testid="player-card"
    >
      {/* Glowing border effect */}
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-b from-primary via-primary/20 to-blue-500 opacity-50 blur-sm group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Card Content */}
      <div 
        className="relative w-full h-full bg-zinc-950 rounded-2xl overflow-hidden flex flex-col items-center p-6 border border-zinc-800/50"
        style={{ transform: "translateZ(30px)" }}
      >
        <div className="absolute top-0 right-0 p-4 opacity-20 pointer-events-none">
          <Shield className="w-24 h-24 text-primary" />
        </div>

        {/* Top Header */}
        <div className="w-full flex justify-between items-start mb-4">
          <div className="flex flex-col items-center">
            <span className="text-3xl font-black text-primary">89</span>
            <span className="text-sm font-bold text-zinc-400">OVR</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Zap className="w-5 h-5 text-primary" fill="currentColor" />
            <span className="text-xs font-bold tracking-wider text-zinc-300">ST</span>
          </div>
        </div>

        {/* Player Image Silhouette */}
        <div className="w-32 h-32 rounded-full bg-gradient-to-b from-zinc-800 to-zinc-900 border-2 border-primary/30 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(204,255,0,0.15)] relative overflow-hidden">
           <div className="absolute bottom-0 w-full h-2/3 bg-zinc-700/50 rounded-t-[40%]" />
           <div className="absolute top-4 w-12 h-12 bg-zinc-700/50 rounded-full" />
        </div>

        {/* Player Name */}
        <h3 className="text-2xl font-black text-white tracking-wide uppercase mb-1">K. Jenkins</h3>
        <div className="w-full h-px bg-zinc-800 my-2" />

        {/* Stats Grid */}
        <div className="w-full grid grid-cols-2 gap-x-6 gap-y-2 mt-2">
          <Stat label="PAC" value={92} />
          <Stat label="DRI" value={88} />
          <Stat label="SHO" value={86} />
          <Stat label="DEF" value={45} />
          <Stat label="PAS" value={81} />
          <Stat label="PHY" value={78} />
        </div>

        {/* Shine effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      </div>
    </motion.div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs font-bold text-zinc-500">{label}</span>
      <span className="text-sm font-black text-zinc-200">{value}</span>
    </div>
  );
}
