import { useRef, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";
import { Cpu, ShieldCheck, Zap, Wrench, FileCheck, CheckCircle2, Activity, Radio, Sparkles, Check } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Logo = {
  name: string;
  logoSrc?: string;
  tagline?: string;
  description?: string;
  badge?: string;
  imageSrc?: string;
  imageAlt?: string;
  highlights?: string[];
  iconName?: string;
};

export type AboutCentredStatementLogosProps = {
  label?: string;
  title: string;
  description?: string;
  items?: Logo[];
  ariaLabel?: string;
  className?: string;
};

const EXPO_IN_OUT: [number, number, number, number] = [0.87, 0, 0.13, 1];
const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const getIcon = (iconName?: string) => {
  switch (iconName) {
    case "Cpu":
      return <Cpu className="size-6 text-accent" />;
    case "ShieldCheck":
      return <ShieldCheck className="size-6 text-accent" />;
    case "Zap":
      return <Zap className="size-6 text-accent" />;
    case "Wrench":
      return <Wrench className="size-6 text-accent" />;
    case "FileCheck":
    case "Database":
      return <FileCheck className="size-6 text-accent" />;
    default:
      return <Activity className="size-6 text-accent" />;
  }
};

const Cross = ({ index, still }: { index: number; still: boolean }) => (
  <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-[1] size-3 -translate-x-1/2 -translate-y-1/2">
    <motion.div
      className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[color-mix(in_srgb,var(--foreground)_45%,var(--background))]"
      animate={still ? undefined : { scaleY: [1, 0, 1] }}
      transition={{ duration: 5, ease: EXPO_IN_OUT, repeat: Infinity, delay: ((index * 7) % 20) / 10 }}
    />
    <motion.div
      className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[color-mix(in_srgb,var(--foreground)_45%,var(--background))]"
      animate={still ? undefined : { scaleX: [1, 0, 1] }}
      transition={{ duration: 5, ease: EXPO_IN_OUT, repeat: Infinity, delay: ((index * 11) % 20) / 10 }}
    />
  </div>
);

const AboutCentredStatementLogos = ({ label, title, description, items = [], ariaLabel, className }: AboutCentredStatementLogosProps) => {
  const reduce = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const shown = useInView(gridRef, { margin: "0px 0px -15% 0px" });
  const visible = useInView(gridRef);
  const still = !!reduce || !visible;
  const logos = items.slice(0, 5);
  const odd = logos.length > 1 && logos.length % 2 === 1;

  // Check if any items contain rich feature details
  const isRichBento = logos.some((item) => item.description || item.tagline || item.highlights || item.badge || item.iconName);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground overflow-hidden", className)}>
      {/* Background ambient lighting matching theme accent */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/10 blur-[130px]" />

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.8, ease: EXPO_OUT }}
        className="mx-auto flex w-[var(--container)] flex-col items-center text-center"
      >
        {label && <p className="text-[length:var(--text-body-lg)] leading-[1.3] font-mono uppercase tracking-[var(--label-tracking)] text-accent font-medium">{label}</p>}
        <TerminalTitleSweep
          text={title}
          className={cn("max-w-[22em] text-[length:var(--text-h1)] leading-none tracking-[-0.04em] text-balance font-[family-name:var(--font-heading)] font-normal", label && "mt-[clamp(0.75rem,1.4vw,1.25rem)]")}
        />
        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.9, ease: EXPO_OUT, delay: 0.2 }}
            className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[42rem] text-[length:var(--text-body-lg)] leading-[1.45] tracking-[0.01em] text-muted-foreground text-pretty"
          >
            {description}
          </motion.p>
        )}
      </motion.div>

      {logos.length > 0 && (
        <div ref={gridRef} className="mx-auto mt-[clamp(2.5rem,5vw,4.5rem)] w-[var(--container)]">
          {isRichBento ? (
            /* Enhanced OEM Diagnostics & Genuine Parts Bento Layout */
            <div className="flex flex-col gap-6">
              {/* Top Row: OEM Diagnostics (Hero Dark Tech Card) + Genuine Parts (Quality Spec Card) */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* 1. OEM Diagnostics Card (7 columns) */}
                {logos[0] && (
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.7, ease: EXPO_OUT }}
                    className="relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-deep p-6 text-deep-foreground border border-border/20 lg:col-span-7 lg:p-8 shadow-lg group hover:border-accent/60 hover:shadow-[0_10px_40px_rgba(21,15,46,0.5)] hover:-translate-y-1 transition-all duration-300"
                  >
                    {/* Background photo overlay with gradient mask */}
                    {logos[0].imageSrc && (
                      <div className="absolute inset-0 z-0 opacity-20 transition-all duration-500 group-hover:opacity-35 group-hover:scale-105">
                        <Media src={logos[0].imageSrc} alt={logos[0].imageAlt || logos[0].name} className="h-full w-full object-cover mix-blend-luminosity" />
                        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/85 to-transparent" />
                      </div>
                    )}

                    <div className="relative z-10">
                      {/* Top status bar */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/15 px-3 py-1 font-mono text-[0.75rem] uppercase tracking-wider text-accent font-semibold backdrop-blur-md">
                          <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                          {logos[0].badge || "Official Mazda Protocol"}
                        </span>
                        <div className="flex size-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/20 text-accent shadow-[0_0_20px_rgba(167,139,250,0.2)] group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                          {getIcon(logos[0].iconName || "Cpu")}
                        </div>
                      </div>

                      {/* Card Header Content */}
                      <div className="mt-6">
                        <h3 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] font-semibold tracking-tight text-deep-foreground">{logos[0].name}</h3>
                        {logos[0].tagline && <p className="mt-1 font-mono text-xs uppercase tracking-widest text-accent font-medium">{logos[0].tagline}</p>}
                        {logos[0].description && (
                          <p className="mt-3 text-[length:var(--text-body)] leading-relaxed text-deep-foreground/80">{logos[0].description}</p>
                        )}
                      </div>

                      {/* Diagnostic Terminal Telemetry HUD Mockup */}
                      <div className="my-5 rounded-xl border border-white/10 bg-black/40 p-4 backdrop-blur-md group-hover:border-accent/40 transition-colors">
                        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                          <div className="flex items-center gap-2 font-mono text-xs text-white/90 font-medium">
                            <Radio className="size-3.5 text-emerald-400 animate-pulse" />
                            <span>MAZDA M-MDS DIAGNOSTIC SCANNER</span>
                          </div>
                          <span className="font-mono text-[10px] text-emerald-400 font-semibold uppercase tracking-wider bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded">
                            PASSED 100%
                          </span>
                        </div>
                        <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-[11px] text-white/80 sm:grid-cols-3">
                          <div className="rounded bg-white/5 p-2.5 border border-white/5 group-hover:border-white/15 transition-colors">
                            <span className="block text-white/50 text-[9px] uppercase tracking-wider">PCM Fault Code</span>
                            <span className="font-semibold text-emerald-400">0 DTCs Found</span>
                          </div>
                          <div className="rounded bg-white/5 p-2.5 border border-white/5 group-hover:border-white/15 transition-colors">
                            <span className="block text-white/50 text-[9px] uppercase tracking-wider">OBD Live Stream</span>
                            <span className="font-semibold text-accent">Skyactiv Telemetry</span>
                          </div>
                          <div className="col-span-2 sm:col-span-1 rounded bg-white/5 p-2.5 border border-white/5 group-hover:border-white/15 transition-colors">
                            <span className="block text-white/50 text-[9px] uppercase tracking-wider">Module Adapt</span>
                            <span className="font-semibold text-white">Service Reset</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Highlights check pills */}
                    {logos[0].highlights && logos[0].highlights.length > 0 && (
                      <div className="relative z-10 mt-1 flex flex-wrap gap-2">
                        {logos[0].highlights.map((hl, i) => (
                          <span key={i} className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-white/90 group-hover:border-accent/30 transition-colors">
                            <CheckCircle2 className="size-3.5 text-accent" />
                            {hl}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* 2. Genuine Parts Card (5 columns) */}
                {logos[1] && (
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.7, ease: EXPO_OUT, delay: 0.1 }}
                    className="relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-card p-6 text-card-foreground border border-border lg:col-span-5 lg:p-8 hover:border-accent/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 shadow-sm group"
                  >
                    {/* Background image if provided */}
                    {logos[1].imageSrc && (
                      <div className="absolute inset-0 z-0 opacity-15 transition-all duration-500 group-hover:opacity-30 group-hover:scale-105">
                        <Media src={logos[1].imageSrc} alt={logos[1].imageAlt || logos[1].name} className="h-full w-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-transparent" />
                      </div>
                    )}

                    <div className="relative z-10">
                      {/* Top Header */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[0.75rem] uppercase tracking-wider text-accent font-semibold">
                          <ShieldCheck className="size-3.5" />
                          {logos[1].badge || "100% Genuine Mazda"}
                        </span>
                        <div className="flex size-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                          {getIcon(logos[1].iconName || "ShieldCheck")}
                        </div>
                      </div>

                      {/* Card Title & Description */}
                      <div className="mt-6">
                        <h3 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] font-semibold tracking-tight">{logos[1].name}</h3>
                        {logos[1].tagline && <p className="mt-1 font-mono text-xs uppercase tracking-widest text-accent font-medium">{logos[1].tagline}</p>}
                        {logos[1].description && (
                          <p className="mt-3 text-[length:var(--text-body)] leading-relaxed text-muted-foreground">{logos[1].description}</p>
                        )}
                      </div>

                      {/* Factory OEM Guarantee Card */}
                      <div className="my-5 rounded-xl border border-border bg-background/80 p-4 backdrop-blur-sm group-hover:border-accent/40 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                            <Sparkles className="size-5" />
                          </div>
                          <div>
                            <span className="block font-mono text-xs font-semibold uppercase tracking-wide text-foreground">
                              Warranty Protection Guarantee
                            </span>
                            <span className="block text-xs text-muted-foreground mt-0.5">
                              Factory Skyactiv filters, spark plugs, fluids & brakes
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Highlights check list */}
                    {logos[1].highlights && logos[1].highlights.length > 0 && (
                      <div className="relative z-10 mt-1 flex flex-wrap gap-2">
                        {logos[1].highlights.map((hl, i) => (
                          <span key={i} className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/90 px-3 py-1 font-mono text-xs text-foreground font-medium group-hover:border-accent/30 transition-colors">
                            <CheckCircle2 className="size-3.5 text-accent" />
                            {hl}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </div>

              {/* Bottom Row: 3 Supporting Cards (Skyactiv Tech, Mobile Repairs, Digital Service Record) */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {logos.slice(2, 5).map((item, i) => (
                  <motion.div
                    key={`${i}-${item.name}`}
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.6, ease: EXPO_OUT, delay: i * 0.1 }}
                    className="relative flex flex-col justify-between rounded-[var(--radius-card)] bg-card p-6 border border-border hover:border-accent/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 shadow-sm group"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded-full border border-accent/20 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent font-medium">
                          {item.badge || `0${i + 3} Feature`}
                        </span>
                        <div className="flex size-10 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                          {getIcon(item.iconName)}
                        </div>
                      </div>

                      <h4 className="mt-5 text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] font-semibold tracking-tight">{item.name}</h4>
                      {item.tagline && <p className="mt-0.5 font-mono text-xs text-accent font-medium">{item.tagline}</p>}
                      {item.description && (
                        <p className="mt-2 text-[length:var(--text-small)] leading-relaxed text-muted-foreground">{item.description}</p>
                      )}
                    </div>

                    {item.highlights && item.highlights.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
                        {item.highlights.map((hl, hIdx) => (
                          <span key={hIdx} className="inline-flex items-center gap-1 rounded bg-background px-2.5 py-1 font-mono text-[11px] text-foreground font-medium border border-border/40 group-hover:border-accent/30 transition-colors">
                            <Check className="size-3 text-accent" />
                            {hl}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          ) : (
            /* Legacy / Simple Grid Fallback */
            <div
              className="relative w-full"
              style={{ "--cols": logos.length } as CSSProperties}
            >
              <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-px w-screen max-w-[calc(100vw-2*var(--gutter))] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,var(--border)_15%,var(--border)_85%,transparent)]" />
              <ul className={cn("grid border-l border-border lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]", logos.length === 1 ? "grid-cols-1" : "grid-cols-2")}>
                {logos.map((item, i) => (
                  <li key={`${i}-${item.name}`} className={cn("relative flex items-center justify-center border-b border-r border-border p-[14%] @container", logos.length === 1 ? "aspect-[2/1] lg:aspect-square" : "aspect-square")}>
                    <Cross index={i} still={still} />
                    <motion.div
                      className="flex h-full w-full items-center justify-center"
                      initial={reduce ? false : { opacity: 0.3, filter: "grayscale(1)" }}
                      animate={reduce || shown ? { opacity: 1, filter: "grayscale(0)" } : { opacity: 0.3, filter: "grayscale(1)" }}
                      transition={{ duration: 2.4, ease: EXPO_OUT, delay: shown ? i * 0.1 : 0 }}
                    >
                      {item.logoSrc ? (
                        <Media src={item.logoSrc} alt={item.name} loading="lazy" decoding="async" className="max-h-[45%] max-w-full object-contain" />
                      ) : (
                        <p className="text-center text-[length:min(var(--text-h3),14cqw)] leading-[1.05] tracking-[-0.03em] [overflow-wrap:anywhere]">{item.name}</p>
                      )}
                    </motion.div>
                  </li>
                ))}
                {odd && (
                  <li aria-hidden="true" className="relative aspect-square border-b border-r border-border lg:hidden">
                    <Cross index={logos.length} still={still} />
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default AboutCentredStatementLogos;
