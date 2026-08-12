import { Brain, Code2, Rocket } from "lucide-react";
import SectionHeader from "./SectionHeader.jsx";

const highlights = [
  {
    icon: Code2,
    title: "Cloud & Containers",
    desc: "Building and deploying applications with Docker, Kubernetes, and AWS."
  },
  {
    icon: Rocket,
    title: "CI/CD & Automation",
    desc: "Creating automated workflows using GitHub Actions, Jenkins, and DevOps practices."
  },
  {
    icon: Brain,
    title: "Continuous Learner",
    desc: "Exploring cloud technologies, infrastructure, and modern DevOps tools."
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-secondary/40">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader eyebrow="About Me" title="A passionate learner & builder" />
        <div className="grid md:grid-cols-5 gap-10 mt-12 items-start">
          <div className="md:col-span-3 space-y-4 text-foreground/80 leading-relaxed">
            <p>
              I am a Computer Science undergraduate at the University of Sri Jayewardenepura
              with a strong passion for DevOps, cloud computing, and modern infrastructure.
              I enjoy building reliable, scalable, and automated systems that make software
              delivery faster and more efficient.
            </p>

            <p>
              I have experience with Java, Python, and JavaScript, along with technologies
              such as Docker, Kubernetes, Git, and Linux. I enjoy working with containerized
              applications, infrastructure, and automation tools while continuously improving
              my knowledge of cloud platforms like AWS.
            </p>

            <p>
              Through hands-on projects, I have built microservices-based applications,
              implemented container orchestration with Kubernetes, and worked with CI/CD
              pipelines using GitHub Actions and Jenkins. These projects have strengthened
              my understanding of deployment automation, scalability, and system reliability.
            </p>

            <p>
              I am always eager to learn new technologies and best practices in DevOps,
              cloud infrastructure, and Site Reliability Engineering (SRE), and I am
              seeking opportunities to contribute as a DevOps Engineer while continuing
              to grow my technical expertise.
            </p>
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
