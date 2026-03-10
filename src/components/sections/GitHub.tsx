"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Github, Star, GitFork, BookOpen } from "lucide-react";
import Image from "next/image";

const stats = [
  { icon: Github, label: "GitHub Profile", value: "@Sunil77260" },
  { icon: BookOpen, label: "Repositories", value: "Public projects" },
  { icon: Star, label: "Focus", value: "Frontend Dev" },
  { icon: GitFork, label: "Expertise", value: "React & TS" },
];

export default function GitHub() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="github" ref={ref} className="section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>Open Source</p>
          <h2 className="text-4xl sm:text-5xl font-black" style={{ fontFamily: "Syne, sans-serif" }}>
            GitHub <span className="text-gradient">Activity</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map(({ icon: Icon, label, value }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="p-6 rounded-2xl border text-center group hover:border-[var(--accent)] transition-all duration-300"
              style={{ background: "var(--bg-1)", borderColor: "var(--border)" }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform"
                style={{ background: "color-mix(in srgb, var(--accent) 15%, transparent)" }}>
                <Icon size={18} style={{ color: "var(--accent)" }} />
              </div>
              <p className="font-bold mb-1" style={{ fontFamily: "Syne, sans-serif" }}>{value}</p>
              <p className="text-xs text-[var(--text-muted)]">{label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="rounded-2xl border overflow-hidden p-6 sm:p-8"
          style={{ background: "var(--bg-1)", borderColor: "var(--border)" }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Github size={20} style={{ color: "var(--accent)" }} />
            <h3 className="font-bold" style={{ fontFamily: "Syne, sans-serif" }}>Contribution Graph</h3>
          </div>
          <div className="overflow-x-auto rounded-xl">
            <Image
              src="https://ghchart.rshah.org/0066FF/Sunil77260"
              alt="Sunil Bishnoi GitHub contribution chart"
              width={800}
              height={128}
              className="w-full h-auto rounded-xl"
              style={{ minWidth: "600px" }}
            />
          </div>
          <p className="text-xs text-[var(--text-muted)] mt-4 text-center">
            GitHub contributions over the past year
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-8"
        >
          <a
            href="https://github.com/Sunil77260"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-white rounded-xl font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{ background: "var(--accent)" }}
          >
            <Github size={16} />
            Visit GitHub Profile
          </a>
        </motion.div>
      </div>
    </section>
  );
}
