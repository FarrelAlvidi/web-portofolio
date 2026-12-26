"use client";

import { useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { site } from "@/data/portfolio";

const formatter = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  timeZone: "Asia/Jakarta",
});

function subscribe(onTick: () => void) {
  const interval = setInterval(onTick, 1000);
  return () => clearInterval(interval);
}

const getTime = () => formatter.format(new Date()).replace(/:/g, ".");
// Server tidak tahu detik saat browser menghitung ulang, jadi jam diisi setelah hydration.
const getServerTime = () => "--.--.--";

const Header = () => {
  const time = useSyncExternalStore(subscribe, getTime, getServerTime);

  return (
    <motion.header
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.5 }}
      className="right-scroll-bar-position fixed inset-x-0 top-0 z-50 flex justify-center border-b border-neutral-300 bg-white/50 px-4 backdrop-blur-sm sm:px-6"
    >
      <div className="flex w-full max-w-5xl items-center justify-between gap-4 py-4">
        <p className="text-base font-bold tracking-tight text-neutral-950 sm:text-lg">
          {site.name}
        </p>
        <p
          title="Bogor, WIB"
          className="font-mono text-sm font-medium tabular-nums text-neutral-800 sm:text-base"
        >
          {time}
        </p>
      </div>
    </motion.header>
  );
};

export default Header;
