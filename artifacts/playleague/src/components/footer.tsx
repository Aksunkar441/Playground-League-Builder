import { ArrowUpRight } from "lucide-react";

export function Footer() {
  const links = [
    { label: "About", href: "#" },
    { label: "Demo", href: "#demo" },
    { label: "Cards", href: "#cards" },
    { label: "Earn", href: "#earn" },
    { label: "Contact", href: "#" },
  ];

  return (
    <footer className="border-t border-[#1a1a1a] bg-[#0a0a0a]">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#1D9E75] flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <div>
              <div className="text-lg font-bold text-white uppercase tracking-tight">PlayLeague</div>
              <div className="text-xs text-[#666]">Your city. Your league.</div>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-6">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-[#888] hover:text-[#1D9E75] transition-colors duration-300 flex items-center gap-1"
              >
                {link.label}
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="h-px bg-[#1a1a1a] mb-6" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#666]">
            &copy; 2025 Street League. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-[#666]">
            <a href="#" className="hover:text-[#888] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#888] transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
