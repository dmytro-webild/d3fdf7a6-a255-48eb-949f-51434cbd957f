import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { Cpu, ShieldCheck, Zap, Wrench, FileCheck, CheckCircle2, Activity, Check } from "lucide-react";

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

const AboutCentredStatementLogos = ({ label, title, description, items = [], ariaLabel, className }: AboutCentredStatementLogosProps) => {
  const reduce = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const logos = items.slice(0, 5);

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
        <div ref={gridRef} className="mt-[clamp(2.5rem,5vw,4.5rem)] w-full overflow-hidden">
          {/* Straight-line continuous moving strip carousel */}
          <div className="relative w-full overflow-x-auto pb-6 pt-2 scrollbar-none [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
            <motion.div
              className="flex w-max items-stretch gap-5 px-6"
              animate={reduce ? undefined : { x: ["0%", "-50%"] }}
              transition={
                reduce
                  ? undefined
                  : {
                      duration: 35,
                      ease: "linear",
                      repeat: Infinity,
                    }
              }
            >
              {[...logos, ...logos].map((item, idx) => (
                <div
                  key={`${idx}-${item.name}`}
                  className="group relative flex w-[240px] min-w-[240px] flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-card p-4.5 text-card-foreground border border-border shadow-sm transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:shadow-lg hover:-translate-y-1.5 cursor-pointer shrink-0"
                >
                  <div>
                    {/* Card Top Header */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent font-semibold group-hover:border-primary-foreground/30 group-hover:bg-primary-foreground/15 group-hover:text-primary-foreground transition-colors">
                        <CheckCircle2 className="size-3 text-accent group-hover:text-primary-foreground transition-colors" />
                        {item.badge || `0${(idx % logos.length) + 1} Feature`}
                      </span>
                      <div className="flex size-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent group-hover:border-primary-foreground/30 group-hover:bg-primary-foreground/20 group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-105">
                        {getIcon(item.iconName)}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="mt-3.5">
                      <h3 className="text-sm sm:text-base font-semibold font-[family-name:var(--font-heading)] tracking-tight group-hover:text-primary-foreground transition-colors">
                        {item.name}
                      </h3>
                      {item.tagline && (
                        <p className="mt-0.5 font-mono text-[10px] text-accent font-medium group-hover:text-primary-foreground/90 transition-colors uppercase tracking-wider">
                          {item.tagline}
                        </p>
                      )}
                      {item.description && (
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground group-hover:text-primary-foreground/85 transition-colors">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Highlights Check Pills */}
                  {item.highlights && item.highlights.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1 border-t border-border/60 pt-2.5 group-hover:border-primary-foreground/20 transition-colors">
                      {item.highlights.slice(0, 2).map((hl, hIdx) => (
                        <span
                          key={hIdx}
                          className="inline-flex items-center gap-1 rounded bg-background/80 px-1.5 py-0.5 font-mono text-[9px] text-foreground font-medium border border-border/40 group-hover:border-primary-foreground/30 group-hover:bg-primary-foreground/15 group-hover:text-primary-foreground transition-colors"
                        >
                          <Check className="size-2.5 text-accent group-hover:text-primary-foreground" />
                          {hl}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AboutCentredStatementLogos;
