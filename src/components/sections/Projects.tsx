"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Gamepad2, User } from "lucide-react";

const projects = [
  {
    title: "Personal Portfolio Website",
    description: "A responsive personal portfolio website showcasing projects, skills, and professional experience. Features clean UI with smooth navigation, animated sections, and optimized performance.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Web",
    icon: User,
    links: { github: "https://github.com/Sunil77260", live: "#" },
    highlights: ["Fully responsive across all devices", "Optimized for mobile accessibility", "Smooth animations and transitions"],
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    title: "Car Game",
    description: "An interactive browser-based car game built with vanilla JavaScript. Features smooth controls, collision detection, speed variation, and a dynamic game loop for an engaging experience.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Game",
    icon: Gamepad2,
    links: { github: "https://github.com/Sunil77260", live: "#" },
    highlights: ["Custom collision detection algorithm", "Keyboard event handling", "Dynamic game rendering"],
    gradient: "from-orange-500 to-pink-500",
  },
];

const allTech = ["All", "HTML", "CSS", "JavaScript", "React", "TypeScript"];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All"
    ? projects
    : projects.filter(p => p.tech.includes(filter));

  return (
    <section id="projects" ref={ref} className="section-padding" style={{ background: "var(--bg-1)" }}>
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>Portfolio</p>
          <h2 className="text-4xl sm:text-5xl font-black mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-[var(--text-muted)] max-w-xl mx-auto">
            A selection of personal projects demonstrating my skills in frontend development.
          </p>
        </motion.div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {allTech.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
              style={
                filter === t
                  ? { background: "var(--accent)", color: "white" }
                  : { background: "var(--bg-2)", color: "var(--text-muted)" }
              }
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {filtered.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border p-8 hover:border-[var(--accent)] transition-all duration-300 hover:shadow-2xl"
                style={{ background: "var(--bg)", borderColor: "var(--border)" }}
              >
                {/* Gradient orb */}
                <div className={`absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-10 blur-2xl bg-gradient-to-br ${project.gradient} group-hover:opacity-20 transition-opacity duration-500`} />

                <div className="relative">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${project.gradient}`}>
                      <Icon size={20} className="text-white" />
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-lg flex items-center justify-center border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all"
                        aria-label="GitHub"
                      >
                        <Github size={15} />
                      </a>
                      <a
                        href={project.links.live}
                        className="w-9 h-9 rounded-lg flex items-center justify-center border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all"
                        aria-label="Live Demo"
                      >
                        <ExternalLink size={15} />
                      </a>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "Syne, sans-serif" }}>{project.title}</h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-5">{project.description}</p>

                  <ul className="space-y-1.5 mb-6">
                    {project.highlights.map((h) => (
                      <li key={h} className="text-xs text-[var(--text-muted)] flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full" style={{ background: "var(--accent)" }} />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-md text-xs font-medium"
                        style={{ background: "var(--bg-2)", color: "var(--text-muted)" }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/Sunil77260"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium border transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
          >
            <Github size={16} />
            View all on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
