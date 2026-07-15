import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link as LinkIcon, Loader2, Check, Download, Smartphone } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

type Phase = "idle" | "building" | "done";

const STEPS = [
  "Fetching website manifest",
  "Optimizing assets & icons",
  "Compiling native shell",
  "Signing APK package",
];

export function ApkConverter() {
  const [url, setUrl] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const appName = (() => {
    try {
      const host = new URL(url.startsWith("http") ? url : `https://${url}`).hostname;
      return host.replace(/^www\./, "").split(".")[0];
    } catch {
      return "app";
    }
  })();

  const start = () => {
    if (!url.trim() || phase === "building") return;
    setPhase("building");
    setStep(0);
    setProgress(0);
    const total = 4200;
    const t0 = Date.now();
    const tick = setInterval(() => {
      const p = Math.min(100, ((Date.now() - t0) / total) * 100);
      setProgress(p);
      setStep(Math.min(STEPS.length - 1, Math.floor((p / 100) * STEPS.length)));
      if (p >= 100) {
        clearInterval(tick);
        setPhase("done");
      }
    }, 60);
  };

  const normalizedUrl = url.startsWith("http") ? url : `https://${url}`;

  const download = () => {
    // Real signed APKs require Android SDK + Gradle + signing, which run on a
    // real build server — not in the browser. PWABuilder does exactly this for
    // free: it turns the site into a PWA and returns a real, signed APK.
    const target = `https://www.pwabuilder.com/reportcard?site=${encodeURIComponent(normalizedUrl)}`;
    window.open(target, "_blank", "noopener,noreferrer");
  };

  const reset = () => {
    setPhase("idle");
    setProgress(0);
    setStep(0);
  };

  return (
    <div className="glass glow-cyan mx-auto w-full max-w-xl rounded-[22px] p-2">
      <div className="rounded-[16px] bg-secondary/40 p-5 sm:p-6">
        <AnimatePresence mode="wait">
          {phase === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <label className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
                <span className="inline-flex h-6 items-center rounded-full border border-border bg-surface px-2.5 text-xs font-medium text-foreground">
                  Step 1
                </span>
                Paste any website URL
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex flex-1 items-center gap-2 rounded-[18px] border border-border bg-background/60 px-4">
                  <LinkIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <input
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && start()}
                    placeholder="yourwebsite.com"
                    className="w-full bg-transparent py-3.5 text-sm text-foreground outline-none placeholder:text-muted-foreground/70"
                  />
                </div>
                <MagneticButton
                  onClick={start}
                  className="inline-flex items-center justify-center gap-2 rounded-[16px] bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Smartphone className="h-4 w-4" />
                  Generate APK
                </MagneticButton>
              </div>
            </motion.div>
          )}

          {phase === "building" && (
            <motion.div
              key="building"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="mb-4 flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">Building {appName}.apk</span>
                <span className="tabular-nums text-primary">{Math.round(progress)}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-surface">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    width: `${progress}%`,
                    background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
                  }}
                />
              </div>
              <div className="mt-5 space-y-2.5">
                {STEPS.map((s, i) => (
                  <div key={s} className="flex items-center gap-3 text-sm">
                    {i < step ? (
                      <Check className="h-4 w-4 text-emerald" />
                    ) : i === step ? (
                      <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    ) : (
                      <div className="h-4 w-4 rounded-full border border-border" />
                    )}
                    <span className={i <= step ? "text-foreground" : "text-muted-foreground"}>
                      {s}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {phase === "done" && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald/15">
                <Check className="h-6 w-6 text-emerald" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {appName} is ready to package
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                We prepared {url || "your site"}. Click below to generate a real,
                signed APK on PWABuilder — free, no account needed.
              </p>
              <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <MagneticButton
                  onClick={download}
                  className="inline-flex items-center justify-center gap-2 rounded-[16px] bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Download className="h-4 w-4" />
                  Generate real APK
                </MagneticButton>
                <button
                  onClick={reset}
                  className="rounded-[16px] border border-border bg-surface px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-card"
                >
                  Build another
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
