"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from "motion/react";
import TerminalNotch from "@/components/kit/TerminalNotch";
import { Zap, Gauge, Disc, ArrowDown, Sparkles, Phone, Calendar, CheckCircle2, Camera, Eye } from "lucide-react";
import Media from "@/components/kit/Media";

type CameraAngle = {
  id: string;
  name: string;
  badge: string;
  title: string;
  description: string;
  icon: typeof Zap;
  imageSrc: string;
  imageAlt: string;
  highlights: string[];
  hotspot: { x: string; y: string; label: string };
};

const CAMERA_ANGLES: CameraAngle[] = [
  {
    id: "front",
    name: "Front Studio",
    badge: "Studio View",
    title: "Soul Red Mazda CX-5 Studio Architecture",
    description: "Sleek Soul Red metallic Mazda CX-5 front fascia in dark studio spotlight setup.",
    icon: Sparkles,
    imageSrc: "photo://red Mazda CX-5 SUV front studio view dark background",
    imageAlt: "Soul Red Mazda CX-5 SUV front studio view in dark lighting",
    highlights: ["Soul Red Metallic", "LED Signature Headlamps", "Aerodynamic Front Grille"],
    hotspot: { x: "50%", y: "42%", label: "Front Facia & Radar Scan" },
  },
  {
    id: "brakes",
    name: "Brakes & Wheels",
    badge: "Brake Telemetry",
    title: "High-Performance Brakes & EPB Service Mode",
    description: "Focused view on Skyactiv ventilated disc rotors, low-dust pads, and Electronic Park Brake service reset.",
    icon: Disc,
    imageSrc: "photo://red Mazda CX-5 alloy wheel and ventilated disc brakes",
    imageAlt: "Mazda CX-5 alloy wheel and ventilated disc brake assembly",
    highlights: ["OEM Vented Discs", "EPB Caliper Reset", "Low-Dust Brake Pads"],
    hotspot: { x: "38%", y: "62%", label: "Ventilated Discs & Caliper" },
  },
  {
    id: "engine",
    name: "Skyactiv Engine",
    badge: "Engine Bay",
    title: "Skyactiv-G & D Engine Electronic Diagnostics",
    description: "Direct camera perspective on Skyactiv engine bay, high-pressure injectors, and live OBD-II sensor diagnostics.",
    icon: Zap,
    imageSrc: "photo://red Mazda CX-5 Skyactiv engine bay diagnostic check",
    imageAlt: "Mazda CX-5 Skyactiv engine bay undergoing electronic diagnostic check",
    highlights: ["Skyactiv Architecture", "Live Sensor OBD-II Scan", "High Compression Engine"],
    hotspot: { x: "52%", y: "32%", label: "Skyactiv ECU & Injectors" },
  },
  {
    id: "exhaust",
    name: "Dual Exhaust & DPF",
    badge: "Rear & Emission",
    title: "Dual Exhaust & DPF Pressure Filtration",
    description: "Rear perspective focused on dual chrome exhaust flow, soot pressure diagnostics, and DPF chemical flush.",
    icon: Gauge,
    imageSrc: "photo://red Mazda CX-5 rear dual exhaust and tail light profile",
    imageAlt: "Mazda CX-5 rear profile with dual exhaust and LED tail lights",
    highlights: ["Dual Chrome Exhaust", "DPF Pressure Sensor", "Static Regeneration"],
    hotspot: { x: "68%", y: "58%", label: "Dual Exhaust & DPF Sensor" },
  },
];

