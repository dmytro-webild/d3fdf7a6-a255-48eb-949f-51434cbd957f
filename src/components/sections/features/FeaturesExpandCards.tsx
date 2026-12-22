"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";

gsap.registerPlugin(ScrollTrigger);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Card = {
  label?: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  cta?: { text: string; href: string };
};

type FeaturesExpandCardsProps = {
  label?: string;
  title: string;
  description?: string;
  items: Card[];
  ariaLabel?: string;
  className?: string;
};

const WIDE = { rotate: [-5, 2, 6, -3, 4], y: [2.125, 0, 4.5, 1, 3] };
const WIDE4 = { rotate: [-6, -2, 2, 6], y: [2.5, 0.5, 0.5, 2.5] };
const NARROW = [0, 4, -4, 2];

const spreadX = (i: number, n: number) => {
  if (n === 3) return [-13.75, 0, 13][i];
  if (n === 4) return [-28, -9.5, 9.5, 28][i];
  return n > 1 ? (i - (n - 1) / 2) * (26 / (n - 1)) : 0;
};

const pad = (n: number) => String(n).padStart(2, "0");

const CARD_TONES = [
  "bg-deep text-white border-white/10 shadow-[0_1.5rem_4rem_-1rem_rgba(0,0,0,0.3)]",
  "bg-card text-foreground border-border shadow-lg",
  "bg-secondary text-foreground border-border shadow-lg",
  "bg-[color-mix(in_srgb,var(--accent)_12%,var(--card))] text-foreground border-accent/30 shadow-lg",
];

const FeaturesExpandCards = ({ label, title, description, items = [], ariaLabel, className }: FeaturesExpandCardsProps) => {
  const ref = useRef<HTMLElement>(null);
  const total = items.length;

  useGSAP(
    () => {
      const section = ref.current;
      if (!section) return;
      const rows = gsap.utils.toArray<HTMLElement>("[data-intro-item]", section);
      const mm = gsap.matchMedia();
      mm.add({ base: "all", wide: "(min-width: 880px)", reduce: "(prefers-reduced-motion: reduce)" }, (ctx) => {
        const { wide, reduce } = ctx.conditions ?? {};
        rows.forEach((row, i) => {
          const card = row.firstElementChild as HTMLElement | null;
          if (!card) return;
          const em = parseFloat(getComputedStyle(row).fontSize);
          const top = parseFloat(getComputedStyle(row).top) || 0;
          const fan = total === 4 ? WIDE4 : WIDE;
          const end = {
            rotate: wide ? fan.rotate[i % fan.rotate.length] : NARROW[i % NARROW.length],
            x: wide ? spreadX(i, total) * em : 0,
            y: wide ? fan.y[i % fan.y.length] * em : 0,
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
                .to(card, { scaleX: (w + em * 1.5) / w, scaleY: (h - em * 0.5) / h, duration: 0.1, ease: "power1.out" })
                .to(card, { scaleX: 1, scaleY: 1, duration: 1, ease: "elastic.out(1, 0.3)" });
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [total] },
  );

  return (
    <section
      ref={ref}
      aria-label={ariaLabel ?? title}
      className={cn("relative w-full overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center text-center">
          {label && <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">{label}</p>}
          <TerminalTitleSweep
            text={title}
            className="mt-[clamp(0.75rem,1.4vw,1.25rem)] max-w-[16em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.05em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          />
          {description && (
            <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.4] tracking-[0.02em]">{description}</p>
          )}
        </div>

        <div className="mx-auto mt-[clamp(3rem,6vw,5rem)] flex w-full flex-col items-center gap-[5.5em]">
          {items.map((card, i) => (
            <div key={`${i}-${card.title}`} data-intro-item className="sticky top-[calc(50svh-14.5em)] w-full max-w-[22em] md:max-w-[21em]">
              <div
                className={cn(
                  "flex min-h-[25em] w-full flex-col justify-between overflow-hidden rounded-[var(--radius-card)] p-6 md:p-8 will-change-transform border",
                  CARD_TONES[i % CARD_TONES.length]
                )}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[length:clamp(2rem,3.5vw,3rem)] font-bold leading-none tracking-[var(--label-tracking)] opacity-80">
                      {pad(i + 1)}
                    </p>
                    {card.label && (
                      <span className="rounded-full bg-accent/20 px-3 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
                        {card.label}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-balance text-[length:var(--text-h3)] leading-[1.15] tracking-[-0.02em] [font-family:var(--font-heading)] font-semibold">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[length:var(--text-small)] leading-relaxed opacity-85 line-clamp-3">
                    {card.description}
                  </p>
                </div>

                {card.imageSrc && (
                  <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-image)] border border-border/20">
                    <Media
                      src={card.imageSrc}
                      alt={card.imageAlt || card.title}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                )}

                {card.cta && (
                  <div className="mt-5 pt-1">
                    <a
                      href={card.cta.href}
                      className={cn(
                        "w-full text-center min-h-[3.25rem]",
                        i % 2 === 0 ? "btn-primary" : "btn-secondary"
                      )}
                    >
                      <span className="btn-label">{card.cta.text}</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
          <div aria-hidden="true" className="h-[35svh] w-full" />
        </div>
      </div>
    </section>
  );
};

export default FeaturesExpandCards;
