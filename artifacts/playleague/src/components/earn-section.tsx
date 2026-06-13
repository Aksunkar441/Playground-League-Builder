import { motion } from "framer-motion";
import { ArrowRight, Wallet, TrendingUp, Users } from "lucide-react";

export function EarnSection() {
  const features = [
    {
      icon: <Wallet className="w-5 h-5" />,
      title: "Per match hosted",
      subtitle: "Earn 250 ₽ for every match you organize",
      color: "#1D9E75",
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Higher card rank",
      subtitle: "Gold cards earn 3x more per match",
      color: "#EF9F27",
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Referral system",
      subtitle: "Get 150 ₽ for every friend who joins",
      color: "#3b82f6",
    },
  ];

  return (
    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-[1000px] mx-auto">
      {/* Left: Headline */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
          Organize more.
          <br />
          <span className="text-[#1D9E75]">Earn real money.</span>
        </h2>
        <p className="text-[#888] leading-relaxed mb-6">
          Turn your passion for football into income. The more matches you host,
          the more you earn. Your player card rank directly impacts your payouts.
        </p>
        <a
          href="#demo"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#1D9E75] text-[#0a0a0a] rounded-full font-semibold text-sm hover:bg-[#1D9E75]/90 transition-all duration-300"
        >
          Start Earning
          <ArrowRight className="w-4 h-4" />
        </a>
      </motion.div>

      {/* Right: Features */}
      <div className="space-y-4">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex items-center gap-4 bg-[#111] border border-[#1a1a1a] rounded-xl p-4 hover:border-[#333] transition-colors duration-300"
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${feature.color}20`, color: feature.color }}
            >
              {feature.icon}
            </div>
            <div>
              <div className="text-white font-semibold text-sm">{feature.title}</div>
              <div className="text-[#666] text-xs">{feature.subtitle}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
