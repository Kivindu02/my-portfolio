import { GraduationCap } from "lucide-react";
import SectionHeader from "./SectionHeader.jsx";

export default function Education() {
  return (
    <section id="education" className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeader eyebrow="Education" title="Academic Background" />
        <div className="mt-12">
          <div className="relative p-8 rounded-2xl bg-card border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-shadow duration-300">
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-primary-foreground shrink-0" style={{ background: "var(--gradient-primary)" }}>
                <GraduationCap size={28} />
              </div>
              <div className="flex-1">
                <span className="inline-block text-xs font-semibold px-2 py-1 rounded-full bg-primary/10 text-primary mb-2">Currently Reading</span>
                <h3 className="text-xl font-bold">BSc (Hons) in Computer Science</h3>
                <p className="text-muted-foreground mt-1">University of Sri Jayewardenepura</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
