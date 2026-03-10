"use client";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Download, Eye } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "var(--accent)" }}
        />
        <div
          className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ background: "#A78BFA" }}
        />
        {/* Grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03] dark:opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container-max section-padding relative z-10 pt-32">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div {...fadeUp(0.1)}>
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border mb-8"
              style={{ borderColor: "var(--accent)", color: "var(--accent)", background: "color-mix(in srgb, var(--accent) 10%, transparent)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              Available for opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            {...fadeUp(0.2)}
            className="text-5xl sm:text-6xl lg:text-8xl font-black leading-none tracking-tight mb-4"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Sunil
            <br />
            <span className="text-gradient">Bishnoi</span>
          </motion.h1>

          {/* Role */}
          <motion.div {...fadeUp(0.3)} className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-[var(--accent)]" />
            <p className="text-xl sm:text-2xl text-[var(--text-muted)] font-medium">
              Frontend Developer
            </p>
          </motion.div>

          {/* Tagline */}
          <motion.p
            {...fadeUp(0.4)}
            className="text-lg sm:text-xl text-[var(--text-muted)] max-w-2xl leading-relaxed mb-10"
          >
            Building{" "}
            <span className="text-[var(--text)] font-medium">scalable</span>,{" "}
            <span className="text-[var(--text)] font-medium">performant</span> and{" "}
            <span className="text-[var(--text)] font-medium">beautiful</span> web applications.
            4+ years turning complex requirements into elegant user experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div {...fadeUp(0.5)} className="flex flex-wrap gap-4 mb-14">
            <a
              href="#projects"
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
              style={{ background: "var(--accent)", boxShadow: "0 0 30px color-mix(in srgb, var(--accent) 30%, transparent)" }}
            >
              <Eye size={16} />
              View Projects
            </a>
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium border transition-all duration-200 hover:scale-105"
              style={{ borderColor: "var(--border)", color: "var(--text)" }}
            >
              <Download size={16} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 hover:scale-105"
              style={{ color: "var(--text-muted)" }}
            >
              <Mail size={16} />
              Contact Me
            </a>
          </motion.div>

          {/* Social + Stats */}
          <motion.div {...fadeUp(0.6)} className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              {[
                { icon: Github, href: "https://github.com/Sunil77260" },
                { icon: Linkedin, href: "https://linkedin.com/in/sunil-bishnoi-8057301b4" },
                { icon: Mail, href: "mailto:781sunil@gmail.com" },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl flex items-center justify-center border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all duration-200 hover:scale-110"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
            <div className="h-8 w-px bg-[var(--border)]" />
            {[
              { num: "4+", label: "Years Exp." },
              { num: "40%", label: "Bug Reduction" },
              { num: "30%", label: "Dev Speed ↑" },
            ].map(({ num, label }) => (
              <div key={label} className="text-center">
                <p className="text-xl font-black" style={{ fontFamily: "Syne, sans-serif", color: "var(--accent)" }}>{num}</p>
                <p className="text-xs text-[var(--text-muted)]">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}
