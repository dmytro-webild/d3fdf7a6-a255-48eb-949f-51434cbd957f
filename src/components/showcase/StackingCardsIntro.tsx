import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Cpu, ShieldCheck, Zap, Wrench, FileCheck, Award, Activity, CheckCircle2, Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Tone = "card" | "secondary" | "accent" | "deep";

export type StackingCardItem = {
  name: string;
  number?: string;
  tagline?: string;
  description?: string;
  badge?: string;
  imageSrc?: string;
  imageAlt?: string;
  highlights?: string[];
  iconName?: string;
  tone?: Tone;
};

type StackingCardsIntroProps = {
  items: StackingCardItem[];
  title?: string;
  label?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const TONES: Record<Tone, string> = {
  card: "bg-card text-card-foreground border border-border/80 shadow-md",
  secondary: "bg-secondary text-secondary-foreground border border-border/80 shadow-md",
  accent: "bg-[color-mix(in_srgb,var(--accent)_12%,var(--card))] text-card-foreground border border-accent/30 shadow-md",
  deep: "bg-deep text-white border border-border/30 shadow-lg",
};

const CYCLE: Tone[] = ["card", "secondary", "deep", "accent", "card", "deep"];

const WIDE_FAN: Record<number, { rotate: number[]; y: number[] }> = {
  3: { rotate: [-5, 0, 5], y: [2, 0, 2] },
  4: { rotate: [-6, -2, 2, 6], y: [2.5, 0.5, 0.5, 2.5] },
  5: { rotate: [-6, -3, 0, 3, 6], y: [2.5, 1, 0, 1, 2.5] },
  6: { rotate: [-7, -4, -1, 1, 4, 7], y: [3, 1.5, 0.5, 0.5, 1.5, 3] },
};

const NARROW = [0, 3, -3, 2, -2, 1];

const getSpreadX = (i: number, n: number) => {
  if (n === 3) return [-13.75, 0, 13.75][i];
  if (n === 4) return [-24, -8, 8, 24][i];
  if (n === 5) return [-28, -14, 0, 14, 28][i];
  if (n === 6) return [-35, -21, -7, 7, 21, 35][i];
  return n > 1 ? (i - (n - 1) / 2) * (27 / (n - 1)) : 0;
};

const getIcon = (iconName?: string) => {
  switch (iconName) {
    case "Cpu":
      return <Cpu className="size-4 sm:size-5 text-accent" />;
    case "ShieldCheck":
      return <ShieldCheck className="size-4 sm:size-5 text-accent" />;
    case "Zap":
      return <Zap className="size-4 sm:size-5 text-accent" />;
    case "Wrench":
      return <Wrench className="size-4 sm:size-5 text-accent" />;
    case "FileCheck":
    case "Database":
      return <FileCheck className="size-4 sm:size-5 text-accent" />;
    case "Award":
      return <Award className="size-4 sm:size-5 text-accent" />;
    default:
      return <Activity className="size-4 sm:size-5 text-accent" />;
  }
};

export default function StackingCardsIntro({
  items,
  title,
  ariaLabel,
  className,
}: StackingCardsIntroProps) {
  const ref = useRef<HTMLElement>(null);
  const total = items.length;

  useGSAP(
    () => {
      const section = ref.current;
      if (!section) return;
      const rows = gsap.utils.toArray<HTMLElement>("[data-intro-item]", section);
      const mm = gsap.matchMedia();

      mm.add(
        {
          base: "all",
          wide: "(min-width: 768px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { wide, reduce } = ctx.conditions ?? {};
          const fanConfig = WIDE_FAN[total] || WIDE_FAN[6];

          rows.forEach((row, i) => {
            const card = row.firstElementChild as HTMLElement | null;
            if (!card) return;

            const em = parseFloat(getComputedStyle(row).fontSize);
            const top = parseFloat(getComputedStyle(row).top) || 0;
            const end = {
              rotate: wide
                ? fanConfig.rotate[i % fanConfig.rotate.length]
                : NARROW[i % NARROW.length],
              x: wide ? getSpreadX(i, total) * em : 0,
              y: wide ? fanConfig.y[i % fanConfig.y.length] * em : 0,
            };

            if (reduce) {
              gsap.set(card, end);
              return;
            }

            gsap.set(card, { rotate: 0, x: 0, y: 0, scale: 1 });
            gsap.to(card, {
              ...end,
              ease: "power1.in",
              scrollTrigger: {
                trigger: row,
                scrub: true,
                start: "top 75%",
                end: `top-=${top} top`,
              },
            });

            ScrollTrigger.create({
              trigger: row,
              start: `top-=${top} top`,
              onEnter: () => {
                const w = card.offsetWidth;
                const h = card.offsetHeight;
                gsap
                  .timeline()
                  .to(card, {
                    scaleX: (w + em * 1.5) / w,
                    scaleY: (h - em * 0.5) / h,
                    duration: 0.1,
                    ease: "power1.out",
                  })
                  .to(card, {
                    scaleX: 1,
                    scaleY: 1,
                    duration: 1,
                    ease: "elastic.out(1, 0.3)",
                  });
              },
            });
          });
        }
      );

      return () => mm.revert();
    },
    { scope: ref, dependencies: [total] }
  );

  return (
    <section
      ref={ref}
      aria-label={ariaLabel ?? title ?? "Steps"}
      className={cn(
        "relative w-full overflow-x-clip px-4 text-[min(0.85rem,1.8svh)] md:px-6 md:text-[min(1rem,2svh)]",
        className
      )}
    >
      <div className="mx-auto flex w-full w-[var(--container)] flex-col items-center gap-[4em] sm:gap-[5em]">
        {items.map((item, i) => (
          <div
            key={`${i}-${item.name}`}
            data-intro-item
            className="sticky top-[calc(50svh-14em)] w-full max-w-[21em] sm:max-w-[23em]"
          >
            <div
              className={cn(
                "flex aspect-[3/4.2] sm:aspect-[3/4] w-full flex-col justify-between overflow-hidden rounded-[var(--radius-card)] p-5 sm:p-6 will-change-transform transition-colors duration-300",
                TONES[item.tone ?? CYCLE[i % CYCLE.length]]
              )}
            >
              {/* Header: Number, Badge, and Icon */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-extrabold tracking-tight text-accent">
                    {item.number ?? `0${i + 1}.`}
                  </span>
                  {item.badge && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent font-semibold">
                      <CheckCircle2 className="size-3 text-accent shrink-0" />
                      {item.badge}
                    </span>
                  )}
                  <div className="flex size-9 sm:size-10 items-center justify-center rounded-[var(--radius)] border border-accent/30 bg-accent/10 text-accent shrink-0">
                    {getIcon(item.iconName)}
                  </div>
                </div>

                {/* Body Content */}
                <div className="mt-4">
                  <h3 className="text-base sm:text-lg font-bold font-[family-name:var(--font-heading)] leading-snug tracking-tight">
                    {item.name}
                  </h3>
                  {item.tagline && (
                    <p className="mt-1 font-mono text-[10px] sm:text-[11px] text-accent uppercase font-medium tracking-wider">
                      {item.tagline}
                    </p>
                  )}
                  {item.description && (
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-muted-foreground line-clamp-3">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Optional Photo */}
              {item.imageSrc && (
                <div className="mt-3 overflow-hidden rounded-[var(--radius-image)] border border-border/50 shadow-sm">
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt || item.name}
                    className="h-24 sm:h-28 w-full object-cover"
                  />
                </div>
              )}

              {/* Highlights Check Pills */}
              {item.highlights && item.highlights.length > 0 && !item.imageSrc && (
                <div className="mt-4 border-t border-border/40 pt-3 flex flex-wrap gap-1.5">
                  {item.highlights.slice(0, 3).map((hl, hIdx) => (
                    <span
                      key={hIdx}
                      className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] bg-background/80 px-2.5 py-1 font-mono text-[10px] text-foreground font-medium border border-border/40"
                    >
                      <Check className="size-2.5 text-accent shrink-0" />
                      {hl}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        <div aria-hidden="true" className="h-[30svh] w-full" />
      </div>
    </section>
  );
}
