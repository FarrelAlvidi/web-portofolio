import type { ReactNode } from "react";
import Image from "next/image";
import type { PlaceholderVisual, Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const INK = "#171717";

function Browser() {
  return (
    <>
      <rect x="150" y="130" width="500" height="340" fill="#fff" stroke={INK} strokeOpacity=".5" />
      <path d="M150 164H650" stroke={INK} strokeOpacity=".5" />
      {[170, 186, 202].map((x) => (
        <circle key={x} cx={x} cy="147" r="4" fill="none" stroke={INK} strokeOpacity=".5" />
      ))}
      <text x="180" y="262" fontSize="42" fontWeight="700" fill={INK} className="font-Hatton">
        #ManifestasiAsa
      </text>
      <path d="M180 290H430M180 306H380" stroke={INK} strokeOpacity=".3" strokeWidth="4" />
      <path d="M180 350H620" stroke={INK} strokeOpacity=".2" />
      {[180, 332, 484].map((x) => (
        <g key={x} stroke={INK} strokeOpacity=".3" fill="none">
          <rect x={x} y="370" width="136" height="70" />
          <path d={`M${x} 440L${x + 136} 370`} />
        </g>
      ))}
    </>
  );
}

function Mobile() {
  return (
    <>
      <path
        d="M240 300H330M470 300H560"
        stroke={INK}
        strokeOpacity=".4"
        strokeDasharray="4 6"
      />
      {[
        { x: 160, y: 170, h: 260 },
        { x: 325, y: 120, h: 360 },
        { x: 510, y: 170, h: 260 },
      ].map(({ x, y, h }, index) => {
        const width = index === 1 ? 150 : 130;
        return (
          <g key={x} stroke={INK} strokeOpacity=".5" fill="#fff">
            <rect x={x} y={y} width={width} height={h} rx="18" />
            <path d={`M${x + 18} ${y + 34}H${x + 70}`} strokeWidth="5" />
            <g strokeOpacity=".25">
              <rect x={x + 18} y={y + 54} width={width - 36} height="64" rx="8" />
              <path d={`M${x + 18} ${y + 142}H${x + width - 18}M${x + 18} ${y + 166}H${x + width - 18}M${x + 18} ${y + 190}H${x + width - 50}`} />
            </g>
          </g>
        );
      })}
      <path d="M400 192V220M386 206H414" stroke={INK} strokeWidth="5" />
      <rect x="343" y="420" width="114" height="34" rx="17" fill={INK} />
    </>
  );
}

// Posisi lantai dungeon, dilewati untuk petak yang berisi karakter atau benda.
const FLOOR = [170, 194, 218, 294].flatMap((y) =>
  [255, 280, 305, 330, 355, 380, 450, 480, 510, 535]
    .map((x) => ({ x, y }))
    .filter(
      ({ x, y }) =>
        !(x === 305 && y === 194) && !(x === 480 && (y === 170 || y === 294)),
    ),
);

function Terminal() {
  return (
    <>
      <rect x="150" y="110" width="500" height="380" fill={INK} />
      <g fill="#f2f2f2" fontSize="24" className="font-dmmono">
        <text x="298" y="202">@</text>
        <text x="473" y="178">E</text>
        <text x="473" y="302">$</text>
        <text x="190" y="410" fontSize="18">HP</text>
        <text x="190" y="440" fontSize="18">MP</text>
        <text x="190" y="470" fontSize="18" fillOpacity=".6">&gt; attack_</text>
      </g>
      <g fill="#f2f2f2" fillOpacity=".4">
        {FLOOR.map(({ x, y }) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />
        ))}
      </g>
      <path
        d="M230 146H560V326H230ZM418 146V206M418 246V326M230 262H300M340 262H418"
        fill="none"
        stroke="#f2f2f2"
        strokeWidth="3"
      />
      <g fill="none" stroke="#f2f2f2" strokeOpacity=".5">
        <rect x="230" y="397" width="320" height="14" />
        <rect x="230" y="427" width="320" height="14" />
      </g>
      <path d="M230 404H470M230 434H390" stroke="#f2f2f2" strokeWidth="14" strokeOpacity=".8" />
    </>
  );
}

function Quiz() {
  return (
    <>
      <rect x="170" y="130" width="460" height="130" fill="#fff" stroke={INK} strokeWidth="3" />
      <path d="M200 170H280M200 200H560M200 224H470" stroke={INK} strokeOpacity=".4" strokeWidth="5" />
      {["A", "B", "C", "D"].map((letter, index) => {
        const x = 170 + (index % 2) * 240;
        const y = 290 + Math.floor(index / 2) * 96;
        const selected = letter === "B";
        return (
          <g key={letter}>
            <rect x={x + 6} y={y + 6} width="220" height="76" fill={INK} fillOpacity=".2" />
            <rect x={x} y={y} width="220" height="76" fill={selected ? INK : "#fff"} stroke={INK} strokeWidth="3" />
            <text x={x + 24} y={y + 51} fontSize="36" fontWeight="700" fill={selected ? "#f2f2f2" : INK} className="font-Hatton">
              {letter}
            </text>
            <path d={`M${x + 76} ${y + 38}H${x + 180}`} stroke={selected ? "#f2f2f2" : INK} strokeOpacity=".5" strokeWidth="5" />
          </g>
        );
      })}
    </>
  );
}

const placeholders: Record<PlaceholderVisual, () => ReactNode> = {
  browser: Browser,
  mobile: Mobile,
  terminal: Terminal,
  quiz: Quiz,
};

interface ProjectVisualProps {
  project: Project;
  sizes: string;
  className?: string;
}

export default function ProjectVisual({
  project,
  sizes,
  className,
}: ProjectVisualProps) {
  if (project.image) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image
          src={project.image}
          alt={project.imageAlt ?? `Tampilan ${project.title}`}
          fill
          sizes={sizes}
          className="object-cover"
        />
      </div>
    );
  }

  const Placeholder = placeholders[project.visual];

  return (
    <div className={cn("overflow-hidden", className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="size-full"
      >
        <rect width="800" height="600" fill="#e7e7e5" />
        <Placeholder />
      </svg>
    </div>
  );
}
