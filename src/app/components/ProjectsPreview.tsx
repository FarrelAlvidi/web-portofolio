"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/shared/Reveal";
import { projectCategories, projects, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import ProjectDialog from "./ProjectDialog";
import ProjectVisual from "./ProjectVisual";

const filters = ["All", ...projectCategories] as const;
type Filter = (typeof filters)[number];

/** Lebar kartu berselang 7/5 lalu 5/7 kolom supaya grid terasa asimetris. */
const isWide = (index: number) => index % 4 === 0 || index % 4 === 3;

export default function ProjectsPreview() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const visible =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  // Next Project selalu berputar di semua proyek, apa pun filter yang aktif.
  const nextProject =
    selected && projects.length > 1
      ? projects[(projects.indexOf(selected) + 1) % projects.length]
      : null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 bg-[#f2f2f2]"
    >
      <div className="mx-auto max-w-5xl px-6 pb-24 md:pb-32">
        <Reveal className="border-b border-neutral-300 pb-2">
          <p className="mb-4 font-pinyon text-2xl text-red-800  ">
            Selected Projects
          </p>
          <h2
            id="projects-heading"
            className="mb-6 text-4xl font-bold text-neutral-800 sm:text-5xl"
          >
            Projects & Works
          </h2>
        </Reveal>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-x-6 py-4 sm:gap-x-8"
        >
          {filters.map((item) => {
            const active = item === filter;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item)}
                className={cn(
                  "relative min-h-11 text-sm transition-colors",
                  active
                    ? "text-neutral-950"
                    : "text-neutral-600 hover:text-neutral-950",
                )}
              >
                {item}
                {active && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-x-0 bottom-1.5 h-px bg-neutral-950"
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <Reveal className="pt-6">
          <ul className="relative grid gap-x-8 gap-y-14 lg:grid-cols-12 lg:gap-y-20">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project, index) => (
                <motion.li
                  key={project.id}
                  layout="position"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={isWide(index) ? "lg:col-span-7" : "lg:col-span-5"}
                >
                  <ProjectCard
                    project={project}
                    onOpen={(trigger) => {
                      triggerRef.current = trigger;
                      setSelected(project);
                    }}
                  />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </Reveal>
      </div>

      <ProjectDialog
        project={selected}
        nextProject={nextProject}
        onNext={setSelected}
        onClose={() => setSelected(null)}
        onRestoreFocus={() => triggerRef.current?.focus({ preventScroll: true })}
      />
    </section>
  );
}

interface ProjectCardProps {
  project: Project;
  onOpen: (trigger: HTMLButtonElement) => void;
}

function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const number = String(projects.indexOf(project) + 1).padStart(2, "0");

  return (
    <article className="group relative">
      
      <div className="overflow-hidden">
        <ProjectVisual
          project={project}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="aspect-[4/3] transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:aspect-auto lg:h-[400px]"
        />
      </div>

      <div className="mt-5 flex gap-4">
        <span className="pt-1 font-dmmono text-sm text-neutral-600">
          {number}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-bold leading-snug text-neutral-800">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={(event) => onOpen(event.currentTarget)}
              className="text-left outline-none! after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-offset-8 focus-visible:after:outline-neutral-900"
            >
              {project.title}
            </button>
          </h3>
          <p className="mt-1 text-sm text-neutral-600">
            {project.category}, {project.year} ({project.status})
          </p>
          <p
            lang="id"
            className="mt-3 line-clamp-3 font-zalando text-[15px] leading-relaxed text-neutral-700"
          >
            {project.description}
          </p>
        </div>
        <ArrowUpRight className="mt-1 size-5 shrink-0 text-neutral-500 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-neutral-950" />
      </div>
    </article>
  );
}
