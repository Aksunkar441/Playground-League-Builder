import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Target, Swords } from "lucide-react";

interface CardData {
  tier: string;
  rating: number;
  borderColor: string;
  topColor: string;
  name: string;
  initials: string;
  position: string;
  goals: number;
  games: number;
  winRate: number;
}

const cards: CardData[] = [
  {
    tier: "Gold",
    rating: 92,
    borderColor: "#EF9F27",
    topColor: "#EF9F27",
    name: "Alex M.",
    initials: "AM",
    position: "ST",
    goals: 24,
    games: 32,
    winRate: 78,
  },
  {
    tier: "Silver",
    rating: 78,
    borderColor: "#a0a0a0",
    topColor: "#a0a0a0",
    name: "Dima K.",
    initials: "DK",
    position: "CM",
    goals: 12,
    games: 28,
    winRate: 64,
  },
  {
    tier: "Bronze",
    rating: 64,
    borderColor: "#cd7f32",
    topColor: "#cd7f32",
    name: "Ivan S.",
    initials: "IS",
    position: "CB",
    goals: 4,
    games: 18,
    winRate: 44,
  },
];

function PlayerCard({ card, index }: { card: CardData; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className="relative"
    >
      <div
        className="relative bg-[#111] rounded-2xl overflow-hidden"
        style={{ border: `2px solid ${card.borderColor}` }}
      >
        {/* Top tier bar */}
        <div
          className="h-1.5 w-full"
          style={{ backgroundColor: card.topColor }}
        />
        
        {/* Card content */}
        <div className="p-5">
          {/* Header */}
          <div className="flex justify-between items-start mb-4">
            <div className="text-center">
              <div
                className="text-4xl font-black"
                style={{ color: card.borderColor }}
              >
                {card.rating}
              </div>
              <div className="text-[10px] text-[#666] uppercase tracking-wider">OVR</div>
            </div>
            <div className="text-right">
              <div className="text-xs font-bold text-white">{card.position}</div>
              <div className="text-[10px] text-[#666]">{card.tier}</div>
            </div>
          </div>

          {/* Avatar */}
          <div className="text-center mb-4">
            <div
              className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-2"
              style={{ backgroundColor: `${card.borderColor}20` }}
            >
              <span
                className="font-bold text-xl"
                style={{ color: card.borderColor }}
              >
                {card.initials}
              </span>
            </div>
            <div className="text-white font-bold text-sm">{card.name}</div>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#1a1a1a] mb-4" />

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="flex items-center justify-center gap-1 mb-1">
                <Target className="w-3 h-3 text-[#888]" />
              </div>
              <div className="text-white font-bold text-sm">{card.goals}</div>
              <div className="text-[10px] text-[#666]">Goals</div>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 mb-1">
                <Swords className="w-3 h-3 text-[#888]" />
              </div>
              <div className="text-white font-bold text-sm">{card.games}</div>
              <div className="text-[10px] text-[#666]">Games</div>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 mb-1">
                <Trophy className="w-3 h-3 text-[#888]" />
              </div>
              <div className="text-white font-bold text-sm">{card.winRate}%</div>
              <div className="text-[10px] text-[#666]">Win</div>
            </div>
          </div>
        </div>

        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>
    </motion.div>
  );
}

export function PlayerCardsSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[800px] mx-auto">
      {cards.map((card, i) => (
        <PlayerCard key={card.tier} card={card} index={i} />
      ))}
    </div>
  );
}
