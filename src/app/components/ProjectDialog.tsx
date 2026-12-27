"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { lockScroll, unlockScroll } from "@/lib/smooth-scroll";
import ProjectVisual from "./ProjectVisual";

interface ProjectDialogProps {
  project: Project | null;
  nextProject: Project | null;
  onNext: (project: Project) => void;
  onClose: () => void;
  /** Mengembalikan fokus ke kartu yang membuka dialog. */
  onRestoreFocus: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProjectDialog({
  project,
  nextProject,
  onNext,
  onClose,
  onRestoreFocus,
}: ProjectDialogProps) {
  return (
    <Dialog.Root
      open={project !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <AnimatePresence>
        {project && (
          <Dialog.Portal forceMount key="project-dialog">
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[60] bg-neutral-950/30 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </Dialog.Overlay>
            <Dialog.Content
              asChild
              forceMount
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                onRestoreFocus();
              }}
            >
              <motion.div
                className="fixed inset-y-0 right-0 z-[70] w-full max-w-2xl border-l border-neutral-300 bg-[#f2f2f2] text-neutral-900 outline-none"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%", transition: { duration: 0.3, ease: "easeIn" } }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <CaseStudy
                  project={project}
                  nextProject={nextProject}
                  onNext={onNext}
                />
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

function CaseStudy({
  project,
  nextProject,
  onNext,
}: Pick<ProjectDialogProps, "nextProject" | "onNext"> & { project: Project }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    lockScroll();
    return unlockScroll;
  }, []);

  const handleNext = () => {
    if (!nextProject) return;
    onNext(nextProject);
    scrollRef.current?.scrollTo({ top: 0, behavior: "instant" });
    scrollRef.current?.focus({ preventScroll: true });
  };

  const facts = [
    { label: "Role", value: project.role },
    { label: "Year", value: project.year },
    { label: "Category", value: project.category },
    { label: "Status", value: project.status },
  ];

  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 items-center justify-between border-b border-neutral-300 py-2 pl-6 pr-3 sm:pl-10 sm:pr-7">
        <p className="font-dmmono text-xs uppercase tracking-[0.2em] text-neutral-600">
          Case Study
        </p>
        <Dialog.Close
          aria-label="Close case study"
          className="flex size-11 items-center justify-center rounded-full transition-colors hover:bg-neutral-900/5"
        >
          <X className="size-5" />
        </Dialog.Close>
      </div>

      <div
        ref={scrollRef}
        tabIndex={-1}
        data-lenis-prevent
        className="flex-1 overflow-y-auto overscroll-contain px-6 py-8 sm:px-10"
      >
        <motion.div
          key={project.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <ProjectVisual
            project={project}
            sizes="(min-width: 672px) 592px, 100vw"
            className="aspect-[4/3]"
          />

          <Dialog.Title className="mt-8 text-3xl font-bold leading-tight text-neutral-800 sm:text-4xl">
            {project.title}
          </Dialog.Title>
          {project.tagline && (
            <p className="mt-2 font-dmmono text-sm text-neutral-600">
              {project.tagline}
            </p>
          )}
          <Dialog.Description
            lang="id"
            className="mt-5 font-zalando leading-relaxed text-neutral-700"
          >
            {project.description}
          </Dialog.Description>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 border-t border-neutral-300">
            {facts.map(({ label, value }) => (
              <div key={label} className="border-b border-neutral-300 py-4">
                <dt className="text-xs text-neutral-600">{label}</dt>
                <dd className="mt-1 font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {[
              { heading: "Challenge", body: project.challenge },
              { heading: "Approach", body: project.approach },
            ].map(({ heading, body }) => (
              <section key={heading}>
                <h3 className="font-bold">{heading}</h3>
                <p
                  lang="id"
                  className="mt-2 font-zalando text-[15px] leading-relaxed text-neutral-700"
                >
                  {body}
                </p>
              </section>
            ))}
          </div>

          <section className="mt-10">
            <h3 className="font-bold">Tech Stack</h3>
            <p className="mt-2 font-zalando text-[15px] leading-relaxed text-neutral-700">
              {project.stack.join(", ")}
            </p>
          </section>

          {project.gallery && (
            <section className="mt-10">
              <h3 className="font-bold">Screens</h3>
              <div className="mt-4 space-y-8">
                {project.gallery.map(({ src, alt, caption, width, height }) => (
                  <figure key={src}>
                    <a
                      href={src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <Image
                        src={src}
                        alt={alt}
                        width={width}
                        height={height}
                        sizes="(min-width: 672px) 592px, 100vw"
                        className="h-auto w-full"
                      />
                    </a>
                    <figcaption
                      lang="id"
                      className="mt-3 text-sm text-neutral-600"
                    >
                      {caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {(project.liveUrl || project.repoUrl) && (
            <div className="mt-10 flex flex-wrap gap-6">
              {project.liveUrl && (
                <ProjectLink href={project.liveUrl}>Visit Website</ProjectLink>
              )}
              {project.repoUrl && (
                <ProjectLink href={project.repoUrl}>View Repository</ProjectLink>
              )}
            </div>
          )}
        </motion.div>

        {nextProject && (
          <button
            type="button"
            onClick={handleNext}
            className="group mt-14 flex w-full items-end justify-between gap-6 border-t border-neutral-300 pb-2 pt-6 text-left"
          >
            <span>
              <span className="block text-sm text-neutral-600">Next Project</span>
              <span className="mt-1 block text-xl font-bold text-neutral-800">
                {nextProject.title}
              </span>
            </span>
            <ArrowRight className="mb-1 size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        )}
      </div>
    </div>
  );
}

function ProjectLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-1.5 border-b border-neutral-900 font-medium"
    >
      {children}
      <ArrowUpRight className="size-4" />
    </a>
  );
}
