import { IconBox } from "@/components/ui/IconBox";
import { sectionMetaIcons } from "@/lib/icons";
import { skillLogos } from "@/lib/skill-logos";

const frameworks = [
  "React.js",
  "Next.js",
  "Node.js",
  "NestJS",
  "Spring Boot",
  "ASP.NET Core",
  "Flutter",
];

const animations = `
  @keyframes logo-float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-4px); }
  }
  .logo-float { animation: logo-float 2.8s ease-in-out infinite; }
  .logo-list:hover .logo-float { animation-play-state: paused; }
  @media (prefers-reduced-motion: reduce) {
    .logo-float { animation: none; }
  }
`;

export function SpecialtyCard() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-teal-500/30">
      <style>{animations}</style>

      <div className="flex gap-4">
        <IconBox icon={sectionMetaIcons.specialty} />
        <div>
          <dt className="text-xs uppercase tracking-wide text-slate-500">Spécialité</dt>
          <dd className="mt-1 text-lg font-semibold text-white">Full Stack & Mobile</dd>
        </div>
      </div>

      <dd>
        <ul className="logo-list mt-4 flex flex-wrap gap-2" aria-label="Frameworks">
          {frameworks.map((name, index) => (
            <li
              key={name}
              title={name}
              className="logo-float"
              // Décalage entre les logos pour créer un effet de vague
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-slate-900 transition hover:scale-125 hover:border-teal-400 hover:shadow-lg hover:shadow-teal-500/30">
                <span aria-hidden>{skillLogos[name]}</span>
                <span className="sr-only">{name}</span>
              </span>
            </li>
          ))}
        </ul>
      </dd>
    </div>
  );
}