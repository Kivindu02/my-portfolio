import { ArrowRight, Mail, Github, Facebook, Linkedin } from "lucide-react";
import profile from "../assets/profile_image.jpg";

export default function Hero() {
  const go = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const socials = [
    { icon: Github, href: "https://github.com/Kivindu02", label: "GitHub" },
    { icon: Facebook, href: "https://web.facebook.com/profile.php?id=100009380659343", label: "Facebook" },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/kivindu-rajamanukula-6802a5339/",
      label: "LinkedIn",
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Background blobs */}
      <div
        aria-hidden
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--gradient-primary)" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gradient-primary)" }}
      />

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* RIGHT IMAGE — first on mobile, unchanged position on desktop */}
        <div className="order-first md:order-last flex justify-center md:justify-end animate-scale-in">
          <div className="relative">
            <div
              aria-hidden
              className="absolute inset-0 rounded-full blur-2xl opacity-50"
              style={{ background: "var(--gradient-primary)" }}
            />
            <img
              src={profile}
              alt="Kivindu Rajamanukula"
              className="relative w-48 h-48 md:w-80 md:h-80 rounded-full object-cover border-4 border-background shadow-[var(--shadow-glow)]"
            />
          </div>
        </div>
        
        {/* LEFT CONTENT */}
        <div className="animate-fade-in">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary mb-4">
            👋 Welcome to my portfolio
          </span>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">
            Hi, I'm{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary-glow">
              Kivindu Rajamanukula
            </span>
          </h1>

          <p className="mt-4 text-lg md:text-xl text-muted-foreground font-medium">
            Computer Science Undergraduate · Aspiring DevOps Engineer · Cloud Enthusiast
          </p>

          <p className="mt-6 text-base text-foreground/80 max-w-xl">
            I am a Computer Science undergraduate at the University of Sri Jayewardenepura,
            passionate about cloud computing, automation, containerization, and building
            scalable infrastructure with modern DevOps practices.
          </p>

          {/* SOCIAL ICONS */}
          <div className="mt-6 flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-11 h-11 rounded-full flex items-center justify-center bg-card border border-primary/20 text-primary shadow-[var(--shadow-card)] hover:text-primary-foreground hover:bg-gradient-to-r hover:from-primary hover:to-primary-glow hover:border-transparent hover:-translate-y-0.5 transition-all duration-300"
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>

          {/* BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => go("projects")}
              className="inline-flex items-center px-6 py-3 rounded-lg font-medium text-primary-foreground bg-gradient-to-r from-primary to-primary-glow hover:opacity-90 transition shadow-[var(--shadow-glow)]"
            >
              View Projects <ArrowRight className="ml-2 h-4 w-4" />
            </button>

            <button
              onClick={() => go("contact")}
              className="inline-flex items-center px-6 py-3 rounded-lg font-medium border border-primary/30 hover:bg-primary/5 transition"
            >
              <Mail className="mr-2 h-4 w-4" /> Contact Me
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}