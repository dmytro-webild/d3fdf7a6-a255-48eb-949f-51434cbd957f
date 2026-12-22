import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { Cpu, ShieldCheck, Zap, Wrench, FileCheck, CheckCircle2, Activity, Check, Award } from "lucide-react";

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

const getIcon = (iconName?: string) => {
  switch (iconName) {
    case "Cpu":
      return <Cpu className="size-5 sm:size-6 text-accent" />;
    case "ShieldCheck":
      return <ShieldCheck className="size-5 sm:size-6 text-accent" />;
    case "Zap":
      return <Zap className="size-5 sm:size-6 text-accent" />;
    case "Wrench":
      return <Wrench className="size-5 sm:size-6 text-accent" />;
    case "FileCheck":
    case "Database":
      return <FileCheck className="size-5 sm:size-6 text-accent" />;
    case "Award":
      return <Award className="size-5 sm:size-6 text-accent" />;
    default:
      return <Activity className="size-5 sm:size-6 text-accent" />;
  }
};

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function AboutCentredStatementLogos({
  label,
  title,
  description,
  items = [],
  ariaLabel,
  className,
}: AboutCentredStatementLogosProps) {
  const reduce = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const logos = items.slice(0, 6);

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      {/* Background ambient lighting matching theme accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/10 blur-[130px]"
      />

      {/* Header Container */}
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {label && (
          <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">
            {label}
          </p>
        )}
        <TerminalTitleSweep
          text={title}
          className={cn(
            "max-w-[20em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]",
            label && "mt-[clamp(0.75rem,1.4vw,1.25rem)]"
          )}
        />
        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.9, ease: EXPO_OUT, delay: 0.2 }}
            className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.4] tracking-[0.02em] text-muted-foreground"
          >
            {description}
          </motion.p>
        )}
      </div>

      {/* Neat 3 x 2 Grid Container */}
      {logos.length > 0 && (
        <div ref={gridRef} className="mt-[clamp(2.5rem,5vw,4.5rem)] mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[var(--gap)]">
            {logos.map((item, idx) => (
              <motion.div
                key={`${idx}-${item.name}`}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.6, delay: reduce ? 0 : idx * 0.08, ease: EXPO_OUT }}
                className="kit-card group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-card p-6 sm:p-7 text-card-foreground border border-border/80 shadow-sm transition-all duration-300 hover:border-accent/50 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
              >
                <div>
                  {/* Header row: Badge and Icon */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
                      <CheckCircle2 className="size-3 text-accent" />
                      {item.badge || `0${idx + 1} Feature`}
                    </span>
                    <div className="flex size-10 items-center justify-center rounded-[var(--radius)] border border-accent/25 bg-accent/10 text-accent group-hover:scale-105 transition-transform duration-300">
                      {getIcon(item.iconName)}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="mt-5">
                    <h3 className="text-lg font-semibold font-[family-name:var(--font-heading)] text-foreground tracking-tight">
                      {item.name}
                    </h3>
                    {item.tagline && (
                      <p className="mt-1 font-mono text-[11px] text-accent font-medium uppercase tracking-[var(--label-tracking)]">
                        {item.tagline}
                      </p>
                    )}
                    {item.description && (
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Highlights Check Pills */}
                {item.highlights && item.highlights.length > 0 && (
                  <div className="mt-5 border-t border-border/60 pt-4 flex flex-wrap gap-1.5">
                    {item.highlights.slice(0, 3).map((hl, hIdx) => (
                      <span
                        key={hIdx}
                        className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] bg-background px-2.5 py-1 font-mono text-[10px] text-foreground font-medium border border-border/50"
                      >
                        <Check className="size-2.5 text-accent" />
                        {hl}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
