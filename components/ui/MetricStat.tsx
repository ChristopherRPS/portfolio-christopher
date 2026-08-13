export default function MetricStat({
  label,
  value,
  size = "md",
}: {
  label: string;
  value: string;
  size?: "sm" | "md" | "lg";
}) {
  const valueSize =
    size === "lg" ? "text-3xl" : size === "sm" ? "text-lg" : "text-2xl";

  return (
    <div>
      <div className={`font-mono font-medium text-accent-strong ${valueSize}`}>
        {value}
      </div>
      <div className="mt-1 text-xs text-mist">{label}</div>
    </div>
  );
}
