import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import TerminalNotch from "@/components/kit/TerminalNotch";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TestimonialNotchVideoProps = {
  label?: string;
  quote: string;
  name: string;
  role?: string;
  company?: string;
  avatarSrc?: string;
  avatarAlt?: string;
  imageSrc: string;
  imageAlt?: string;
  videoSrc?: string;
  ariaLabel?: string;
  className?: string;
};

const TestimonialNotchVideo = ({ label, quote, name, role, company, avatarSrc, avatarAlt, imageSrc, imageAlt = "", videoSrc, ariaLabel, className }: TestimonialNotchVideoProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  usePreloadImages(sectionRef);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-12%", "12%"]);
  const text = quote.trim().replace(/^["“”']+|["“”']+$/g, "");
  const meta = [role, company].filter(Boolean).join(", ");

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? `Testimonial from ${name}`} className={cn("relative isolate text-white", className)}>
      <TerminalNotch top={{ from: 0, to: -1 }} bottom={{ from: -1, to: 0 }} className="absolute inset-x-0 -bottom-5 -top-5 -z-10 overflow-hidden bg-deep lg:-bottom-10 lg:-top-10">
        <motion.div style={{ y }} className="absolute inset-x-0 -bottom-[14%] -top-[14%]">
          {videoSrc ? (
            <video src={videoSrc} poster={imageSrc} autoPlay muted loop playsInline aria-hidden="true" className="size-full object-cover" />
          ) : (
            <Media src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" className="size-full object-cover" />
          )}
        </motion.div>
        <div aria-hidden="true" className="absolute inset-0 backdrop-blur-[18px]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_srgb,black_80%,transparent)_0%,color-mix(in_srgb,black_72%,transparent)_55%,color-mix(in_srgb,black_90%,transparent)_100%)]" />
      </TerminalNotch>
      <figure className="mx-auto flex w-[var(--container)] flex-col items-center py-[clamp(9rem,16vw,15rem)] text-center">
        {label && <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-white/65">{label}</p>}
        <blockquote className={cn("max-w-[18em] text-[length:var(--text-h2)]", label && "mt-[clamp(0.75rem,1.4vw,1.25rem)]")}>
          <TerminalTitleSweep
            tag="p"
            text={`“${text}”`}
            from="color-mix(in srgb, white 22%, black)"
            final="white"
            className="text-balance leading-[1.1] tracking-[-0.03em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          />
        </blockquote>
        <motion.figcaption
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: kit.slow, ease: kit.ease, delay: 0.5 }}
          className="mt-[clamp(2rem,4vw,3rem)] flex max-w-full flex-col items-center gap-[1rem] border-t border-white/20 pt-[clamp(1.25rem,2vw,1.75rem)] text-center sm:flex-row sm:text-left"
        >
          {avatarSrc && <Media src={avatarSrc} alt={avatarAlt ?? name} loading="lazy" decoding="async" className="size-[3rem] shrink-0 rounded-full object-cover" />}
          <div className="flex min-w-0 flex-col items-center gap-[0.375rem] sm:items-start">
            <p className="text-[length:var(--text-body)] font-medium leading-[1.2] [overflow-wrap:anywhere]">{name}</p>
            {meta && (
              <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)] text-white/65 [overflow-wrap:anywhere]">
                {meta}
              </p>
            )}
          </div>
        </motion.figcaption>
      </figure>
    </section>
  );
};

export default TestimonialNotchVideo;
