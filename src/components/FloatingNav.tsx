import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Hexagon } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function FloatingNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 px-4"
    >
      <nav
        className={`mx-auto flex max-w-4xl items-center justify-between rounded-[18px] px-4 py-3 transition-all duration-300 ${
          scrolled ? "glass" : "border border-transparent"
        }`}
      >
        <a href="#" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-gradient-to-br from-primary to-purple">
            <Hexagon className="h-4 w-4 text-white" fill="white" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-foreground">
            Nyx
          </span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>
        <MagneticButton
          as="a"
          href="#hero"
          className="rounded-[14px] border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-card"
        >
          Get started
        </MagneticButton>
      </nav>
    </motion.header>
  );
}
