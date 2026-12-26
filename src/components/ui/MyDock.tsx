"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Code,
  Github,
  HomeIcon,
  Instagram,
  Layers,
  Linkedin,
  MailIcon,
  User,
} from "lucide-react";
import ScrollLink from "@/components/shared/ScrollLink";
import { Dock, DockIcon } from "@/components/ui/dock";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { site } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

const sections = [
  { id: "home", icon: HomeIcon, label: "Home" },
  { id: "about", icon: User, label: "About" },
  { id: "projects", icon: Code, label: "Projects" },
  { id: "capabilities", icon: Layers, label: "Capabilities" },
  { id: "contact", icon: MailIcon, label: "Contact" },
];
const sectionIds = sections.map(({ id }) => id);

const socials = [
  { href: site.socials.github, icon: Github, label: "GitHub" },
  { href: site.socials.linkedin, icon: Linkedin, label: "LinkedIn" },
  { href: site.socials.instagram, icon: Instagram, label: "Instagram" },
];

const linkClass =
  "relative flex size-full items-center justify-center rounded-full text-slate-700 transition-colors hover:text-slate-950";
// Delapan ikon tetap muat di layar 360px dengan area sentuh setinggi 44px.
const iconClass = "p-0! max-sm:w-[38px]! max-sm:h-11! max-sm:aspect-auto";

function DockTooltip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent sideOffset={8}>{label}</TooltipContent>
    </Tooltip>
  );
}

export function MyDock() {
  const active = useActiveSection(sectionIds);

  return (
    <Dock direction="middle" className="max-sm:gap-0 max-sm:px-1.5">
      {sections.map(({ id, icon: Icon, label }) => (
        <DockIcon key={id} className={iconClass}>
          <DockTooltip label={label}>
            <ScrollLink
              section={id}
              aria-label={label}
              aria-current={active === id ? "location" : undefined}
              className={cn(linkClass, active === id && "text-slate-950")}
            >
              {active === id && (
                <motion.span
                  layoutId="dock-active"
                  className="absolute inset-0 rounded-full bg-neutral-300/20"
                  transition={{ type: "spring", stiffness: 350, damping: 32 }}
                />
              )}
              <Icon className="relative size-4" />
            </ScrollLink>
          </DockTooltip>
        </DockIcon>
      ))}
      <Separator
        orientation="vertical"
        className="h-8! bg-neutral-300 max-sm:mx-1"
      />
      {socials.map(({ href, icon: Icon, label }) => (
        <DockIcon key={label} className={iconClass}>
          <DockTooltip label={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={linkClass}
            >
              <Icon className="size-4" />
            </a>
          </DockTooltip>
        </DockIcon>
      ))}
    </Dock>
  );
}
