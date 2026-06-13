import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Concept", href: "#concept" },
    { label: "Demo", href: "#demo" },
    { label: "Card", href: "#card" },
    { label: "Sports", href: "#sports" },
    { label: "Community", href: "#community" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 px-8 md:px-12 py-6 transition-all duration-700 ${
          scrolled
            ? "bg-[#f2f0ec]/90 backdrop-blur-md border-b border-[#d4d0c8]"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group" data-testid="link-home">
            <div className="w-10 h-10 rounded-full bg-[#3a5f3a] flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
              <span className="text-white font-serif text-lg font-bold">P</span>
            </div>
            <span className="text-lg font-semibold tracking-tight text-[#1a1a1a] uppercase">
              PlayLeague
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#666] hover:text-[#3a5f3a] transition-colors duration-300 uppercase tracking-wide"
                data-cursor-hover
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href="#join"
              className="text-sm font-semibold text-[#3a5f3a] border border-[#3a5f3a] rounded-full px-6 py-2.5 hover:bg-[#3a5f3a] hover:text-white transition-all duration-500 uppercase tracking-wide"
              data-cursor-hover
              data-testid="button-join"
            >
              Join Early Access
            </a>
          </div>

          <button
            className="md:hidden text-[#1a1a1a]"
            onClick={() => setMenuOpen(!menuOpen)}
            data-testid="button-mobile-menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#f2f0ec] flex flex-col items-center justify-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-3xl font-serif text-[#1a1a1a]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#join"
            onClick={() => setMenuOpen(false)}
            className="text-lg font-semibold text-[#3a5f3a] border border-[#3a5f3a] rounded-full px-8 py-3 mt-4"
          >
            Join Early Access
          </a>
        </div>
      )}
    </>
  );
}
