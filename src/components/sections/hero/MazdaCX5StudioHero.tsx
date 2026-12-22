"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import TerminalNotch from "@/components/kit/TerminalNotch";
import Media from "@/components/kit/Media";
import { ArrowRight, Sparkles, Disc, Zap, Gauge, Camera, Phone, Eye, CheckCircle2 } from "lucide-react";

type CameraAngle = {
  id: string;
  indexCode: string;
  name: string;
  badge: string;
  title: string;
  specText: string;
  description: string;
  watermark: string;
  icon: typeof Zap;
  imageSrc: string;
  imageAlt: string;
  highlights: string[];
  hotspot: { x: string; y: string; label: string };
};

const CAMERA_ANGLES: CameraAngle[] = [
  {
    id: "front",
    indexCode: "01 / CX-5",
    name: "Front Studio",
    badge: "Soul Red Studio",
    title: "Mazda CX-5 Specialist",
    specText: "2.5L SKYACTIV-G / ALL-WHEEL DRIVE",
    description: "Dealer-level diagnostics, Skyactiv engine maintenance, and genuine OEM servicing delivered directly to your doorstep.",
    watermark: "CX-5",
    icon: Sparkles,
    imageSrc: "https://img.b2bpic.net/free-photo/closeup-spoiler-red-modern-sports-car-lights-isolated_181624-28321.jpg",
    imageAlt: "Closeup of a spoiler on a red modern sports car under the lights isolated",
    highlights: ["Soul Red Metallic", "LED Signature Scan", "Aerodynamic Fascia"],
    hotspot: { x: "50%", y: "45%", label: "Radar Scan & LED Optics" },
  },
  {
    id: "brakes",
    indexCode: "02 / BRAKES",
    name: "Brake Telemetry",
    badge: "EPB Service Mode",
    title: "High-Performance Brakes",
    specText: "VENTILATED DISCS / LOW-DUST PADS",
    description: "Precision rotor measurement, EPB caliper service reset, and factory pad replacement performed on location.",
    watermark: "BRAKES",
    icon: Disc,
    imageSrc: "https://img.b2bpic.net/free-photo/different-car-accessories-composition_23-2149030444.jpg",
    imageAlt: "sports car wheel alloy brake caliper close up dark studio",
    highlights: ["OEM Vented Discs", "EPB Caliper Reset", "Low-Dust Brake Pads"],
    hotspot: { x: "42%", y: "58%", label: "Ventilated Discs & EPB" },
  },
  {
    id: "engine",
    indexCode: "03 / ENGINE",
    name: "Skyactiv Tech",
    badge: "OBD-II Diagnostics",
    title: "Skyactiv Engine Architecture",
    specText: "HIGH COMPRESSION / DIRECT INJECTION",
    description: "Full electronic OBD-II sensor diagnostics, injector flow analysis, and official Digital Service Record logging.",
    watermark: "SKYACTIV",
    icon: Zap,
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-woman-repairing-car_23-2150171260.jpg",
    imageAlt: "car engine bay skyactiv diagnostics dark studio",
    highlights: ["Skyactiv Architecture", "Live Sensor OBD Scan", "High Compression ECU"],
    hotspot: { x: "54%", y: "38%", label: "ECU & Injector Diagnostics" },
  },
  {
    id: "exhaust",
    indexCode: "04 / EXHAUST",
    name: "Dual Exhaust & DPF",
    badge: "Emissions Control",
    title: "Emission & Exhaust System",
    specText: "DUAL CHROME / DPF PRESSURE REGULATION",
    description: "Soot pressure diagnostics, static DPF regeneration, and dual exhaust system flow testing.",
    watermark: "EXHAUST",
    icon: Gauge,
    imageSrc: "https://img.b2bpic.net/free-photo/stylish-rear-light-new-silver-auto_23-2147963023.jpg",
    imageAlt: "sports car rear dual exhaust dark studio",
    highlights: ["Dual Chrome Exhaust", "DPF Pressure Diagnostics", "Static Regeneration"],
    hotspot: { x: "65%", y: "52%", label: "Dual Exhaust & DPF Telemetry" },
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
  const reduce = useReducedMotion();
  const [activeAngleIndex, setActiveAngleIndex] = useState<number>(0);

  const activeAngle = CAMERA_ANGLES[activeAngleIndex] || CAMERA_ANGLES[0];
  const ActiveIcon = activeAngle.icon;
  const currentTitle = activeAngleIndex === 0 && title ? title : activeAngle.title;

  return (
    <section
      data-scene
      className="relative bg-deep text-deep-foreground overflow-hidden min-h-[85vh] flex flex-col justify-between"
    >
      <TerminalNotch bottom={{ from: 0, to: -1 }} className="bg-deep text-deep-foreground">
        <div className="relative w-[var(--container)] mx-auto min-h-[82vh] flex flex-col justify-between pt-16 pb-12">
          
          {/* Theme Radial Ambient Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[500px] w-full -translate-x-1/2 rounded-full bg-[radial-gradient(60%_80%_at_50%_40%,color-mix(in_srgb,var(--accent)_18%,transparent),transparent_70%)] blur-2xl"
          />

          {/* TOP BAR / SPEC INDICATOR & ANGLE SELECTOR */}
          <div className="relative z-30 flex flex-wrap items-center justify-between gap-4 w-full border-b border-deep-foreground/15 pb-4">
            {/* Spec Index */}
            <div className="flex items-center gap-2.5">
              <span className="inline-block size-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
                {activeAngle.indexCode}
              </span>
            </div>

            {/* Interactive View Switcher Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {CAMERA_ANGLES.map((angle, idx) => {
                const isActive = idx === activeAngleIndex;
                return (
                  <button
                    key={angle.id}
                    type="button"
                    onClick={() => setActiveAngleIndex(idx)}
                    className={`rounded-[var(--radius-button)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                      isActive
                        ? "bg-accent text-accent-foreground font-semibold shadow-md scale-105"
                        : "bg-deep-foreground/10 border border-deep-foreground/15 text-deep-foreground/75 hover:bg-deep-foreground/20 hover:text-deep-foreground"
                    }`}
                  >
                    <Camera className="size-3" />
                    <span>{angle.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* MAIN HERO CONTENT STAGE */}
          <div className="relative z-20 w-full my-auto py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* GIANT WATERMARK TEXT BEHIND CAR */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 select-none w-full text-center overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeAngle.watermark}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 0.08, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  className="block [font-family:var(--font-heading)] font-bold text-[clamp(5rem,18vw,20rem)] tracking-[var(--heading-tracking)] text-deep-foreground uppercase leading-none whitespace-nowrap"
                >
                  {activeAngle.watermark}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* LEFT COLUMN: TYPOGRAPHY & BUTTONS */}
            <div className="lg:col-span-6 z-20 flex flex-col items-start text-left space-y-5">
              
              {/* Optional Top Label */}
              {label && (
                <div className="inline-flex items-center gap-2 rounded-full border border-deep-foreground/20 bg-deep-foreground/5 px-3.5 py-1 text-xs font-mono uppercase tracking-[var(--label-tracking)] text-accent backdrop-blur-md">
                  <Sparkles className="size-3.5 text-accent" />
                  <span>{label}</span>
                </div>
              )}

              {/* Headline Title */}
              <motion.h1
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-[length:var(--text-h1)] lg:text-[length:var(--text-display)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] tracking-[var(--heading-tracking)] text-deep-foreground leading-[1.05] text-balance"
              >
                {currentTitle}
              </motion.h1>

              {/* Spec Highlight */}
              <motion.div
                key={activeAngle.specText}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-mono text-[length:var(--text-small)] tracking-[var(--label-tracking)] text-accent uppercase border-l-2 border-accent pl-3.5 py-0.5"
              >
                {activeAngle.specText}
              </motion.div>

              {/* Description Paragraph */}
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-[length:var(--text-body)] text-deep-foreground/75 font-sans leading-relaxed max-w-xl"
              >
                {activeAngle.description}
              </motion.p>

              {/* ACTION BUTTONS */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="pt-2 flex flex-wrap items-center gap-4"
              >
                {primaryButton && (
                  <a
                    href={primaryButton.href}
                    className="btn-primary min-h-[2.75rem] px-6 text-xs shadow-lg"
                  >
                    <span className="btn-label">{primaryButton.text}</span>
                    <ArrowRight className="size-4 shrink-0" />
                  </a>
                )}

                {secondaryButton && (
                  <a
                    href={secondaryButton.href}
                    className="btn-secondary min-h-[2.75rem] px-6 text-xs border border-deep-foreground/20 text-deep-foreground"
                  >
                    <Phone className="size-3.5 text-accent shrink-0" />
                    <span className="btn-label">{secondaryButton.text}</span>
                  </a>
                )}
              </motion.div>
            </div>

            {/* RIGHT COLUMN: CAR DISPLAY */}
            <div className="lg:col-span-6 z-10 relative flex items-center justify-center min-h-[280px] sm:min-h-[340px] lg:min-h-[420px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeAngle.id}
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.04, y: -16 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full aspect-[16/10] max-w-2xl rounded-[var(--radius-card)] overflow-hidden border border-deep-foreground/15 bg-deep/80 shadow-2xl backdrop-blur-md group"
                >
                  <Media
                    src={activeAngle.imageSrc}
                    alt={activeAngle.imageAlt}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Subtle Dark Gradients for Depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-deep via-transparent to-transparent opacity-80 pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-r from-deep/50 via-transparent to-deep/50 pointer-events-none" />

                  {/* Pulsing Hotspot Target */}
                  <div
                    style={{ left: activeAngle.hotspot.x, top: activeAngle.hotspot.y }}
                    className="absolute z-20 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2"
                  >
                    <span className="relative flex size-6 items-center justify-center">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex size-4 rounded-full bg-accent border-2 border-deep shadow-lg" />
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-deep/90 px-3 py-1 text-[10px] font-mono text-accent font-semibold border border-accent/40 backdrop-blur-md shadow-xl">
                      <Eye className="size-3 text-accent" />
                      {activeAngle.hotspot.label}
                    </span>
                  </div>

                  {/* Corner Telemetry Badge */}
                  <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between p-3 rounded-[var(--radius)] bg-deep/90 border border-deep-foreground/15 backdrop-blur-xl">
                    <div className="flex items-center gap-2.5">
                      <div className="size-7 rounded-[var(--radius-sm)] bg-accent/20 text-accent flex items-center justify-center shrink-0 border border-accent/40">
                        <ActiveIcon className="size-4" />
                      </div>
                      <div>
                        <span className="block font-mono text-[10px] uppercase text-accent font-bold tracking-wider">
                          {activeAngle.badge}
                        </span>
                        <span className="block font-mono text-xs text-deep-foreground font-medium">
                          {activeAngle.name}
                        </span>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-2">
                      {activeAngle.highlights.slice(0, 2).map((hl, i) => (
                        <span key={i} className="inline-flex items-center gap-1 font-mono text-[10px] text-deep-foreground/80 bg-deep-foreground/10 px-2 py-0.5 rounded-[var(--radius-sm)]">
                          <CheckCircle2 className="size-3 text-accent" />
                          {hl}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* BOTTOM BAR / SCROLL HINT & QUICK SELECT */}
          <div className="relative z-30 flex items-center justify-between border-t border-deep-foreground/15 pt-4 w-full font-mono text-xs text-deep-foreground/60">
            <div className="flex items-center gap-2">
              <Camera className="size-3.5 text-accent animate-pulse" />
              <span>SELECT ANGLE TO ROTATE VIEW</span>
            </div>
            <div className="hidden sm:flex items-center gap-4">
              {CAMERA_ANGLES.map((angle, idx) => (
                <button
                  key={angle.id}
                  onClick={() => setActiveAngleIndex(idx)}
                  className={`hover:text-deep-foreground transition-colors ${idx === activeAngleIndex ? "text-accent font-bold underline" : ""}`}
                >
                  {angle.badge}
                </button>
              ))}
            </div>
          </div>
        </div>
      </TerminalNotch>
    </section>
  );
}
