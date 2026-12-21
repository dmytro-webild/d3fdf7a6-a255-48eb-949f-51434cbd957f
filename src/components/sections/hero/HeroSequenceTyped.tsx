import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalNotch from "@/components/kit/TerminalNotch";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type HeroSequenceTypedProps = {
  label?: string;
  title?: string;
  lines: string[];
  imageSrc: string;
  imageAlt?: string;
  videoSrc?: string;
  scrollHint?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const useCentreOrigins = (ref: RefObject<HTMLElement | null>, key: string) => {
  const [origins, setOrigins] = useState<string[]>([]);
  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const measure = () => {
      const cx = box.offsetWidth / 2;
      const cy = box.offsetHeight / 2;
      const words = Array.from(box.querySelectorAll<HTMLElement>("[data-word]"));
      setOrigins(words.map((word) => `${cx - word.offsetLeft}px ${cy - word.offsetTop}px`));
    };
    measure();
    document.fonts.ready.then(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [ref, key]);
  return origins;
};

const OutWord = ({ index, total, progress, origin, reduce, children }: { index: number; total: number; progress: MotionValue<number>; origin?: string; reduce: boolean; children: ReactNode }) => {
  const reverse = total - 1 - index;
  const gap = total > 1 ? Math.min(0.08, 0.32 / (total - 1)) : 0;
  const length = 1 - (total - 1) * gap;
  const local = useTransform(progress, (v) => {
    const t = clamp01((v - reverse * gap) / length);
    return t * t;
  });
  const scale = useTransform(local, (t) => (reduce ? 1 : 1 + t));
  const opacity = useTransform(local, (t) => 1 - t);
  const filter = useTransform(local, (t) => (reduce ? "none" : `blur(${8 * t}px)`));
  return (
    <motion.div data-word className="inline-block whitespace-nowrap will-change-transform" style={{ scale, opacity, filter, transformOrigin: origin }}>
      {children}
    </motion.div>
  );
};

const InWord = ({ word, index, total, progress, origin, reduce }: { word: string; index: number; total: number; progress: MotionValue<number>; origin?: string; reduce: boolean }) => {
  const span = (total - 1) * 0.15 + 0.8;
  const local = useTransform(progress, (v) => clamp01((v * span - index * 0.15) / 0.8));
  const scale = useTransform(local, (t) => (reduce ? 1 : t));
  const filter = useTransform(local, (t) => (reduce ? "none" : `blur(${8 * (1 - t)}px)`));
  const color = useTransform(local, (t) => (t < 0.999 ? "var(--accent)" : "white"));
  return (
    <motion.div data-word className="inline-block whitespace-nowrap will-change-transform" style={{ scale, opacity: local, filter, color, transformOrigin: origin } as MotionStyle}>
      {word}
    </motion.div>
  );
};

const HeroSequenceTyped = ({
  label,
  title,
  lines,
  imageSrc,
  imageAlt = "",
  videoSrc,
  scrollHint = "Scroll to explore",
  primaryButton,
  secondaryButton,
  introDelay = 0.4,
  ariaLabel,
  className,
}: HeroSequenceTypedProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const chars = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = Boolean(useReducedMotion());
  const shown = lines.filter((line) => line.trim()).slice(0, 3);
  const heading = title?.trim() || shown[0] || "";
  const statement = title?.trim() ? shown : shown.slice(1);
  const titleWords = heading.split(/\s+/).filter(Boolean);
  const lineWords = statement.map((line) => line.split(/\s+/).filter(Boolean));
  const statementTotal = lineWords.reduce((sum, words) => sum + words.length, 0);
  const hasButtons = Boolean(primaryButton || secondaryButton);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const { scrollYProgress: exit } = useScroll({ target: sectionRef, offset: ["end end", "end start"] });
  const out = useTransform(scrollYProgress, [0, 0.32], [0, 1]);
  const grow = useTransform(scrollYProgress, [0.3, 0.78], [0, 1]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.12, 1]);
  const mediaY = useTransform(exit, [0, 1], ["0%", "50%"]);
  const shade = useTransform(scrollYProgress, [0.2, 0.5], [0, 1]);
  const footY = useTransform(out, [0, 0.6], ["0%", "100%"]);
  const footOpacity = useTransform(out, [0, 0.5], [1, 0]);
  const footPointer = useTransform(footOpacity, (v) => (v < 0.05 ? "none" : "auto"));

  const titleOrigins = useCentreOrigins(titleRef, heading);
  const statementOrigins = useCentreOrigins(statementRef, statement.join("|"));

  useEffect(() => {
    const list = chars.current.filter((el): el is HTMLDivElement => !!el);
    if (!list.length || reduce) return;
    const probe = list[0];
    const prev = probe.style.color;
    probe.style.color = "var(--accent)";
    const accent = getComputedStyle(probe).color;
    probe.style.color = prev;
    const white = getComputedStyle(probe).color;
    const stagger = Math.min(0.045, 1.2 / list.length);
    const animations = list.map((el, i) =>
      el.animate(
        [
          { opacity: 0, color: accent },
          { opacity: 1, color: accent, offset: 0.4 },
          { opacity: 1, color: white },
        ],
        { duration: 800, delay: (introDelay + 0.2 + i * stagger) * 1000, easing: "cubic-bezier(0.45, 0, 0.55, 1)", fill: "backwards" },
      ),
    );
    return () => animations.forEach((animation) => animation.cancel());
  }, [heading, introDelay, reduce]);

  let charIndex = 0;
  let statementIndex = 0;

  return (
    <section ref={sectionRef} data-scene aria-label={ariaLabel ?? heading ?? "Hero"} className={cn("relative z-[2] bg-background text-deep-foreground", className)}>
      <TerminalNotch bottom={{}} className="-mb-[1.25rem] bg-deep lg:-mb-[2.5rem]">
        <div className={cn("relative", statement.length ? "h-[260svh]" : "h-[160svh]")}>
          <div className="sticky top-0 h-svh min-h-[32rem] overflow-hidden text-white">
            <motion.div style={reduce ? undefined : ({ y: mediaY } as MotionStyle)} className="absolute inset-0">
              <motion.div style={{ scale: mediaScale }} className="size-full">
                {videoSrc ? (
                  <video src={videoSrc} poster={imageSrc} autoPlay muted loop playsInline aria-label={imageAlt || undefined} className="size-full object-cover" />
                ) : (
                  <Media src={imageSrc} alt={imageAlt} decoding="async" fetchPriority="high" className="size-full object-cover" />
                )}
              </motion.div>
              <div aria-hidden="true" className="absolute inset-0 bg-black/40" />
              <motion.div aria-hidden="true" style={{ opacity: shade }} className="absolute inset-0 bg-black/45" />
            </motion.div>

            <div className="absolute inset-0 flex flex-col items-center justify-center px-[var(--gutter)] pb-[clamp(2rem,6svh,4rem)] text-center">
              {label && (
                <motion.div style={{ opacity: footOpacity }} className="mb-[clamp(0.75rem,1.4vw,1.25rem)]">
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay }}
                    className="flex items-center gap-[0.625rem]"
                  >
                    <div aria-hidden="true" className="size-[0.5rem] shrink-0 bg-accent" />
                    <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-white/80">{label}</p>
                  </motion.div>
                </motion.div>
              )}
              <h1
                ref={titleRef}
                aria-label={heading}
                className="relative max-w-[min(100%,13em)] text-[length:min(var(--text-display),12.5vw)] leading-[0.98] tracking-[-0.035em] text-balance"
              >
                {titleWords.map((word, w) => (
                  <div key={w} aria-hidden="true" className="inline">
                    {w > 0 && " "}
                    <OutWord index={w} total={titleWords.length} progress={out} origin={titleOrigins[w]} reduce={reduce}>
                      {Array.from(word).map((char) => {
                        const i = charIndex++;
                        return (
                          <div key={i} ref={(el) => void (chars.current[i] = el)} className="inline">
                            {char}
                          </div>
                        );
                      })}
                    </OutWord>
                  </div>
                ))}
              </h1>
              <div className="mt-[clamp(1.5rem,3vw,2.5rem)] w-full overflow-hidden sm:w-auto">
                <motion.div style={{ y: footY, opacity: footOpacity, pointerEvents: footPointer }} className="flex justify-center">
                  {hasButtons ? (
                    <motion.div
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1, ease: EXPO_OUT, delay: introDelay + 0.6 }}
                      className="flex w-full flex-col items-stretch justify-center gap-[0.5rem] sm:w-auto sm:flex-row"
                    >
                      {primaryButton && (
                        <a href={primaryButton.href} className="btn-primary min-h-[3.25rem] px-[clamp(1.5rem,3vw,2.5rem)] tracking-[0.12375rem]">
                          <p className="btn-label">{primaryButton.text}</p>
                        </a>
                      )}
                      {secondaryButton && (
                        <a href={secondaryButton.href} className="btn-secondary min-h-[3.25rem] bg-background px-[clamp(1.5rem,3vw,2.5rem)] tracking-[0.12375rem]">
                          <p className="btn-label">{secondaryButton.text}</p>
                        </a>
                      )}
                    </motion.div>
                  ) : (
                    scrollHint && (
                      <p className="whitespace-nowrap font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-white/80">{scrollHint}</p>
                    )
                  )}
                </motion.div>
              </div>
            </div>

            {statement.length > 0 && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-[var(--gutter)]">
                <div
                  ref={statementRef}
                  className="relative max-w-[min(100%,16em)] text-center text-[length:min(var(--text-h1),10.5vw)] leading-[1.08] tracking-[-0.035em] text-balance"
                >
                  <p className="sr-only">{statement.join(" ")}</p>
                  {lineWords.map((words, l) => (
                    <div key={l} aria-hidden="true" className="block">
                      {words.map((word, i) => {
                        const index = statementIndex++;
                        return (
                          <div key={i} className="inline">
                            {i > 0 && " "}
                            <InWord word={word} index={index} total={statementTotal} progress={grow} origin={statementOrigins[index]} reduce={reduce} />
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </TerminalNotch>
    </section>
  );
};

export default HeroSequenceTyped;
