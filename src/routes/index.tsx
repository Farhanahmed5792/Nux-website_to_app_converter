import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  Zap,
  ShieldCheck,
  Palette,
  Rocket,
  Layers,
  Sparkles,
  Star,
  Check,
  ChevronDown,
  Smartphone,
} from "lucide-react";
import { useState } from "react";
import { FloatingNav } from "../components/FloatingNav";
import { ApkConverter } from "../components/ApkConverter";
import { MagneticButton } from "../components/MagneticButton";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/")({
  component: Index,
});

const FEATURES = [
  {
    icon: Zap,
    title: "Instant builds",
    desc: "Paste a URL and get a signed, install-ready APK in seconds. No SDKs, no config.",
    accent: "text-primary",
  },
  {
    icon: Palette,
    title: "Auto-branded",
    desc: "We pull your favicon, colors and manifest to craft a polished native shell.",
    accent: "text-purple",
  },
  {
    icon: ShieldCheck,
    title: "Secure by default",
    desc: "Every package is sandboxed and signed. Your users install with confidence.",
    accent: "text-emerald",
  },
  {
    icon: Layers,
    title: "Offline caching",
    desc: "Smart caching keeps your app fast and usable even on flaky connections.",
    accent: "text-primary",
  },
  {
    icon: Rocket,
    title: "Push-ready",
    desc: "Wire up notifications and deep links without touching a line of native code.",
    accent: "text-purple",
  },
  {
    icon: Sparkles,
    title: "AI-tuned",
    desc: "Our engine optimizes assets and startup time so your app feels effortless.",
    accent: "text-emerald",
  },
];

const STEPS = [
  { n: "01", title: "Paste your URL", desc: "Drop any live website link into Nyx." },
  { n: "02", title: "We package it", desc: "Assets, icons and shell compiled automatically." },
  { n: "03", title: "Download & ship", desc: "Grab your .apk and share it anywhere." },
];

const TESTIMONIALS = [
  {
    quote: "I turned my web app into an installable Android app over coffee. Genuinely magic.",
    name: "Aria Chen",
    role: "Indie founder",
  },
  {
    quote: "The output feels native. My users had no idea it started as a website.",
    name: "Marcus Vale",
    role: "Product lead, Loop",
  },
  {
    quote: "Fastest path from URL to APK I've ever used. Shipped to Play Store the same day.",
    name: "Priya N.",
    role: "Solo dev",
  },
];

const PLANS = [
  {
    name: "Starter",
    price: "Free",
    sub: "For trying things out",
    features: ["3 builds / month", "Basic branding", "Community support"],
    cta: "Start free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$19",
    sub: "per month",
    features: ["Unlimited builds", "Custom icons & splash", "Push notifications", "Priority builds"],
    cta: "Go Pro",
    highlight: true,
  },
  {
    name: "Team",
    price: "$49",
    sub: "per month",
    features: ["Everything in Pro", "5 team seats", "Play Store assist", "Dedicated support"],
    cta: "Contact us",
    highlight: false,
  },
];

const FAQS = [
  {
    q: "Does this build a real Android APK?",
    a: "This demo simulates the full build flow end-to-end. Production APK builds run on a secured Android SDK pipeline that can be connected next.",
  },
  {
    q: "Do I need any coding knowledge?",
    a: "None at all. If you can paste a link, you can ship an app with Nyx.",
  },
  {
    q: "Will my app work offline?",
    a: "Yes. Nyx adds smart caching so core screens stay available even without a connection.",
  },
  {
    q: "Can I publish to the Play Store?",
    a: "Absolutely. Pro and Team plans include signed packages and Play Store guidance.",
  },
];

