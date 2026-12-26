import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/shared/Reveal";
import { contact, site } from "@/data/portfolio";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="flex min-h-[85svh] items-center border-t border-dashed border-neutral-300 bg-[#f2f2f2]"
    >
      <Reveal className="mx-auto w-full max-w-5xl px-6 py-28">
        <p className="mb-5 font-pinyon text-3xl text-red-800">Get In Touch</p>
        <h2
          id="contact-heading"
          className="max-w-4xl text-balance text-5xl font-bold leading-[1.05] tracking-tight text-neutral-900 sm:text-6xl lg:text-8xl"
        >
          {contact.heading}
        </h2>
        <p
          lang="id"
          className="mt-8 max-w-xl font-zalando text-lg leading-relaxed text-neutral-700"
        >
          {contact.description}
        </p>
        <div className="mt-10">
          {site.email ? (
            <CopyEmail email={site.email} />
          ) : (
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-neutral-900 px-6 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
            >
              Message on LinkedIn
              <ArrowUpRight className="size-4" />
            </a>
          )}
        </div>
      </Reveal>
    </section>
  );
}
