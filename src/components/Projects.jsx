import { Github, ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader.jsx";

const projects = [
  {
    title: "CoRent – Cloud-Native Smart Rental Platform",
    desc: "Built a cloud-native rental management platform using Spring Boot microservices, React, Docker, Kubernetes, Kafka, and gRPC. Features JWT authentication, AI-powered property search with RAG, and CI/CD automation using GitHub Actions.",
    tech: [
      "Spring Boot",
      "React",
      "Docker",
      "Kubernetes",
      "Kafka",
      "gRPC",
      "GitHub Actions",
      "PostgreSQL",
      "FastAPI"
    ],
    image:
      "https://res.cloudinary.com/dzeavxbm9/image/upload/v1789333335/smart-rent_deolvj.jpg",
    github: "https://github.com/Kivindu02/smart-rental-platform",
    demo: ""
  },

  {
    title: "GitOps CI/CD Pipeline",
    desc: "Designed and implemented a GitOps-based CI/CD pipeline using GitHub Actions and ArgoCD. Automated Docker image builds, registry publishing, and Kubernetes deployments for continuous delivery.",
    tech: [
      "GitHub Actions",
      "ArgoCD",
      "Docker",
      "Kubernetes",
      "GitOps",
      "Node.js",
      "Express"
    ],
    image:
      "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&h=500&fit=crop",
    github: "https://github.com/Kivindu02/GitHub-Actions-ArgoCD-GitOps",
    demo: ""
  },

  {
    title: "Medical AI Chatbot with RAG",
    desc: "Developed a Retrieval-Augmented Generation (RAG) medical chatbot using LangChain, Pinecone, and Llama 3.1. Containerized with Docker and deployed to AWS using GitHub Actions and Amazon ECR.",
    tech: [
      "Python",
      "Flask",
      "LangChain",
      "Llama 3.1",
      "Pinecone",
      "Docker",
      "AWS EC2",
      "Amazon ECR",
      "GitHub Actions"
    ],
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=500&fit=crop",
    github:
      "https://github.com/Kivindu02/Medical-Chatbot-with-LLMs-LangChain-Pinecone-Flask",
    demo: ""
  },

  {
    title: "Mood-Mate Robot",
    desc: "Developed an interactive emotion-aware robot that detects facial emotions and responds with expressive animations and music. Integrated DeepFace, PyQt5, Spotify, Node.js, and ESP32 hardware to create an engaging human-computer interaction system.",
    tech: [
      "Python",
      "DeepFace",
      "PyQt5",
      "ESP32",
      "Node.js",
      "Spotify API",
      "Arduino"
    ],
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=500&fit=crop",
    video:
      "https://res.cloudinary.com/dzeavxbm9/video/upload/v1789330461/Moodmate_vzmr3f.mp4",
    github: "https://github.com/Kivindu02/Mood-Mate-HCI",
    demo: ""
  },

  {
    title: "Brain Tumor Detection Using Deep Learning",
    desc: "Developed an end-to-end deep learning system for brain tumor classification using Transfer Learning with VGG16. Built a Flask web application for real-time MRI image prediction.",
    tech: [
      "Python",
      "TensorFlow",
      "Keras",
      "VGG16",
      "Flask",
      "OpenCV",
      "Scikit-learn"
    ],
    image:
      "https://res.cloudinary.com/dzeavxbm9/image/upload/v1789333319/brain-tumor-ml_owxp9p.webp",
    github:
      "https://github.com/Kivindu02/Cancer-Detection-Using-Deep-Learning",
    demo: ""
  }
];

export default function Projects() {

  const [hoveredVideo, setHoveredVideo] = useState(null);
  const videoRefs = useRef({});

  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([title, video]) => {
      if (!video) return;

      if (hoveredVideo === title) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [hoveredVideo]);
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader eyebrow="Projects" title="Featured Work" />
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article key={p.title} className="group rounded-2xl overflow-hidden bg-card border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] hover:-translate-y-1 transition-all duration-300 flex flex-col">
            <div
                className="aspect-video overflow-hidden bg-muted relative"
                onMouseEnter={() => {
                  if (p.video) {
                    setHoveredVideo(p.title);
                  }
                }}
                onMouseLeave={() => {
                  if (p.video) {
                    setHoveredVideo(null);
                  }
                }}
              >
                {p.video ? (
                  <>
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                        hoveredVideo === p.title
                          ? "opacity-0"
                          : "opacity-100"
                      }`}
                    />

                    <a
                      href={p.video}
                      target="_blank"
                      rel="noreferrer"
                      className={`absolute inset-0 block transition-opacity duration-300 ${
                        hoveredVideo === p.title
                          ? "opacity-100"
                          : "opacity-0 pointer-events-none"
                      }`}
                      aria-label={`Watch ${p.title} video`}
                    >
                      <video
                        ref={(video) => {
                          videoRefs.current[p.title] = video;
                        }}
                        src={p.video}
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover"
                      />
                    </a>
                  </>
                ) : (
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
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
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className={p.demo ? "flex-1 inline-flex items-center justify-center px-3 py-2 text-sm rounded-md border border-border hover:bg-muted transition" : "w-full inline-flex items-center justify-center px-3 py-2 text-sm rounded-md border border-border hover:bg-muted transition"}
                >
                  <Github className="mr-2 h-4 w-4" />
                  Code
                </a>

                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center px-3 py-2 text-sm rounded-md text-primary-foreground bg-gradient-to-r from-primary to-primary-glow hover:opacity-90 transition"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Demo
                  </a>
                )}
              </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
