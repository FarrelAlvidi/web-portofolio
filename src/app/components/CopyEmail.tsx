"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CircleAlert, Copy } from "lucide-react";

const states = {
  idle: { icon: Copy, label: "Copy Email" },
  copied: { icon: Check, label: "Copied!" },
  failed: { icon: CircleAlert, label: "Couldn't copy" },
};

export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<keyof typeof states>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setState("idle"), 2000);
  };

  const { icon: Icon, label } = states[state];

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex h-12 min-w-40 items-center justify-center gap-2.5 rounded-full bg-neutral-900 px-6 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={state}
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.15 }}
          >
            <Icon className="size-4" />
          </motion.span>
        </AnimatePresence>
        <span aria-live="polite">{label}</span>
      </button>
      <a
        href={`mailto:${email}`}
        className="break-all py-2 text-neutral-700 underline decoration-neutral-400 underline-offset-4 transition-colors hover:text-neutral-950"
      >
        {email}
      </a>
    </div>
  );
}
