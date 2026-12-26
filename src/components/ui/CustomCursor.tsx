"use client";

import { useRef } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { gsap, useGSAP } from "@/lib/gsap";

export default function CustomCursor() {
  // Perangkat sentuh dan reduced motion memakai kursor bawaan.
  const enabled = useMediaQuery(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );

  return enabled ? <Cursor /> : null;
}

function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    const moves = [
      gsap.quickTo(dot, "x", { duration: 0.2, ease: "power3.out" }),
      gsap.quickTo(ring, "x", { duration: 0.4, ease: "power2.out" }),
    ];
    const movesY = [
      gsap.quickTo(dot, "y", { duration: 0.2, ease: "power3.out" }),
      gsap.quickTo(ring, "y", { duration: 0.4, ease: "power2.out" }),
    ];

    let shown = false;
    const handleMove = ({ clientX, clientY }: MouseEvent) => {
      if (!shown) {
        shown = true;
        // Mulai dari posisi mouse, bukan meluncur dari pojok layar.
        moves.forEach((move) => move(clientX, clientX));
        movesY.forEach((move) => move(clientY, clientY));
        gsap.set([dot, ring], { opacity: 1 });
        document.documentElement.classList.add("has-custom-cursor");
        return;
      }
      moves.forEach((move) => move(clientX));
      movesY.forEach((move) => move(clientY));
    };

    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  });

  return (
    <div aria-hidden="true">
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] size-1 rounded-full bg-neutral-900 opacity-0"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] size-14 rounded-full border border-neutral-900 opacity-0"
      />
    </div>
  );
}
