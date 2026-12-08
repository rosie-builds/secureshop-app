"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { IconArrow } from "./Icons";
import { ProductImage } from "./ui";
import { HeroScene } from "./Cameras";

const SLIDES = [
  {
    id: "cameras",
    art: "scene",
    bg: "linear-gradient(122deg,#0a3a28 0%,#0d4a33 46%,#12633f 100%)",
    glow: "rgba(87,227,137,0.20)",
    eyebrow: "Best sellers",
    title: ["Upgrade Your", "Security"],
    body: ["Smart Cameras.", "Total Peace of Mind."],
    cta: "Shop Now",
    href: "/categories",
  },
  {
    id: "solar",
    art: "img",
    img: "/images/imou-aov-air.png",
    bg: "linear-gradient(120deg,#05282c 0%,#0a4a44 55%,#0f6b4a 100%)",
    glow: "rgba(125,255,214,0.22)",
    eyebrow: "4G + solar",
    title: ["No Wires.", "No Wi-Fi."],
    body: ["Solar cameras on a SIM,", "up in ten minutes."],
    cta: "Shop 4G",
    href: "/search?q=4G",
  },
  {
    id: "drones",
    art: "img",
    img: "/images/dji-mini3.png",
    bg: "linear-gradient(120deg,#082833 0%,#0e3d47 52%,#155a4b 100%)",
    glow: "rgba(140,220,255,0.22)",
    eyebrow: "New arrival",
    title: ["Eyes in", "the Sky"],
    body: ["DJI drones, 4K aerial", "coverage of the site."],
    cta: "Shop drones",
    href: "/search?q=drone",
  },
  {
    id: "doorbell",
    art: "img",
    img: "/images/tapo-d260.png",
    bg: "linear-gradient(122deg,#0a3a28 0%,#10603f 58%,#1b8a55 100%)",
    glow: "rgba(87,227,137,0.20)",
    eyebrow: "Doorbells",
    title: ["See Who Is", "at the Door"],
    body: ["4K video doorbells with", "radar and package alerts."],
    cta: "Shop doorbells",
    href: "/search?q=doorbell",
  },
  {
    id: "locks",
    art: "img",
    img: "/images/yale-assure.png",
    bg: "linear-gradient(122deg,#12301f 0%,#1c4a2c 55%,#2d6b3d 100%)",
    glow: "rgba(233,216,166,0.20)",
    eyebrow: "Smart locks",
    title: ["Lock It", "Down"],
    body: ["Keyless entry from", "$109.98."],
    cta: "Shop locks",
    href: "/search?q=lock",
  },
];

export default function HeroCarousel() {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const pausedRef = useRef(false);
  const resumeTimer = useRef(null);

  const step = useCallback(() => {
    const track = trackRef.current;
    const first = track && track.firstElementChild;
    if (!first) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    return first.getBoundingClientRect().width + gap;
  }, []);

  const goTo = useCallback(
    (i) => {
      const track = trackRef.current;
      if (!track) return;
      const s = step();
      track.scrollTo({ left: i * s, behavior: "smooth" });
      setIndex(i);
    },
    [step]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const s = step();
        if (s > 0) setIndex(Math.min(SLIDES.length - 1, Math.max(0, Math.round(track.scrollLeft / s))));
      });
    };
    const hold = () => {
      pausedRef.current = true;
      clearTimeout(resumeTimer.current);
    };
    const release = () => {
      clearTimeout(resumeTimer.current);
      resumeTimer.current = setTimeout(() => {
        pausedRef.current = false;
      }, 5000);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("pointerdown", hold);
    track.addEventListener("pointerup", release);
    track.addEventListener("pointercancel", release);
    track.addEventListener("touchstart", hold, { passive: true });
    track.addEventListener("touchend", release);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      clearTimeout(resumeTimer.current);
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("pointerdown", hold);
      track.removeEventListener("pointerup", release);
      track.removeEventListener("pointercancel", release);
      track.removeEventListener("touchstart", hold);
      track.removeEventListener("touchend", release);
    };
  }, [step]);

  useEffect(() => {
    const id = setInterval(() => {
      if (pausedRef.current || document.hidden) return;
      const track = trackRef.current;
      if (!track) return;
      const next = (Math.round(track.scrollLeft / (step() || 1)) + 1) % SLIDES.length;
      goTo(next);
    }, 4500);
    return () => clearInterval(id);
  }, [goTo, step]);

  return (
    <section aria-label="Featured offers" className="mt-3.5">
      <div
        ref={trackRef}
        data-carousel
        className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {SLIDES.map((slide, i) => (
          <div key={slide.id} className="w-[calc(100%-18px)] shrink-0 snap-center">
            <article
              className="relative h-[202px] overflow-hidden rounded-[26px] shadow-[0_22px_42px_-24px_rgba(8,46,32,0.85)]"
              style={{ background: slide.bg }}
            >
              <div
                className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full"
                style={{ background: `radial-gradient(circle at center,${slide.glow},rgba(255,255,255,0) 70%)` }}
              />
              <div className="pointer-events-none absolute -bottom-24 -left-10 h-48 w-48 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -bottom-14 right-16 h-28 w-28 rounded-full border border-white/[0.08]" />

              {slide.art === "scene" ? (
                <HeroScene className="pointer-events-none absolute -right-2 top-0 h-[196px] w-[206px]" />
              ) : (
                <div className="pointer-events-none absolute right-2 top-1/2 grid h-[164px] w-[150px] -translate-y-1/2 place-items-center">
                  <span
                    className="absolute h-[128px] w-[128px] rounded-full"
                    style={{ background: `radial-gradient(circle at 40% 35%,${slide.glow},rgba(255,255,255,0) 72%)` }}
                  />
                  <ProductImage src={slide.img} className="relative h-[140px] w-[140px]" />
                </div>
              )}

              <div className="relative z-10 flex h-full w-[56%] flex-col justify-center px-5">
                <span className="mb-1.5 inline-flex w-fit rounded-full bg-white/12 px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-[0.08em] text-leaf-400 ring-1 ring-white/15">
                  {slide.eyebrow}
                </span>
                <h1 className="text-[21px] font-extrabold leading-[1.06] tracking-[-0.025em] text-white">
                  {slide.title[0]}
                  <br />
                  <span className="text-leaf-400">{slide.title[1]}</span>
                </h1>
                <p className="mt-2 text-[11px] font-medium leading-[1.35] text-white/80">
                  {slide.body[0]}
                  <br />
                  {slide.body[1]}
                </p>
                <Link
                  href={slide.href}
                  className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-leaf-400 px-3.5 py-[7px] text-[11px] font-extrabold text-forest-900 shadow-[0_10px_18px_-10px_rgba(87,227,137,0.95)] transition active:scale-95"
                >
                  {slide.cta}
                  <IconArrow className="h-3 w-3" />
                </Link>
              </div>

              <div className="absolute bottom-4 left-5 z-10 flex items-center gap-1.5">
                {SLIDES.map((s, di) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Go to slide ${di + 1}`}
                    aria-current={di === index}
                    onClick={() => goTo(di)}
                    className={`h-1.5 rounded-full transition-all ${
                      di === index ? "w-6 bg-leaf-400" : "w-1.5 bg-white/35"
                    }`}
                  />
                ))}
              </div>
              <span className="sr-only">
                Slide {i + 1} of {SLIDES.length}
              </span>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
