"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import TerminalNotch from "@/components/kit/TerminalNotch";
import { Zap, Gauge, Disc, ArrowDown, Sparkles, Phone, Calendar, ShieldCheck, CheckCircle2 } from "lucide-react";
import Media from "@/components/kit/Media";

type StageKey = "overview" | "brakes" | "engine" | "exhaust" | "dsr";

type FocusConfig = {
  title: string;
  badge: string;
  description: string;
  icon: typeof Zap;
  highlights: string[];
};

const FOCUS_STAGES: Record<StageKey, FocusConfig> = {
  overview: {
    title: "Soul Red Mazda CX-5 Studio",
    badge: "Official Mazda Specialist",
    description: "Dealer-level mobile diagnostics, Skyactiv engine care, and brake servicing delivered directly to your door.",
    icon: Sparkles,
    highlights: ["Doorstep Delivery", "OEM Mazda Diagnostic Scan", "Digital Service Record"],
  },
  brakes: {
    title: "High-Performance Brakes & EPB Reset",
    badge: "Brake Telemetry",
    description: "OEM ventilated disc replacement, low-dust pads, and Electronic Park Brake (EPB) service mode reset on-site.",
    icon: Disc,
    highlights: ["OEM Vented Discs", "EPB Caliper Reset", "Low-Dust Brake Pads"],
  },
  engine: {
    title: "Skyactiv Engine Diagnostics",
    badge: "Skyactiv Platform",
    description: "Dealer-level OBD-II fault code scanning, live sensor telemetry, compression checks, and module calibration on-site.",
    icon: Zap,
    highlights: ["Live OBD-II Telemetry", "ECU Code Clearance", "G, D & X Engine Tuning"],
  },
  exhaust: {
    title: "Dual Exhaust & DPF Regeneration",
    badge: "Emission & Filter Care",
    description: "Skyactiv-D Diesel Particulate Filter chemical flush, pressure checks, and forced static regeneration cycles.",
    icon: Gauge,
    highlights: ["DPF Soot Pressure Scan", "On-site Chemical Wash", "Static Regeneration"],
  },
  dsr: {
    title: "Digital Service Record (DSR) Logging",
    badge: "Official Mazda Registry",
    description: "Every service is officially recorded directly into Mazda UK's central database to preserve resale value.",
    icon: ShieldCheck,
    highlights: ["Official Mazda Database", "Preserves Warranty", "Instant PDF Certificate"],
  },
};

