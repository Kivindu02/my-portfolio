import { Brain, Code2, Rocket } from "lucide-react";
import SectionHeader from "./SectionHeader.jsx";

const highlights = [
  { icon: Code2, title: "Full-Stack Skills", desc: "Java, Python, JavaScript with Docker & Kubernetes." },
  { icon: Brain, title: "AI/ML Focus", desc: "Hands-on with RAG systems & LangChain." },
  { icon: Rocket, title: "Curious Builder", desc: "Solving problems with impactful solutions." },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-secondary/40">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader eyebrow="About Me" title="A passionate learner & builder" />
        <div className="grid md:grid-cols-5 gap-10 mt-12 items-start">
          <div className="md:col-span-3 space-y-4 text-foreground/80 leading-relaxed">
            <p>I am a Computer Science undergraduate at the University of Sri Jayewardenepura and an aspiring AI/ML Engineer, with a strong interest in building intelligent and scalable systems.</p>
            <p>I have experience with Java, Python, and JavaScript, along with tools such as Docker and Kubernetes. My interests lie in AI/ML and microservices architecture, where I enjoy developing real-world applications.</p>
            <p>Currently, I am focused on learning and applying AI/ML concepts through hands-on projects, including microservices-based applications and Retrieval-Augmented Generation (RAG) systems using LangChain.</p>
            <p>I am a curious learner who enjoys solving problems and building impactful solutions, and I am open to opportunities in AI/ML and software engineering.</p>
          </div>
          <div className="md:col-span-2 space-y-4">
            {highlights.map((h) => (
              <div key={h.title} className="p-5 rounded-xl bg-card border border-border shadow-[var(--shadow-card)] hover:-translate-y-1 transition-transform duration-300">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-primary-foreground mb-3" style={{ background: "var(--gradient-primary)" }}>
                  <h.icon size={20} />
                </div>
                <h3 className="font-semibold text-foreground">{h.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
