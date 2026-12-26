interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  children: string;
}

export default function SectionHeading({
  id,
  eyebrow,
  children,
}: SectionHeadingProps) {
  return (
    <div>
      <p className="mb-4 font-pinyon text-2xl text-red-800">{eyebrow}</p>
      <h2 id={id} className="text-4xl font-bold text-neutral-800 sm:text-5xl">
        {children}
      </h2>
    </div>
  );
}
