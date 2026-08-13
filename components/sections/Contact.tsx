import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

export default function Contact() {
  return (
    <section id="contacto" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-16">
      <div className="rounded-2xl bg-ink px-8 py-12 text-center sm:px-16">
        <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
          ¿Conversamos sobre una oportunidad?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-slate-300">
          Abierto a posiciones de Data Analyst y Data Engineer Jr. Respondo
          rápido por correo o LinkedIn.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:pschristopher.23@gmail.com"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-strong"
          >
            <Mail size={16} aria-hidden="true" />
            pschristopher.23@gmail.com
          </a>
          <a
            href="https://linkedin.com/in/perchrist"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/40"
          >
            <LinkedinIcon size={16} />
            LinkedIn
          </a>
          <a
            href="https://github.com/ChristopherRPS"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/40"
          >
            <GithubIcon size={16} />
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
