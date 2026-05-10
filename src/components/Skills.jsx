import { Code, Layers, Database, Wrench, Cpu } from "lucide-react";
import SectionHeader from "./SectionHeader.jsx";

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

const LOGO_MAP = {
  Java:          { src: `${DEVICON}/java/java-original.svg`,                                  label: "Java" },
  Python:        { src: `${DEVICON}/python/python-original.svg`,                              label: "Python" },
  JavaScript:    { src: `${DEVICON}/javascript/javascript-original.svg`,                      label: "JavaScript" },
  C:             { src: `${DEVICON}/c/c-original.svg`,                                        label: "C" },
  "Node.js":     { src: `${DEVICON}/nodejs/nodejs-original.svg`,                              label: "Node.js" },
  HTML:          { src: `${DEVICON}/html5/html5-original.svg`,                                label: "HTML" },
  CSS:           { src: `${DEVICON}/css3/css3-original.svg`,                                  label: "CSS" },
  React:         { src: `${DEVICON}/react/react-original.svg`,                                label: "React" },
  "Spring Boot": { src: `${DEVICON}/spring/spring-original.svg`,                              label: "Spring Boot" },
  MySQL:         { src: `${DEVICON}/mysql/mysql-original.svg`,                                label: "MySQL" },
  PostgreSQL:    { src: `${DEVICON}/postgresql/postgresql-original.svg`,                      label: "PostgreSQL" },
  MongoDB:       { src: `${DEVICON}/mongodb/mongodb-original.svg`,                            label: "MongoDB" },
  Docker:        { src: `${DEVICON}/docker/docker-original.svg`,                              label: "Docker" },
  Git:           { src: `${DEVICON}/git/git-original.svg`,                                    label: "Git" },
  Kubernetes:    { src: `${DEVICON}/kubernetes/kubernetes-plain.svg`,                         label: "Kubernetes" },
  Postman:       { src: `${DEVICON}/postman/postman-original.svg`,                            label: "Postman" },
  AWS:           { src: `${DEVICON}/amazonwebservices/amazonwebservices-plain-wordmark.svg`,   label: "AWS" },
  Jenkins:       { src: `${DEVICON}/jenkins/jenkins-original.svg`,                            label: "Jenkins" },
  Figma:         { src: `${DEVICON}/figma/figma-original.svg`,                                label: "Figma" },
  Linux:         { src: `${DEVICON}/linux/linux-original.svg`,                                label: "Linux" },
  Arduino:       { src: `${DEVICON}/arduino/arduino-original.svg`,                            label: "Arduino" },
  Kafka:         { src: `${DEVICON}/apachekafka/apachekafka-original.svg`,                    label: "Kafka" },
  RabbitMQ:      { src: `${DEVICON}/rabbitmq/rabbitmq-original.svg`,                          label: "RabbitMQ" },
};

const groups = [
  { icon: Code,     title: "Programming", items: ["Java", "Python", "JavaScript", "C", "Node.js", "HTML", "CSS"] },
  { icon: Layers,   title: "Frameworks",  items: ["React", "Spring Boot"] },
  { icon: Database, title: "Databases",   items: ["MySQL", "PostgreSQL", "MongoDB"] },
  { icon: Wrench,   title: "Tools",       items: ["Docker", "Git", "Kubernetes", "Postman", "AWS", "Jenkins", "Figma"] },
  { icon: Cpu,      title: "Other",       items: ["Linux", "Arduino", "Kafka", "RabbitMQ"] },
];

function TechLogo({ name }) {
  const logo = LOGO_MAP[name];
  if (!logo) return null;

  const handleError = (e) => {
    e.currentTarget.style.display = "none";
    e.currentTarget.nextElementSibling.style.display = "flex";
  };

  return (
    <div
      title={logo.label}
      className="group flex flex-col items-center gap-1.5 px-2 pt-2.5 pb-2 min-w-[64px] rounded-xl border border-border bg-primary/5 hover:bg-primary/10 hover:border-primary/40 hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-default"
    >
      {/* Logo image */}
      <div className="w-8 h-8 flex items-center justify-center">
        <img
          src={logo.src}
          alt={logo.label}
          width={32}
          height={32}
          loading="lazy"
          onError={handleError}
          className="w-8 h-8 object-contain"
        />
        {/* Fallback initials — hidden by default, revealed via JS if img fails */}
        <span className="hidden w-8 h-8 rounded-md bg-primary text-primary-foreground text-[11px] font-bold items-center justify-center">
          {logo.label.slice(0, 2)}
        </span>
      </div>

      {/* Label */}
      <span className="text-[10px] font-medium text-center leading-tight text-muted-foreground group-hover:text-primary transition-colors duration-200 max-w-[64px] truncate">
        {logo.label}
      </span>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-secondary/40">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader eyebrow="Skills" title="Technologies I work with" />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups.map((g) => (
            <div
              key={g.title}
              className="p-6 rounded-2xl bg-card border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] hover:-translate-y-1 transition-all duration-300"
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-primary-foreground"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <g.icon size={20} />
                </div>
                <h3 className="font-semibold text-lg">{g.title}</h3>
              </div>

              {/* Logos — flex-wrap handles responsiveness automatically */}
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <TechLogo key={item} name={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}