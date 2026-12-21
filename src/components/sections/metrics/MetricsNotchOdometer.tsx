import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import NickhoOdometer from "@/components/kit/NickhoOdometer";
import TerminalNotch from "@/components/kit/TerminalNotch";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Metric = { value: number; prefix?: string; suffix?: string; label: string };

type MetricsNotchOdometerProps = {
  label?: string;
  title?: string;
  context?: string;
  items: Metric[];
  ariaLabel?: string;
  className?: string;
};

const columns = (count: number) => {
  if (count <= 1) return "grid-cols-1";
  if (count === 2) return "grid-cols-1 sm:grid-cols-2";
  if (count === 4) return "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4";
  return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
};

const MetricsNotchOdometer = ({ label, title, context, items, ariaLabel, className }: MetricsNotchOdometerProps) => {
  const listRef = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const play = useInView(listRef, { once: true, amount: 0.3 });

  return (
    <section aria-label={ariaLabel ?? title ?? context ?? "Key figures"} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        {(label || title) && (
          <div className="mx-auto mb-[clamp(2.5rem,6vw,5rem)] flex max-w-[60rem] flex-col items-center gap-[clamp(0.75rem,1.4vw,1.25rem)] text-center">
            {label && <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">{label}</p>}
            {title && (
              <TerminalTitleSweep
                text={title}
                className="max-w-[16em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
              />
            )}
          </div>
        )}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: kit.base, ease: [0.215, 0.61, 0.355, 1] }}
        >
          <TerminalNotch
            top={{ from: 1, to: -1 }}
            cornerRadius={20}
            className="bg-deep bg-[radial-gradient(60%_80%_at_30%_25%,color-mix(in_srgb,var(--accent)_16%,transparent),transparent_70%)] px-[clamp(1.25rem,3.2vw,2.75rem)] pb-[clamp(1.75rem,3.4vw,3rem)] pt-[calc(clamp(1.75rem,3.4vw,3rem)+2.5rem)] text-deep-foreground"
          >
            {context && (
              <p className="mb-[clamp(1.75rem,3.4vw,3rem)] max-w-[28em] text-balance text-[length:var(--text-h3)] leading-[1.2] tracking-[-0.02em] [font-family:var(--font-heading)]">
                {context}
              </p>
            )}
            <ul ref={listRef} className={cn("grid gap-x-[var(--gap)] gap-y-[clamp(1.75rem,3vw,2.5rem)]", columns(items.length))}>
              {items.map((item, index) => (
                <li key={index} className="flex min-w-0 flex-col gap-3 border-t border-deep-foreground/15 pt-[clamp(1.25rem,2vw,1.75rem)] [container-type:inline-size]">
                  <NickhoOdometer
                    value={item.value}
                    prefix={item.prefix}
                    suffix={item.suffix}
                    play={play}
                    duration={1.2}
                    delay={0.15 + index * 0.1}
                    className="font-mono text-[length:min(var(--text-h2),15cqi)] tracking-[-0.02em]"
                  />
                  <motion.p
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={play || reduce ? { opacity: 1, y: 0 } : undefined}
                    transition={{ duration: kit.base, ease: kit.ease, delay: 0.35 + index * 0.1 }}
                    className="text-balance text-[length:var(--text-body)] leading-[1.4] text-deep-foreground/70 [overflow-wrap:anywhere]"
                  >
                    {item.label}
                  </motion.p>
                </li>
              ))}
            </ul>
          </TerminalNotch>
        </motion.div>
      </div>
    </section>
  );
};

export default MetricsNotchOdometer;
