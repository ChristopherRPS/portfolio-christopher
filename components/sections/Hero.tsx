import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";

const domains = ["Riesgo crediticio", "Fraude", "Churn", "ETL / BI"];

// Alturas relativas de las barras del panel decorativo (motivo abstracto, no datos reales).
const bars = [38, 52, 34, 66, 48, 80, 60, 72];
const linePoints = "0,64 34,50 68,58 102,34 136,44 170,18 204,28 238,8";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-line) 1px, transparent 1px), linear-gradient(to bottom, var(--color-line) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 85% 15%, black 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 85% 15%, black 20%, transparent 75%)",
          opacity: 0.6,
        }}
      />

      <div className="relative mx-auto grid max-w-5xl gap-14 px-6 pt-20 pb-16 sm:pt-28 sm:pb-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent-strong">
            Data Analyst Jr. · Lima, Perú
          </p>

          <h1 className="mt-4 font-heading text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Christopher Pérez Silva
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate">
            De datos crudos a decisiones de negocio: construyo pipelines ETL/ELT
            y arquitecturas lakehouse (bronze/silver/gold) con dbt, tanto sobre
            PostgreSQL como en la nube de Azure con infraestructura desplegada
            como código (Terraform), además de pipelines de streaming en
            tiempo real con Kafka. He analizado más de{" "}
            <span className="font-mono font-medium text-ink">650,000 registros</span>{" "}
            traduciendo resultados técnicos en indicadores accionables.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/#proyectos"
              className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-accent-strong hover:shadow-md hover:shadow-accent/20"
            >
              Ver proyectos
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
            <a
              href="/cv/Christopher-Perez-Silva-CV.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink transition-all duration-200 hover:border-ink hover:shadow-sm"
            >
              <Download size={16} aria-hidden="true" />
              Descargar CV
            </a>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
            <div>
              <div className="font-mono text-2xl font-medium text-accent-strong">650K+</div>
              <div className="mt-1 text-xs text-mist">registros analizados</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-medium text-accent-strong">6</div>
              <div className="mt-1 text-xs text-mist">proyectos end-to-end</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-medium text-accent-strong">0.76</div>
              <div className="mt-1 text-xs text-mist">AUC en scoring de riesgo</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-medium text-accent-strong">DP-900</div>
              <div className="mt-1 text-xs text-mist">Azure Data Fundamentals</div>
            </div>
          </div>
        </div>

        <div className="animate-fade-in-up rounded-xl border border-line bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-mist">
              risk_score_distribution
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[11px] text-positive">
              <span className="motion-safe:animate-pulse relative inline-flex h-1.5 w-1.5 rounded-full bg-positive" />
              live
            </span>
          </div>

          <svg
            viewBox="0 0 238 72"
            className="mt-4 w-full"
            role="presentation"
            aria-hidden="true"
          >
            <line x1="0" y1="18" x2="238" y2="18" stroke="var(--color-line)" strokeWidth="1" />
            <line x1="0" y1="36" x2="238" y2="36" stroke="var(--color-line)" strokeWidth="1" />
            <line x1="0" y1="54" x2="238" y2="54" stroke="var(--color-line)" strokeWidth="1" />

            {bars.map((h, i) => (
              <rect
                key={i}
                x={i * 30 + 2}
                y={72 - h * 0.85}
                width="16"
                height={h * 0.85}
                rx="2"
                fill="var(--color-surface-alt)"
              />
            ))}

            <polyline
              points={linePoints}
              fill="none"
              stroke="var(--color-accent-strong)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-draw-line"
            />
            <circle cx="238" cy="8" r="3.5" fill="var(--color-accent-strong)" />
          </svg>

          <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
            {domains.map((domain) => (
              <span
                key={domain}
                className="rounded-full bg-surface-alt px-3 py-1 text-xs text-slate"
              >
                {domain}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
