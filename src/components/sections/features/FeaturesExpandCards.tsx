import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import SpatialCardSlider, { type SpatialCardItem } from "@/components/showcase/SpatialCardSlider";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type FeaturesExpandCardsProps = {
  label?: string;
  title: string;
  description?: string;
  items: SpatialCardItem[];
  ariaLabel?: string;
  className?: string;
};

const FeaturesExpandCards = ({
  label,
  title,
  description,
  items,
  ariaLabel,
  className,
}: FeaturesExpandCardsProps) => {
  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center text-center">
          {label && (
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {label}
            </p>
          )}
          <TerminalTitleSweep
            text={title}
            className="mt-[clamp(0.75rem,1.4vw,1.25rem)] max-w-[18em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.05em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          />
          {description && (
            <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.4] tracking-[0.02em] text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        <div className="mt-[clamp(2rem,4vw,3.5rem)]">
          <SpatialCardSlider
            items={items}
            prevLabel="Prev"
            nextLabel="Next"
            ariaLabel={ariaLabel ?? title}
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturesExpandCards;
