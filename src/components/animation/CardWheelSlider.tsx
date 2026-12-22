"use client";

/* eslint-disable react-hooks/refs */
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Media from "@/components/kit/Media";
import { usePreloadImages } from "@/components/kit/kitMotion";
import { useFullBleed } from "@/components/kit/useFullBleed";

gsap.registerPlugin(Draggable, InertiaPlugin, CustomEase, ScrollTrigger);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EASE = CustomEase.create("arc-carousel", "0.25, 0.1, 0, 1");
const DURATION = 1;

export type CardWheelSliderItem = {
  title: string;
  description?: string;
  imageSrc?: string;
  videoSrc?: string;
  badge?: string;
};

type CardWheelControls = {
  prev: () => void;
  next: () => void;
  goTo: (index: number) => void;
  active: number;
  count: number;
};

interface CardWheelSliderProps {
  items?: CardWheelSliderItem[];
  className?: string;
  renderItem?: (item: CardWheelSliderItem, index: number) => ReactNode;
  renderControls?: (controls: CardWheelControls) => ReactNode;
  introStagger?: number;
  introStart?: string;
  controlsDelay?: number;
  carouselLabel?: string;
  slidesLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
  showDescription?: boolean;
  centerText?: boolean;
  maskControls?: boolean;
}

const DEFAULT_ITEMS: CardWheelSliderItem[] = [
  { title: "OEM Diagnostics", description: "Official Mazda digital diagnostics and fault code clearing.", imageSrc: "https://img.b2bpic.net/free-photo/mechanic-servicing-car-engine_1170-1305.jpg" },
  { title: "Genuine Parts", description: "Factory spec Mazda components and approved Skyactiv fluids.", imageSrc: "https://img.b2bpic.net/free-photo/gear-metal-wheels-isolated-white-background_93675-135486.jpg" },
  { title: "Skyactiv Tech", description: "Specialized engine, transmission and chassis optimization.", imageSrc: "https://img.b2bpic.net/free-photo/car-engine_1373-569.jpg" },
  { title: "Mobile Repairs", description: "Complete workshop service delivered straight to your driveway.", imageSrc: "https://img.b2bpic.net/free-photo/car-being-taking-care-workshop_23-2149580612.jpg" },
  { title: "Digital Record", description: "Official Mazda Digital Service Record updates for warranty compliance.", imageSrc: "https://img.b2bpic.net/free-photo/mechanic-using-digital-tablet_1170-1508.jpg" },
];

const mod = (value: number, total: number) => ((value % total) + total) % total;

const nearestDelta = (index: number, real: number, total: number) =>
  index - (real - Math.round((real - index) / total) * total);

