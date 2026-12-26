import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";
import { capabilities } from "@/data/portfolio";

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="scroll-mt-14 bg-[#f2f2f2]"
    >
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <Reveal>
          <SectionHeading id="capabilities-heading" eyebrow="What I Do">
            Capabilities & Stack
          </SectionHeading>
        </Reveal>

        <Reveal stagger className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          {capabilities.map(({ title, items }, index) => (
            <div key={title} className="border-t border-neutral-900 pt-5">
              <h3 className="text-lg font-bold text-neutral-800">
                <span className="font-dmmono text-sm font-normal text-neutral-600">
                  {String(index + 1).padStart(2, "0")} /
                </span>{" "}
                {title}
              </h3>
              <ul className="mt-5">
                {items.map((item) => (
                  <li
                    key={item}
                    className="border-b border-neutral-300 py-2.5 font-zalando text-[15px] text-neutral-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
