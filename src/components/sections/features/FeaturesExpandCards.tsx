"use client";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import CardWheelSlider, { type CardWheelSliderItem } from "@/components/animation/CardWheelSlider";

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
  items?: Card[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Card[] = [
  {
    label: "Diagnostics",
    title: "OEC Diagnostics",
    description: "Official dealer-level electronic scan and fault code troubleshooting delivered directly to your location.",
    imageSrc: "https://img.b2bpic.net/free-photo/focused-manly-woman-is-doing-car-diagnostic-with-computer-help-auto-service_613910-17106.jpg?_wi=1",
  },
  {
    label: "Servicing",
    title: "Genuine Parts",
    description: "Manufacturer-spec interval service using factory original Mazda parts and certified Skyactiv fluids.",
    imageSrc: "https://img.b2bpic.net/free-photo/car-being-taking-care-workshop_23-2149580564.jpg?_wi=1",
  },
  {
    label: "Technology",
    title: "Skyactiv Tech",
    description: "Specialized tuning for Skyactiv engine, transmission and chassis dynamics.",
    imageSrc: "https://img.b2bpic.net/free-photo/bearded-mechanic-specialist-repairs-car-engine-which-is-raised-hydraulic-lift-garage-service-station_613910-4877.jpg?_wi=2",
  },
  {
    label: "Repairs",
    title: "Mobile Repairs",
    description: "On-site brake pad replacement, battery testing, wiring and mobile repairs brought to your door.",
    imageSrc: "https://img.b2bpic.net/free-photo/mechanic-changing-brake-discs-car-service_1303-26910.jpg?_wi=1",
  },
];

const FeaturesExpandCards = ({
  label,
  title,
  description,
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: FeaturesExpandCardsProps) => {
  const activeItems = items.length ? items : DEFAULT_ITEMS;

  const wheelItems: CardWheelSliderItem[] = activeItems.map((item) => ({
    title: item.title,
    description: item.description,
    imageSrc: item.imageSrc || "https://img.b2bpic.net/free-photo/car-being-taking-care-workshop_23-2149580564.jpg",
    badge: item.label,
  }));

  return (
    <section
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

        <div className="mt-8 md:mt-14">
          <CardWheelSlider
            items={wheelItems}
            carouselLabel="Mazda Services Wheel"
            slidesLabel="Mazda Service Cards"
            previousLabel="Previous service"
            nextLabel="Next service"
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturesExpandCards;
