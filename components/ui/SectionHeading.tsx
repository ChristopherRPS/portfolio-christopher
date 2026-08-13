export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-strong">
        <span className="h-px w-4 bg-accent-strong" aria-hidden="true" />
        {eyebrow}
      </div>
      <h2 className="mt-2 font-heading text-2xl font-semibold text-ink sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-slate leading-relaxed">{description}</p>
      )}
    </div>
  );
}
