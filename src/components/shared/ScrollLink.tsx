"use client";

import type { ComponentProps, MouseEvent } from "react";
import { scrollToSection } from "@/lib/smooth-scroll";

interface ScrollLinkProps extends Omit<ComponentProps<"a">, "href"> {
  section: string;
}

export default function ScrollLink({
  section,
  onClick,
  ...props
}: ScrollLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    // Biarkan ctrl/cmd/shift + klik membuka tab baru seperti tautan biasa.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    window.history.replaceState(null, "", `#${section}`);
    scrollToSection(section);
  };

  return <a href={`#${section}`} onClick={handleClick} {...props} />;
}
