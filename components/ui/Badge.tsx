type BadgeTone = "neutral" | "accent" | "data" | "positive" | "risk";

const toneStyles: Record<BadgeTone, string> = {
  neutral: "bg-surface-alt text-slate",
  accent: "bg-blue-50 text-accent-strong",
  data: "bg-sky-50 text-data",
  positive: "bg-emerald-50 text-positive",
  risk: "bg-amber-50 text-risk",
};

export default function Badge({
  children,
  tone = "neutral",
}: {
  children: string;
  tone?: BadgeTone;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${toneStyles[tone]}`}
    >
      {children}
    </span>
  );
}
