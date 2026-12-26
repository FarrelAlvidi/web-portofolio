import { ArrowUp } from "lucide-react";
import ScrollLink from "@/components/shared/ScrollLink";
import { site } from "@/data/portfolio";

export default function Footer() {
  return (
    // Ruang bawah menjaga teks footer tetap di atas floating dock.
    <footer className="bg-[#f2f2f2] pb-36">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col gap-3 border-t border-neutral-300 pt-6 text-sm text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
          <p>{site.copyright}</p>
          <p>{site.location}</p>
          <ScrollLink
            section="home"
            className="inline-flex min-h-11 items-center gap-1.5 self-start text-neutral-900 sm:self-auto"
          >
            Back to Top
            <ArrowUp className="size-4" />
          </ScrollLink>
        </div>
      </div>
    </footer>
  );
}
