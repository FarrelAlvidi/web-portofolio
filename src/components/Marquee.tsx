"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export default function Marquee({ text }: { text: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // Track berisi dua salinan identik, jadi -50% ke 0 berputar tanpa putus.
        gsap.fromTo(
          trackRef.current,
          { xPercent: -50 },
          {
            xPercent: 0,
            duration: 45,
            ease: "none",
            repeat: -1,
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top bottom",
              end: "bottom top",
              toggleActions: "play pause resume pause",
            },
          },
        );
      });
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      className="select-none overflow-x-clip bg-[#f2f2f2] py-24 md:py-32"
    >
      <div
        ref={trackRef}
        className="flex w-max whitespace-pre font-Hatton text-[clamp(1.75rem,6.67vw,9rem)] font-bold uppercase leading-tight text-black will-change-transform"
      >
        <span>{text}</span>
        <span aria-hidden="true">{text}</span>
      </div>
    </div>
  );
}
