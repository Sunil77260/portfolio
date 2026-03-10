import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-12">
      <div className="container-max px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[var(--text-muted)]">
          © 2026 <span className="text-[var(--text)]">Sunil Bishnoi</span>. Crafted with care.
        </p>
        <div className="flex items-center gap-4">
          {[
            { icon: Github, href: "https://github.com/Sunil77260", label: "GitHub" },
            { icon: Linkedin, href: "https://linkedin.com/in/sunil-bishnoi-8057301b4", label: "LinkedIn" },
            { icon: Mail, href: "mailto:781sunil@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-9 h-9 rounded-lg flex items-center justify-center border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all duration-200"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
