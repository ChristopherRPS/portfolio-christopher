import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 py-10 text-sm text-mist sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Christopher Pérez Silva. Lima, Perú.</p>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/ChristopherRPS"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-ink"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href="https://linkedin.com/in/perchrist"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-ink"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href="mailto:pschristopher.23@gmail.com"
            aria-label="Correo"
            className="hover:text-ink"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