function Index() {
  return (
    <div className="ambient-bg min-h-screen overflow-x-hidden">
      <FloatingNav />

      {/* HERO */}
      <section id="hero" className="relative">
        <div className="grid-texture absolute inset-0 h-[720px]" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 pb-24 pt-40 text-center sm:pt-44">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
              Website → App in seconds
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="font-display mx-auto mt-7 max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight text-gradient sm:text-7xl">
              Turn any website into an installable app
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
              Paste a URL, and Nyx packages it into a polished, native-feeling Android APK — signed,
              optimized, and ready to download.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-10">
              <ApkConverter />
            </div>
          </Reveal>
          <Reveal delay={0.32}>
            <p className="mt-6 text-xs text-muted-foreground">
              No credit card · No setup · Built for creators
            </p>
          </Reveal>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative z-10 mx-auto max-w-6xl px-4 py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Everything you need to ship
          </h2>
          <p className="mt-4 text-muted-foreground">
            Premium software craftsmanship, distilled into a single button.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08}>
              <motion.div
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="group h-full rounded-[22px] border border-border bg-card/60 p-6 backdrop-blur-sm transition-colors hover:border-white/15"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-[14px] border border-border bg-surface">
                  <f.icon className={`h-5 w-5 ${f.accent}`} />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="relative z-10 mx-auto max-w-6xl px-4 py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Three steps. That's it.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="relative h-full rounded-[22px] border border-border bg-secondary/40 p-7">
                <span className="font-display text-5xl font-bold text-white/10">{s.n}</span>
                <h3 className="font-display mt-4 text-xl font-semibold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SHOWCASE / DASHBOARD PREVIEW */}
      <section className="relative z-10 mx-auto max-w-5xl px-4 py-20">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-[28px] p-6 sm:p-10">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted-foreground">
                  <Sparkles className="h-3.5 w-3.5 text-purple" /> Live preview
                </span>
                <h3 className="font-display mt-5 text-3xl font-bold tracking-tight text-foreground">
                  Watch your site become an app
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  Real-time build progress, animated status, and a signed package at the finish
                  line. Every detail crafted to feel expensive.
                </p>
                <div className="mt-6">
                  <MagneticButton
                    as="a"
                    href="#hero"
                    className="inline-flex items-center gap-2 rounded-[16px] bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    <Smartphone className="h-4 w-4" /> Try the demo
                  </MagneticButton>
                </div>
              </div>
              <div className="relative flex justify-center">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="w-52 rounded-[28px] border border-border bg-background p-3 shadow-2xl"
                >
                  <div className="rounded-[18px] bg-gradient-to-br from-primary/20 via-surface to-purple/20 p-4">
                    <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20" />
                    <div className="mb-3 h-16 rounded-[14px] bg-white/5" />
                    <div className="grid grid-cols-3 gap-2">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="aspect-square rounded-[12px] bg-white/5" />
                      ))}
                    </div>
                    <div className="mt-4 h-9 rounded-[12px] bg-gradient-to-r from-primary to-purple" />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Loved by creators
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div className="h-full rounded-[22px] border border-border bg-card/60 p-6 backdrop-blur-sm">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground">"{t.quote}"</p>
                <div className="mt-5">
                  <div className="text-sm font-medium text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="relative z-10 mx-auto max-w-6xl px-4 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Simple, honest pricing
          </h2>
          <p className="mt-4 text-muted-foreground">Start free. Upgrade when you're ready to ship.</p>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={`relative flex h-full flex-col rounded-[22px] border p-7 ${
                  p.highlight
                    ? "glow-cyan border-primary/40 bg-card"
                    : "border-border bg-secondary/40"
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-lg font-semibold text-foreground">{p.name}</h3>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold text-foreground">{p.price}</span>
                  <span className="text-sm text-muted-foreground">{p.sub}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 shrink-0 text-emerald" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <MagneticButton
                    as="a"
                    href="#hero"
                    className={`inline-flex w-full items-center justify-center rounded-[16px] px-5 py-3 text-sm font-semibold transition-colors ${
                      p.highlight
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "border border-border bg-surface text-foreground hover:bg-card"
                    }`}
                  >
                    {p.cta}
                  </MagneticButton>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative z-10 mx-auto max-w-3xl px-4 py-24">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Questions, answered
          </h2>
        </Reveal>
        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.06}>
              <FaqItem q={f.q} a={f.a} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 mx-auto max-w-5xl px-4 py-16">
        <Reveal>
          <div className="glass overflow-hidden rounded-[28px] p-10 text-center sm:p-16">
            <h2 className="font-display mx-auto max-w-xl text-3xl font-bold tracking-tight text-gradient sm:text-5xl">
              Ship your app today
            </h2>
            <p className="mx-auto mt-4 max-w-md text-muted-foreground">
              Join the creators turning ideas into installable apps in seconds.
            </p>
            <div className="mt-8 flex justify-center">
              <MagneticButton
                as="a"
                href="#hero"
                className="inline-flex items-center gap-2 rounded-[16px] bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Smartphone className="h-4 w-4" /> Generate my APK
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-[9px] bg-gradient-to-br from-primary to-purple text-white">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <span className="font-display font-semibold text-foreground">Nyx</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Nyx. Crafted for creators.
          </p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#features" className="transition-colors hover:text-foreground">
              Features
            </a>
            <a href="#pricing" className="transition-colors hover:text-foreground">
              Pricing
            </a>
            <a href="#faq" className="transition-colors hover:text-foreground">
              FAQ
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="overflow-hidden rounded-[18px] border border-border bg-secondary/40">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="text-sm font-medium text-foreground">{q}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <p className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground">{a}</p>
      </motion.div>
    </div>
  );
}
