import { trainings } from "@/data/profile";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { sectionMetaIcons } from "@/lib/icons";
import { BookOpen,ExternalLink } from "lucide-react";

export function TrainingSection() {
  const byYear = [...trainings].sort((a, b) => b.year - a.year);
  const TrainingIcon = sectionMetaIcons.training;

  return (
    <section id="formations" className="scroll-mt-28 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          id="formations-title"
          eyebrow="Perfectionnement"
          title="Formations continues"
          description="Montée en compétences sur le web, le backend."
        />

        <ol className="relative border-l border-white/10 pl-6">
          {byYear.map((item) => {
            // Vrai uniquement si le lien existe et n'est pas vide
            const hasLink = Boolean(item.link?.trim());

            return (
              <li key={item.id} className="mb-4 ml-2 last:mb-0">
                <span
                  className="absolute -left-[7px] mt-5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-slate-950 bg-teal-400"
                  aria-hidden
                />

                <div
                  className={`relative rounded-xl border p-4 ${
                    hasLink
                      ? "group border-white/10 bg-white/[0.02] transition-colors hover:border-teal-400/50 hover:bg-teal-400/5 focus-within:border-teal-400"
                      : "border-transparent"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <TrainingIcon className="h-4 w-4 text-teal-400" aria-hidden />
                    <time className="text-sm font-semibold text-teal-400">{item.year}</time>
                  </div>

                  <h3
                    className={`mt-1 text-base font-medium text-white ${
                      hasLink ? "transition-colors group-hover:text-teal-300" : ""
                    }`}
                  >
                    {item.title}
                  </h3>

                  <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    <p className="inline-flex items-center gap-1.5 text-sm text-slate-500">
                      <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden />
                      {item.provider}
                    </p>

                    {hasLink && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Voir le certificat : ${item.title} (nouvel onglet)`}
                        // after:inset-0 rend toute la carte cliquable
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-400 after:absolute after:inset-0 after:rounded-xl group-hover:underline"
                      >
                        Voir le certificat
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
