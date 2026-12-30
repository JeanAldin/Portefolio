 import { skillCategories } from "@/data/profile";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { IconBox } from "@/components/ui/IconBox";
import { skillCategoryIcons } from "@/lib/icons";
import { skillLogos } from "@/lib/skill-logos";
import { Code2, Layers } from "lucide-react";
import type { SkillLevel } from "@/types/skills";

const levels: Record<SkillLevel, { label: string; percent: number; dots: number }> = {
  "maitrise-avancee": { label: "Bonne maîtrise", percent: 80, dots: 5 },
  maitrise: { label: "Maîtrise", percent: 70, dots: 4 },
  pratique: { label: "Bonne pratique", percent: 60, dots: 3 },
  notions: { label: "Connaissances", percent: 45, dots: 2 },
};

export function SkillsSection() {
  return (
    <section id="competences" className="scroll-mt-28 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          id="competences-title"
          eyebrow="Expertise"
          title="Mes compétences"
          description="Compétences techniques, technologies de développement, outils informatiques et langues parlées."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = skillCategoryIcons[category.id] ?? Layers;
            return (
              <article
                key={category.id}
                className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 transition hover:border-teal-500/30"
              >
                <div className="flex items-center gap-3">
                  <IconBox icon={Icon} className="h-10 w-10" />
                  <h3 className="text-lg font-semibold text-white">{category.label}</h3>
                </div>

                <ul className="mt-5 space-y-4">
                  {category.items.map(({ name, level }) => {
                    const { label, percent, dots } = levels[level];
                    return (
                      <li key={name}>
                        <div className="flex items-center justify-between gap-3">
                          <span className="flex items-center gap-2 text-sm text-slate-200">
                            <span aria-hidden>
                              {skillLogos[name] ?? <Code2 className="h-4 w-4 text-teal-400" />}
                            </span>
                            {name}
                          </span>
                          <span className="text-xs text-slate-500">{label}</span>
                        </div>

                        {category.indicator === "bar" ? (
                          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden>
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-teal-400 to-cyan-400"
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                        ) : (
                          <div className="mt-2 flex gap-1.5" aria-hidden>
                            {[1, 2, 3, 4, 5].map((dot) => (
                              <span
                                key={dot}
                                className={`h-2.5 w-2.5 rounded-full ${dot <= dots ? "bg-teal-400" : "bg-white/10"}`}
                              />
                            ))}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}