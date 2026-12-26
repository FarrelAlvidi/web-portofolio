import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";
import { journey } from "@/data/portfolio";

export default function Journey() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="scroll-mt-14 bg-[#f2f2f2]"
    >
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <Reveal>
          <SectionHeading id="journey-heading" eyebrow="Background">
            Experience & Education
          </SectionHeading>
        </Reveal>

        <Reveal stagger className="mt-14 border-t border-neutral-300">
          {journey.map(({ title, organization, description, period, label }) => (
            <div
              key={title}
              className="grid gap-2 border-b border-neutral-300 py-7 md:grid-cols-12 md:gap-8"
            >
              <p className="font-dmmono text-sm text-neutral-600 md:col-span-4 md:pt-1">
                {label}
              </p>
              <div className="md:col-span-8">
                <h3 className="text-xl font-bold text-neutral-800">{title}</h3>
                {organization && (
                  <p className="mt-1 text-neutral-700">{organization}</p>
                )}
                <p
                  lang="id"
                  className="mt-2 font-zalando text-[15px] leading-relaxed text-neutral-600"
                >
                  {description}
                </p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
