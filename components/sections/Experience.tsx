import { getExperience } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Experience() {
  const experience = getExperience();

  return (
    <section id="experiencia" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-16">
      <SectionHeading eyebrow="Trayectoria" title="Experiencia y educación" />

      <div className="space-y-8">
        {experience.map((item) => (
          <div key={item.company} className="border-l-2 border-line pl-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-heading text-base font-semibold text-ink">
                {item.role} · {item.company}
              </h3>
              <span className="font-mono text-xs text-mist">{item.period}</span>
            </div>
            <ul className="mt-3 space-y-2">
              {item.achievements.map((achievement) => (
                <li key={achievement} className="text-sm leading-relaxed text-slate">
                  {achievement}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-line bg-white p-5">
          <h3 className="font-heading text-sm font-semibold text-ink">Educación</h3>
          <p className="mt-2 text-sm text-slate">
            Desarrollo de Sistemas Informáticos — Instituto Zegel (Egresado)
          </p>
        </div>
        <div className="rounded-xl border border-line bg-white p-5">
          <h3 className="font-heading text-sm font-semibold text-ink">Certificaciones</h3>
          <p className="mt-2 text-sm text-slate">
            Microsoft Certified: Azure Data Fundamentals (DP-900) — 2026
          </p>
        </div>
      </div>
    </section>
  );
}
