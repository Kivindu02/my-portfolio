import { Github, ExternalLink } from "lucide-react";
import SectionHeader from "./SectionHeader.jsx";

const projects = [
  { title: "AI Chatbot with RAG", desc: "Built an intelligent chatbot using Retrieval-Augmented Generation to answer domain-specific queries.", tech: ["Python", "LangChain", "OpenAI API"], image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop", github: "https://github.com/Kivindu02" },
  { title: "Microservices E-commerce Platform", desc: "Designed scalable microservices architecture with service discovery and API gateway.", tech: ["Spring Boot", "Docker", "Kubernetes"], image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop", github: "https://github.com/Kivindu02" },
  { title: "Face Recognition System", desc: "Developed a real-time face detection and recognition system.", tech: ["Python", "OpenCV"], image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=500&fit=crop", github: "https://github.com/Kivindu02" },
  { title: "Fitness Center Management System", desc: "Built a system to manage memberships, trainers, and schedules.", tech: ["Java", "MySQL"], image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=500&fit=crop", github: "https://github.com/Kivindu02" },
  { title: "DevOps CI/CD Pipeline", desc: "Implemented CI/CD pipeline for automated deployment.", tech: ["Jenkins", "Docker", "AWS"], image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&h=500&fit=crop", github: "https://github.com/Kivindu02" },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader eyebrow="Projects" title="Featured Work" />
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article key={p.title} className="group rounded-2xl overflow-hidden bg-card border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="aspect-video overflow-hidden bg-muted">
                <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground flex-1">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">{t}</span>
                  ))}
                </div>
                <div className="mt-5 flex gap-2">
                  <a href={p.github} target="_blank" rel="noreferrer" className="flex-1 inline-flex items-center justify-center px-3 py-2 text-sm rounded-md border border-border hover:bg-muted transition">
                    <Github className="mr-2 h-4 w-4" /> Code
                  </a>
                  <a href={p.github} target="_blank" rel="noreferrer" className="flex-1 inline-flex items-center justify-center px-3 py-2 text-sm rounded-md text-primary-foreground bg-gradient-to-r from-primary to-primary-glow hover:opacity-90 transition">
                    <ExternalLink className="mr-2 h-4 w-4" /> Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