const CardWheelSlider = ({
  items = DEFAULT_ITEMS,
  className = "",
  renderItem,
  renderControls,
  introStagger = 0.08,
  introStart = "top 80%",
  controlsDelay = 0.9,
  carouselLabel = "Carousel",
  slidesLabel = "Slides",
  previousLabel = "Previous slide",
  nextLabel = "Next slide",
  showDescription = true,
  centerText = false,
  maskControls = false,
}: CardWheelSliderProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const containerRef = useRef<HTMLDivElement>(null);
  usePreloadImages(containerRef, "150%");
  const trackRef = useRef<HTMLDivElement>(null);
  const proxyRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const introPlayed = useRef(false);
  const indexRef = useRef(0);
  const goRef = useRef<(target: "prev" | "next" | number) => void>(() => {});
  const go = useCallback((target: "prev" | "next" | number) => goRef.current(target), []);
  const [active, setActive] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [layout, setLayout] = useState(() => ({
    width: typeof window !== "undefined" ? window.innerWidth : 1024,
    step: typeof window !== "undefined" && window.innerWidth < 768 ? 14 : 18,
  }));

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    let timer: ReturnType<typeof setTimeout>;
    const update = () =>
      setLayout((prev) => (prev.width === window.innerWidth ? prev : { width: window.innerWidth, step: query.matches ? 14 : 18 }));
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(update, 200);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const count = items.length;
  const total = Math.ceil(Math.floor(360 / layout.step) / count) * count;

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    const proxy = proxyRef.current;
    const controls = controlsRef.current;
    if (!container || !track || !proxy || !controls || !layout.width) return;

    const ctx = gsap.context(() => {
      const step = layout.step;
      const cards = Array.from(track.children) as HTMLElement[];
      if (cards.length === 0) return;
      const itemWidth = cards[0].offsetWidth;
      const itemHeight = cards[0].offsetHeight;
      const originY = parseFloat(getComputedStyle(cards[0]).transformOrigin.split(" ")[1]) || itemHeight * 3.75;
      const proxyRadius = Math.max(0, originY - itemHeight / 2) + Math.max(itemWidth, itemHeight) * 0.525;
      const containerRect = container.getBoundingClientRect();
      const trackRect = track.getBoundingClientRect();

      gsap.set(proxy, {
        width: proxyRadius * 2,
        height: proxyRadius * 2,
        left: trackRect.left + trackRect.width / 2 - containerRect.left,
        top: trackRect.top - containerRect.top + originY - proxyRadius,
        xPercent: -50,
        rotation: -indexRef.current * step,
      });

      const setters = cards.map((card) => gsap.quickSetter(card, "rotation", "deg"));
      const getIndex = () => -(gsap.getProperty(proxy, "rotation") as number) / step;
      const spread = { value: introPlayed.current ? 1 : 0 };

      let settled = indexRef.current;
      setActive(mod(settled, count));

      const commit = (index: number) => {
        if (index === settled) return;
        settled = index;
        indexRef.current = index;
        setActive(mod(index, count));
      };

      const render = () => {
        const real = getIndex();
        setters.forEach((set, index) => set(nearestDelta(index, real, total) * step * spread.value));
      };

      const onDrag = () => {
        render();
        const real = getIndex();
        if (Math.abs(real - settled) > 0.6) commit(Math.round(real));
      };

      const tweenTo = (index: number) => {
        commit(index);
        gsap.to(proxy, { rotation: -index * step, duration: DURATION, ease: EASE, onUpdate: render, overwrite: true });
      };

      goRef.current = (target) => {
        if (spread.value < 1 || draggable.isPressed) return;
        if (target === "prev" || target === "next") {
          tweenTo(settled + (target === "next" ? 1 : -1));
          return;
        }
        const delta = mod(target - settled, count);
        tweenTo(settled + (delta > count / 2 ? delta - count : delta));
      };

      const [draggable] = Draggable.create(proxy, {
        type: "rotation",
        trigger: [proxy, ...cards],
        inertia: true,
        throwResistance: 2000,
        dragResistance: 0.05,
        maxDuration: 1,
        minDuration: 0.5,
        edgeResistance: 0.75,
        overshootTolerance: 0,
        snap: (value: number) => Math.round(value / step) * step,
        onDrag,
        onThrowUpdate: () => {
          render();
          commit(Math.round(-draggable.endRotation / step));
        },
        onThrowComplete: () => {
          render();
          commit(Math.round(getIndex()));
        },
        onPress: () => setIsDragging(true),
        onRelease: () => {
          setIsDragging(false);
          if (!draggable.isThrowing) tweenTo(settled);
        },
      });

      render();

      if (!introPlayed.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const panels = cards.map((card) => card.firstElementChild);
        draggable.disable();
        gsap.set(cards, { autoAlpha: 0 });
        gsap.set(panels, { scale: 0.85 });
        gsap.set(controls, { autoAlpha: 0, y: 20 });
        gsap
          .timeline({
            scrollTrigger: { trigger: container, start: "top 95%", toggleActions: "play none none none" },
            defaults: { ease: "expo.out" },
            onComplete: () => {
              introPlayed.current = true;
              draggable.enable();
            },
          })
          .to(spread, { value: 1, duration: 1.6, ease: "expo.inOut", onUpdate: render })
          .to(cards, { autoAlpha: 1, duration: 0.6, stagger: (index) => Math.abs(nearestDelta(index, 0, total)) * introStagger }, 0)
          .to(panels, { scale: 1, duration: 1.2, stagger: (index) => Math.abs(nearestDelta(index, 0, total)) * introStagger }, 0)
          .to(controls, { autoAlpha: 1, y: 0, duration: 0.8 }, controlsDelay);
      } else {
        spread.value = 1;
        introPlayed.current = true;
        gsap.set(cards, { autoAlpha: 1 });
        gsap.set(controls, { autoAlpha: 1, y: 0 });
        render();
      }

      ScrollTrigger.refresh();
      return () => draggable.kill();
    }, container);

    return () => {
      gsap.killTweensOf(proxy);
      ctx.revert();
    };
  }, [layout, total, count, introStagger, introStart, controlsDelay]);

  const controlsNode = (
    <div ref={controlsRef} className="relative flex items-center justify-center gap-4 mt-6">
      {renderControls ? (
        renderControls({ prev: () => go("prev"), next: () => go("next"), goTo: (index) => go(index), active, count })
      ) : (
        <>
          <button
            type="button"
            aria-label={previousLabel}
            onClick={() => goRef.current("prev")}
            className="flex items-center justify-center size-10 min-h-0 p-0 cursor-pointer rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent"
          >
            <ArrowLeft className="size-4 text-foreground" strokeWidth={1.5} />
          </button>
          <div className="flex items-center gap-2 h-10 px-4 card rounded-full border border-border bg-card/80 backdrop-blur">
            {items.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === active}
                onClick={() => goRef.current(index)}
                className={cn(
                  "size-2.5 cursor-pointer rounded-full transition-all duration-200",
                  index === active ? "bg-primary w-6" : "bg-foreground/20 hover:bg-foreground/40"
                )}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label={nextLabel}
            onClick={() => goRef.current("next")}
            className="flex items-center justify-center size-10 min-h-0 p-0 cursor-pointer rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent"
          >
            <ArrowRight className="size-4 text-foreground" strokeWidth={1.5} />
          </button>
        </>
      )}
    </div>
  );

  const wheel = (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={carouselLabel}
      className={cn(
        "relative flex w-full flex-col items-center gap-8 py-8 md:py-20 antialiased [mask-image:linear-gradient(to_right,transparent_0%,black_6%,black_94%,transparent_100%)]",
        isDragging ? "cursor-grabbing" : "cursor-grab",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div ref={proxyRef} className="pointer-events-auto absolute rounded-full opacity-0" />
      </div>
      <div
        ref={trackRef}
        role="group"
        aria-label={slidesLabel}
        className="relative flex max-w-full touch-pan-y select-none items-center justify-center min-h-[380px] md:min-h-[460px]"
      >
        {Array.from({ length: total }, (_, index) => {
          const itemIndex = index % count;
          const item = items[itemIndex];
          return (
            <div
              key={index}
              aria-hidden={index >= count}
              className={cn(
                "flex-none origin-[50%_475%] md:origin-[50%_375%] will-change-transform",
                index === 0 ? "relative" : "absolute"
              )}
            >
              {renderItem ? (
                renderItem(item, itemIndex)
              ) : (
                <div className="flex w-64 md:w-80 flex-col gap-3 p-4 card rounded-[var(--radius-card)] border border-border/80 bg-card/90 shadow-lg backdrop-blur-sm">
                  {item.imageSrc || item.videoSrc ? (
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] border border-border/40">
                      {item.videoSrc ? (
                        <video
                          src={item.videoSrc}
                          className="absolute inset-0 h-full w-full object-cover"
                          autoPlay
                          loop
                          muted
                          playsInline
                        />
                      ) : (
                        <Media
                          src={item.imageSrc!}
                          alt={item.title}
                          draggable={false}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      )}
                    </div>
                  ) : null}
                  <div
                    className={cn(
                      "flex flex-col gap-1.5 px-1 py-1",
                      centerText && "items-center text-center"
                    )}
                  >
                    {item.badge && (
                      <span className="self-start inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-[length:var(--text-label)] font-mono font-medium text-primary border border-primary/20">
                        {item.badge}
                      </span>
                    )}
                    <h3 className="text-[length:var(--text-h3)] font-semibold leading-tight text-foreground">
                      {item.title}
                    </h3>
                    {showDescription && item.description && (
                      <p className="text-[length:var(--text-body)] text-muted-foreground leading-snug">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {maskControls && controlsNode}
    </div>
  );

  return (
    <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none">
      {maskControls ? (
        wheel
      ) : (
        <div className="relative flex w-full flex-col items-center">
          {wheel}
          {controlsNode}
        </div>
      )}
    </div>
  );
};

export default CardWheelSlider;
