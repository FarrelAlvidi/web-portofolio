"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Munculkan setiap anak langsung secara berurutan. */
  stagger?: boolean;
}

export default function Reveal({ children, className, stagger }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;

      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(stagger ? element.children : element, {
          opacity: 0,
          y: 32,
          duration: 0.9,
          ease: "power2.out",
          stagger: stagger ? 0.1 : 0,
          clearProps: "opacity,transform,translate,rotate,scale",
          scrollTrigger: { trigger: element, start: "top 85%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
