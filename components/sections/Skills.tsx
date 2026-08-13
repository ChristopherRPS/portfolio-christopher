import { getSkills } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";

export default function Skills() {
  const skills = getSkills();

  return (
    <section id="skills" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-16">
      <SectionHeading
        eyebrow="Stack técnico"
        title="Herramientas que uso de punta a punta"
        description="Del pipeline al dashboard: extracción, transformación, modelado y visualización."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-line bg-white p-5 transition-all duration-200 hover:border-accent/30 hover:shadow-sm"
          >
            <h3 className="font-heading text-sm font-semibold text-ink">
              {group.category}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Badge key={item} tone="neutral">
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
