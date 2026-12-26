"use client";

import { LightRays } from "@/components/ui/light-rays";
import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section id="home" className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden border-b border-dashed border-neutral-300 bg-[#f2f2f2] ">
      {/* <div
        aria-hidden="true"
        className="absolute -inset-3 z-0 scale-105 bg-[url('/assets/bg-hero.jpeg')] bg-cover bg-center grayscale blur-sm"
      /> */}
      {/* <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-black/55"
      /> */}
      <div className="absolute inset-0 z-10 opacity-25">
        <LightRays />
      </div>

      <div className="relative z-40 px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-4 font-dmmono text-xs uppercase tracking-[0.3em] text-black/70 md:text-sm"
        >
          Creative Developer · Based in Bogor
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className=" font-zalando text-5xl font-bold tracking-wider text-black md:text-8xl"
        >
          Farrel
            Alvidi
          {/* <span className="block font-pinyon text-7xl font-normal tracking-normal text-white md:text-[10rem]">
          </span> */}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-black/75 md:text-base"
        >
          I create thoughtful digital experiences where design, identity, and
          technology meet.
        </motion.p>
      </div>

      <div className="absolute bottom-28 px-0 left-6 right-6 z-40 flex items-end justify-between text-left text-[10px] uppercase tracking-[0.2em] text-black/70 md:bottom-10 md:left-12 md:right-12 md:text-xs">
        <div>
          <p className="font-dmmono">Portfolio / 2026</p>
          <p className="mt-2 text-black/65">Selected work &amp; experiments</p>
        </div>
        <p className="max-w-32 text-right font-dmmono leading-relaxed md:max-w-none">
          Scroll to explore
        </p>
      </div>
    </section>
  );
};
