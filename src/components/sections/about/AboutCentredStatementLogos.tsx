import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import StackingCardsIntro, { type StackingCardItem } from "@/components/showcase/StackingCardsIntro";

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

export default function AboutCentredStatementLogos({
  label,
  title,
  description,
  items = [],
  ariaLabel,
  className,
}: AboutCentredStatementLogosProps) {
  const reduce = useReducedMotion();
  const logos = items.slice(0, 6);

  const stackingItems: StackingCardItem[] = logos.map((item, idx) => ({
    name: item.name,
    number: `0${idx + 1}.`,
    tagline: item.tagline,
    description: item.description,
    badge: item.badge,
    imageSrc: item.imageSrc,
    imageAlt: item.imageAlt,
    highlights: item.highlights,
    iconName: item.iconName,
  }));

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

      {/* Numbered Step Cards Stacking Intro Effect */}
      {stackingItems.length > 0 && (
        <div className="mt-8">
          <StackingCardsIntro items={stackingItems} />
        </div>
      )}
    </section>
  );
}
