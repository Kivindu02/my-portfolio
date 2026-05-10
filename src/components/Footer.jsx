import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Kivindu Rajamanukula. All rights reserved.</p>
        <div className="flex items-center gap-2">
          {[
            { icon: Github, href: "https://github.com/Kivindu02", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/kivindu-rajamanukula-6802a5339/", label: "LinkedIn" },
            { icon: Mail, href: "mailto:manusha.rajamanukula@gmail.com", label: "Email" },
          ].map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="w-9 h-9 rounded-full flex items-center justify-center bg-card border border-border text-muted-foreground hover:text-primary-foreground hover:bg-gradient-to-r hover:from-primary hover:to-primary-glow hover:border-transparent transition-all duration-300">
              <s.icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