export default function MazdaCX5StudioHero({
  label = "Expert Care",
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
  const [activeAngleIndex, setActiveAngleIndex] = useState<number>(0);

  // Scroll tracking to trigger camera angle sequence transitions
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Calculate active image index based on scroll position (0 to 1)
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (reduce) return;
    const count = CAMERA_ANGLES.length;
    const calculatedIndex = Math.min(Math.floor(latest * count), count - 1);
    if (calculatedIndex !== activeAngleIndex) {
      setActiveAngleIndex(calculatedIndex);
    }
  });

  const activeAngle = CAMERA_ANGLES[activeAngleIndex] || CAMERA_ANGLES[0];
  const ActiveIcon = activeAngle.icon;

  const scrollToAngle = (index: number) => {
    setActiveAngleIndex(index);
    if (containerRef.current) {
      const containerTop = containerRef.current.offsetTop;
      const containerHeight = containerRef.current.offsetHeight;
      const targetScroll = containerTop + (index / (CAMERA_ANGLES.length - 1)) * (containerHeight - window.innerHeight);
      window.scrollTo({ top: Math.max(0, targetScroll), behavior: "smooth" });
    }
  };

  return (
    <section
      ref={containerRef}
      data-scene
      className="relative bg-deep text-deep-foreground min-h-[220vh]"
    >
      {/* Pinned Sticky Stage Container */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden pt-24 sm:pt-28 lg:pt-32 pb-6 px-[var(--gutter)]">
        <TerminalNotch bottom={{ from: 0, to: -1 }} className="bg-deep text-deep-foreground">
          <div className="relative h-full flex flex-col justify-between">
            {/* Background Ambient Glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-1/2 -z-10 h-[400px] w-[500px] rounded-full bg-accent/10 blur-[130px]"
            />

            {/* MAIN HERO TEXT CONTENT */}
            <div className="relative z-20 mx-auto w-full max-w-4xl text-center flex flex-col items-center">
              {/* Top Badge */}
              {label && (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: -16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-deep/90 px-4 py-1.5 backdrop-blur-md mb-4 shadow-sm"
                >
                  <Sparkles className="size-3.5 text-accent animate-pulse" />
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
                    {label}
                  </span>
                </motion.div>
              )}

              {/* Main Title */}
              <motion.h1
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.1 }}
                className="text-[length:var(--text-h1)] sm:text-[length:var(--text-display)] font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-white text-balance drop-shadow-xl"
              >
                {title}
              </motion.h1>

              {/* Action Buttons */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="mt-6 flex flex-wrap items-center justify-center gap-3 w-full max-w-md"
              >
                {primaryButton && (
                  <a
                    href={primaryButton.href}
                    className="btn-primary min-h-[2.75rem] px-6 text-xs sm:text-sm tracking-[var(--label-tracking)] flex items-center justify-center gap-2"
                  >
                    <Calendar className="size-4" />
                    <span className="btn-label">{primaryButton.text}</span>
                  </a>
                )}
                {secondaryButton && (
                  <a
                    href={secondaryButton.href}
                    className="btn-secondary min-h-[2.75rem] bg-white/10 border border-white/20 px-6 text-xs sm:text-sm tracking-[var(--label-tracking)] text-white hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone className="size-4 text-accent" />
                    <span className="btn-label">{secondaryButton.text}</span>
                  </a>
                )}
              </motion.div>
            </div>

            {/* SCROLL-TRIGGERED MAZDA CX-5 CAMERA ANGLE IMAGE DISPLAY CONTAINER */}
            <div className="relative z-20 mx-auto mt-6 w-full max-w-5xl rounded-[var(--radius-card)] overflow-hidden border border-white/15 bg-deep/90 shadow-2xl backdrop-blur-md">
              {/* Image Sequence Viewport */}
              <div className="relative h-[240px] sm:h-[340px] md:h-[400px] w-full overflow-hidden bg-black/80">
                {CAMERA_ANGLES.map((angle, idx) => {
                  const isActive = idx === activeAngleIndex;
                  return (
                    <motion.div
                      key={angle.id}
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0,
                        scale: isActive ? 1 : 1.06,
                      }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      className={`absolute inset-0 h-full w-full ${isActive ? "pointer-events-auto z-10" : "pointer-events-none z-0"}`}
                    >
                      <Media
                        src={angle.imageSrc}
                        alt={angle.imageAlt}
                        className="h-full w-full object-cover object-center"
                      />
                    </motion.div>
                  );
                })}

                {/* Overlays for depth & readability */}
                <div className="absolute inset-0 z-15 bg-gradient-to-t from-deep via-black/20 to-transparent pointer-events-none" />
                <div className="absolute inset-0 z-15 bg-gradient-to-r from-deep/70 via-transparent to-deep/70 pointer-events-none" />

                {/* Pulsing Focal Target Hotspot Marker */}
                <motion.div
                  key={activeAngle.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  style={{ left: activeAngle.hotspot.x, top: activeAngle.hotspot.y }}
                  className="absolute z-20 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 cursor-pointer"
                >
                  <span className="relative flex size-6 sm:size-7 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex size-4 sm:size-5 rounded-full bg-accent border-2 border-white shadow-lg" />
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-deep/90 px-2.5 py-1 text-[10px] font-mono text-accent font-semibold border border-accent/40 backdrop-blur-md shadow-xl">
                    <Eye className="size-3 text-accent" />
                    {activeAngle.hotspot.label}
                  </span>
                </motion.div>

                {/* Scroll Indicator Overlay Banner */}
                <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 rounded-full border border-white/20 bg-deep/85 px-3 py-1 text-[10px] font-mono text-white/90 backdrop-blur-md shadow-md">
                  <Camera className="size-3 text-accent animate-pulse" />
                  <span>Scroll to change camera angle</span>
                </div>

                {/* Interactive Telemetry Overlay Card */}
                <div className="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4 z-20 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3.5 sm:p-4 rounded-[var(--radius)] bg-deep/90 border border-white/20 backdrop-blur-xl shadow-2xl">
                  <div className="flex items-start gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-accent/20 text-accent border border-accent/40 shrink-0">
                      <ActiveIcon className="size-4.5 animate-pulse" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[var(--label-tracking)] text-accent font-bold">
                          {activeAngle.badge}
                        </span>
                        <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[9px] text-emerald-300 border border-emerald-500/40">
                          SCROLL SYNC
                        </span>
                      </div>
                      <h3 className="text-xs sm:text-sm font-semibold font-[family-name:var(--font-heading)] text-white mt-0.5">
                        {activeAngle.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-white/80 leading-relaxed font-sans max-w-xl mt-0.5 line-clamp-1 sm:line-clamp-none">
                        {activeAngle.description}
                      </p>
                    </div>
                  </div>

                  {/* Highlights Badges */}
                  <div className="hidden lg:flex flex-col gap-1 shrink-0 border-l border-white/15 pl-4">
                    {activeAngle.highlights.map((hl, i) => (
                      <div key={i} className="flex items-center gap-1.5 font-mono text-[10px] text-white/90">
                        <CheckCircle2 className="size-3 text-accent" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Angle Selector Bar */}
              <div className="p-2.5 bg-deep/95 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 px-4">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  {CAMERA_ANGLES.map((angle, idx) => {
                    const isActive = idx === activeAngleIndex;
                    return (
                      <button
                        key={angle.id}
                        type="button"
                        onClick={() => scrollToAngle(idx)}
                        className={`rounded-[var(--radius-button)] px-3 py-1.5 font-mono text-[10px] sm:text-xs uppercase tracking-wider font-semibold transition-all duration-300 flex items-center gap-1.5 ${
                          isActive
                            ? "bg-accent text-accent-foreground shadow-md font-bold scale-105"
                            : "text-white/70 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <Camera className="size-3" />
                        {angle.name}
                      </button>
                    );
                  })}
                </div>

                <div className="hidden md:flex items-center gap-1 font-mono text-[10px] text-white/60">
                  <span>ANGLE {activeAngleIndex + 1} OF {CAMERA_ANGLES.length}</span>
                </div>
              </div>
            </div>

            {/* Bottom Scroll Indicator */}
            <div className="relative z-20 mt-3 flex flex-col items-center gap-1 text-center font-mono text-[11px] text-white/70">
              <span className="flex items-center gap-1.5">
                <ArrowDown className="size-3 text-accent animate-bounce" />
                Scroll down to rotate through Mazda CX-5 camera angles
              </span>
            </div>
          </div>
        </TerminalNotch>
      </div>
    </section>
  );
}
