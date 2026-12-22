import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import CardWheelSlider, { type CardWheelSliderItem } from "@/components/animation/CardWheelSlider";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ServiceItem = {
  name: string;
  description?: string;
  imageSrc?: string;
  badge?: string;
};

type AboutCentredStatementLogosProps = {
  label?: string;
  title: string;
  description?: string;
  items?: ServiceItem[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_MAP: Record<string, { description: string; imageSrc: string; badge: string }> = {
  "OEM Diagnostics": {
    badge: "01 / Diagnostics",
    description: "Official dealer-level Mazda electronic scan, module programming & fault clearing.",
    imageSrc: "photo://mazda oem diagnostic computer scan",
  },
  "Genuine Parts": {
    badge: "02 / Components",
    description: "Factory original Mazda parts & certified Skyactiv oils for maximum longevity.",
    imageSrc: "photo://genuine car spare parts mazda engine",
  },
  "Skyactiv Tech": {
    badge: "03 / Technology",
    description: "Specialized tuning for Skyactiv engine, transmission & chassis dynamics.",
    imageSrc: "photo://modern mazda skyactiv engine detail",
  },
  "Mobile Repairs": {
    badge: "04 / Service",
    description: "Fully equipped mobile workshop delivering expert service straight to your door.",
    imageSrc: "photo://mobile mechanic servicing car outside",
  },
  "Digital Record": {
    badge: "05 / DSR Update",
    description: "Official Mazda Digital Service Record entries to preserve full dealer warranty.",
    imageSrc: "photo://digital tablet car service check record",
  },
};

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const AboutCentredStatementLogos = ({
  label = "About MSMT",
  title,
  description,
  items = [],
  ariaLabel,
  className,
}: AboutCentredStatementLogosProps) => {
  const reduce = useReducedMotion();

  // Convert input items to CardWheelSliderItem format
  const wheelItems: CardWheelSliderItem[] = items.length
    ? items.map((item, idx) => {
        const fallback = DEFAULT_MAP[item.name] || {
          badge: `0${idx + 1} / Service`,
          description: "Professional mobile Mazda specialist service.",
          imageSrc: "photo://mazda car mechanic repair",
        };
        return {
          title: item.name,
          description: item.description || fallback.description,
          imageSrc: item.imageSrc || fallback.imageSrc,
          badge: item.badge || fallback.badge,
        };
      })
    : [
        {
          title: "OEM Diagnostics",
          description: "Official dealer-level Mazda electronic scan, module programming & fault clearing.",
          imageSrc: "photo://mazda oem diagnostic computer scan",
          badge: "01 / Diagnostics",
        },
        {
          title: "Genuine Parts",
          description: "Factory original Mazda parts & certified Skyactiv oils for maximum longevity.",
          imageSrc: "photo://genuine car spare parts mazda engine",
          badge: "02 / Components",
        },
        {
          title: "Skyactiv Tech",
          description: "Specialized tuning for Skyactiv engine, transmission & chassis dynamics.",
          imageSrc: "photo://modern mazda skyactiv engine detail",
          badge: "03 / Technology",
        },
        {
          title: "Mobile Repairs",
          description: "Fully equipped mobile workshop delivering expert service straight to your door.",
          imageSrc: "photo://mobile mechanic servicing car outside",
          badge: "04 / Service",
        },
        {
          title: "Digital Record",
          description: "Official Mazda Digital Service Record entries to preserve full dealer warranty.",
          imageSrc: "photo://digital tablet car service check record",
          badge: "05 / DSR Update",
        },
      ];

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn(
        "relative bg-background py-[var(--section-space)] text-foreground overflow-hidden",
        className
      )}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {label && (
          <p className="text-[length:var(--text-body-lg)] font-mono uppercase tracking-wider text-muted-foreground">
            {label}
          </p>
        )}
        <TerminalTitleSweep
          text={title}
          className={cn(
            "max-w-[18em] text-[length:var(--text-h1)] leading-none tracking-[-0.04em] text-balance",
            label && "mt-[clamp(0.75rem,1.4vw,1.25rem)]"
          )}
        />
        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.9, ease: EXPO_OUT, delay: 0.2 }}
            className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-[length:var(--text-body-lg)] leading-[1.45] tracking-[0.01em] text-muted-foreground text-pretty"
          >
            {description}
          </motion.p>
        )}
      </div>

      <div className="mt-6 md:mt-10">
        <CardWheelSlider
          items={wheelItems}
          carouselLabel="Mazda Services Wheel"
          slidesLabel="Mazda Service Cards"
          previousLabel="Previous service"
          nextLabel="Next service"
        />
      </div>
    </section>
  );
};

export default AboutCentredStatementLogos;
