import { motion } from "framer-motion";
import { Link } from "wouter";
import { Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between mix-blend-difference"
    >
      <Link href="/" className="flex items-center gap-2 group" data-testid="link-home">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center -rotate-6 group-hover:rotate-0 transition-transform duration-300">
          <Flame className="w-6 h-6 text-zinc-950" fill="currentColor" />
        </div>
        <span className="text-xl font-black tracking-tight text-white uppercase">PlayLeague</span>
      </Link>

      <div className="hidden md:flex items-center gap-8">
        <NavLink href="#how-it-works">The Playbook</NavLink>
        <NavLink href="#sports">Sports</NavLink>
        <NavLink href="#community">Community</NavLink>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" className="hidden sm:inline-flex text-white hover:text-primary font-bold tracking-wide uppercase">
          Sign In
        </Button>
        <Button className="bg-primary text-zinc-950 hover:bg-primary/90 font-black tracking-wide uppercase" data-testid="button-join">
          Join Early Access
        </Button>
      </div>
    </motion.nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a 
      href={href} 
      className="text-sm font-bold text-zinc-400 hover:text-white uppercase tracking-wide transition-colors"
    >
      {children}
    </a>
  );
}
