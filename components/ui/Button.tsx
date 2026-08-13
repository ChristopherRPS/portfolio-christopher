import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  icon?: ReactNode;
}

export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
  icon,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200";
  const styles =
    variant === "primary"
      ? "bg-accent text-white hover:bg-accent-strong hover:shadow-md hover:shadow-accent/20"
      : "border border-line text-ink hover:border-ink bg-white hover:shadow-sm";

  const props = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Link href={href} className={`${base} ${styles}`} {...props}>
      {children}
      {icon}
    </Link>
  );
}
