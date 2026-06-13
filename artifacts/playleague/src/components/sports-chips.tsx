import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const sports = [
  { name: "Football", active: true },
  { name: "Basketball", active: false },
  { name: "Volleyball", active: false },
  { name: "Tennis", active: false },
  { name: "Hockey", active: false },
  { name: "+ Any sport", active: false },
];

export function SportsChips() {
  const [activeSport, setActiveSport] = useState("Football");
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative">
      {/* Scroll buttons */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#111] border border-[#1a1a1a] flex items-center justify-center text-[#888] hover:text-white transition-colors hidden md:flex"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#111] border border-[#1a1a1a] flex items-center justify-center text-[#888] hover:text-white transition-colors hidden md:flex"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Chips container */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide px-10"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {sports.map((sport) => (
          <button
            key={sport.name}
            onClick={() => setActiveSport(sport.name)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 shrink-0 ${
              activeSport === sport.name
                ? "bg-[#1D9E75] text-[#0a0a0a]"
                : "bg-[#111] text-[#888] border border-[#1a1a1a] hover:border-[#333] hover:text-white"
            }`}
          >
            {sport.name}
          </button>
        ))}
      </div>
    </div>
  );
}
