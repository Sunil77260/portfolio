"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Zap, Globe, Shield } from "lucide-react";

const highlights = [
  { icon: Zap, title: "Performance First", desc: "Optimizing render cycles, lazy loading, and bundle sizes for lightning-fast UX." },
  { icon: Globe, title: "Global Reach", desc: "Implemented i18n with i18next, enabling multilingual platforms for worldwide users." },
  { icon: Shield, title: "Secure by Default", desc: "Built auth flows including 2FA, token management, and secure API communication." },
  { icon: Sparkles, title: "Component Systems", desc: "Architected internal UI libraries reducing dev time by 25–30% across teams." },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding" ref={ref}>
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs font-medium tracking-widest uppercase mb-4"
              style={{ color: "var(--accent)" }}
            >
              About Me
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl font-black leading-tight mb-6"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Crafting Digital
              <br />
              <span className="text-gradient">Experiences</span>
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-4 text-[var(--text-muted)] leading-relaxed"
            >
              <p>
                I&apos;m a <span className="text-[var(--text)] font-medium">Frontend Developer</span> with 4+ years of experience building
                scalable React applications. Currently at <span className="text-[var(--text)] font-medium">Deel</span>, a global HR & payroll
                platform, where I contribute to products used by thousands of companies worldwide.
              </p>
              <p>
                I specialize in <span className="text-[var(--text)] font-medium">React.js</span>, <span className="text-[var(--text)] font-medium">TypeScript</span>,
                and modern tooling like Zustand, RxJS, and Tailwind CSS. I care deeply about code quality,
                accessibility, and building component systems that scale.
              </p>
              <p>
                When I&apos;m not shipping features, I&apos;m exploring new frontend patterns, contributing to
                open source, and continuously leveling up my craft.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              {["React.js", "TypeScript", "Next.js", "Tailwind CSS", "Zustand", "RxJS"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium border"
                  style={{ borderColor: "var(--border)", background: "var(--bg-1)", color: "var(--text-muted)" }}
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Highlights grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * i + 0.3 }}
                className="p-6 rounded-2xl border group hover:border-[var(--accent)] transition-all duration-300"
                style={{ background: "var(--bg-1)", borderColor: "var(--border)" }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                  style={{ background: "color-mix(in srgb, var(--accent) 15%, transparent)" }}
                >
                  <Icon size={18} style={{ color: "var(--accent)" }} />
                </div>
                <h3 className="font-semibold mb-2" style={{ fontFamily: "Syne, sans-serif" }}>{title}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