export default function MazdaCX5StudioHero({
  label = "Expert Mobile Service",
  title = "Mazda Specialist, Delivered to Your Door",
  primaryButton = { text: "Book an Appointment", href: "#booking" },
  secondaryButton = { text: "Call Now", href: "tel:+447911123456" },
}: {
  label?: string;
  title?: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [activeStage, setActiveStage] = useState<StageKey>("overview");

  // Smooth scroll transformations for hero image parallax scroll effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax scroll effect for hero background image
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.75, 1], [1, 0.9, 0.3]);

  const currentStageInfo = FOCUS_STAGES[activeStage];
  const ActiveIcon = currentStageInfo.icon;

  return (
    <section
      ref={containerRef}
      data-scene
      className="relative bg-[#08090e] text-white overflow-hidden min-h-[100svh] flex flex-col justify-between"
    >
      <TerminalNotch bottom={{}} className="bg-[#08090e]">
        <div className="relative min-h-[100svh] flex flex-col justify-between pt-36 sm:pt-44 lg:pt-52 pb-14 px-[var(--gutter)]">
          {/* Background Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/2 -z-10 h-[400px] w-[500px] rounded-full bg-red-600/10 blur-[130px]"
          />

          {/* MAIN HERO CONTENT HEADER */}
          <motion.div
            style={reduce ? undefined : { opacity: heroOpacity }}
            className="relative z-20 mx-auto w-full max-w-4xl text-center flex flex-col items-center"
          >
            {/* Top Badge */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-black/80 px-4 py-1.5 backdrop-blur-md mb-6 shadow-[0_0_25px_rgba(167,139,250,0.25)]"
            >
              <Sparkles className="size-3.5 text-accent animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent font-semibold">
                {label}
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="text-[length:min(var(--text-display),9.5vw)] font-[family-name:var(--font-heading)] font-normal leading-[1.04] tracking-[-0.035em] text-white text-balance drop-shadow-2xl"
            >
              {title}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="mt-5 max-w-2xl text-base sm:text-lg text-white/85 leading-relaxed font-sans text-pretty drop-shadow-md"
            >
              Dealer-level OBD-II diagnostics, genuine Skyactiv servicing, DPF chemical flush, and brake maintenance delivered directly to your home or office.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md"
            >
              {primaryButton && (
                <a
                  href={primaryButton.href}
                  className="btn-primary min-h-[3.25rem] w-full sm:w-auto px-7 tracking-[0.12375rem] shadow-[0_0_25px_rgba(167,139,250,0.4)] hover:scale-105 transition-all flex items-center justify-center gap-2"
                >
                  <Calendar className="size-4 text-accent-foreground" />
                  <p className="btn-label">{primaryButton.text}</p>
                </a>
              )}
              {secondaryButton && (
                <a
                  href={secondaryButton.href}
                  className="btn-secondary min-h-[3.25rem] w-full sm:w-auto bg-black/70 border border-white/20 px-7 tracking-[0.12375rem] text-white hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="size-4 text-accent" />
                  <p className="btn-label">{secondaryButton.text}</p>
                </a>
              )}
            </motion.div>
          </motion.div>

          {/* HERO IMAGE WITH SMOOTH PARALLAX SCROLL EFFECT */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative z-20 mx-auto mt-12 w-full max-w-5xl rounded-[var(--radius-card)] overflow-hidden border border-white/15 bg-black/60 shadow-2xl backdrop-blur-md"
          >
            {/* Parallax Image Container */}
            <div className="relative h-[260px] sm:h-[360px] md:h-[440px] w-full overflow-hidden">
              <motion.div
                style={reduce ? undefined : { y: imgY, scale: imgScale }}
                className="absolute inset-0 h-[120%] w-full"
              >
                <Media
                  src="https://img.b2bpic.net/free-photo/mechanic-working-shop-car_23-2150169958.jpg"
                  alt="Mazda Specialist Mobile Studio"
                  className="h-full w-full object-cover object-center"
                />
              </motion.div>

              {/* Gradient overlays for depth & text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090e] via-[#08090e]/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#08090e]/60 via-transparent to-[#08090e]/60" />

              {/* Interactive Telemetry Overlay Card over image */}
              <div className="absolute bottom-4 inset-x-4 sm:bottom-6 sm:inset-x-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-black/80 border border-white/20 backdrop-blur-xl shadow-2xl">
                <div className="flex items-start gap-3.5">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-accent/20 text-accent border border-accent/40 shrink-0">
                    <ActiveIcon className="size-5 animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-accent font-bold">
                        {currentStageInfo.badge}
                      </span>
                      <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[9px] text-emerald-300 border border-emerald-500/40">
                        ACTIVE SYSTEM
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold font-[family-name:var(--font-heading)] text-white mt-0.5">
                      {currentStageInfo.title}
                    </h3>
                    <p className="text-xs text-white/80 leading-relaxed font-sans max-w-xl mt-0.5">
                      {currentStageInfo.description}
                    </p>
                  </div>
                </div>

                {/* Highlights Check Badges */}
                <div className="hidden lg:flex flex-col gap-1.5 shrink-0 border-l border-white/15 pl-5">
                  {currentStageInfo.highlights.map((hl, i) => (
                    <div key={i} className="flex items-center gap-1.5 font-mono text-[11px] text-white/90">
                      <CheckCircle2 className="size-3 text-accent" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Stage Selector Bar Below Hero Image */}
            <div className="p-3 bg-black/90 border-t border-white/10 flex flex-wrap items-center justify-center gap-2">
              {(["overview", "brakes", "engine", "exhaust", "dsr"] as StageKey[]).map((stg) => {
                const isActive = activeStage === stg;
                return (
                  <button
                    key={stg}
                    type="button"
                    onClick={() => setActiveStage(stg)}
                    className={`rounded-xl px-3.5 py-2 font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-accent text-accent-foreground shadow-[0_0_15px_rgba(167,139,250,0.5)] scale-105"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {stg === "overview" && "Full Studio"}
                    {stg === "brakes" && "Brakes & EPB"}
                    {stg === "engine" && "Skyactiv Engine"}
                    {stg === "exhaust" && "Exhaust & DPF"}
                    {stg === "dsr" && "DSR Register"}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Bottom Scroll Indicator */}
          <div className="relative z-20 mt-10 flex flex-col items-center gap-1.5 text-center font-mono text-xs text-white/60">
            <span>Scroll down for mobile services & vehicle reg lookup</span>
            <ArrowDown className="size-3.5 animate-bounce text-accent" />
          </div>
        </div>
      </TerminalNotch>
    </section>
  );
}
