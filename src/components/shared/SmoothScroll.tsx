"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { gsap, MOTION_OK, ScrollTrigger } from "@/lib/gsap";
import { setLenis } from "@/lib/smooth-scroll";

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const media = gsap.matchMedia();

    media.add(MOTION_OK, () => {
      const lenis = new Lenis({ duration: 1.2 });
      const raf = (time: number) => lenis.raf(time * 1000);

      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(raf);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
        setLenis(null);
      };
    });

    // Tinggi halaman berubah saat filter proyek dipakai atau font selesai dimuat.
    let timer: ReturnType<typeof setTimeout>;
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    observer.observe(document.body);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      media.revert();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
