"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, ChevronRight } from "lucide-react";

const experiences = [
  {
    company: "Deel",
    role: "Frontend Developer",
    duration: "Nov 2021 – Present",
    type: "Full-time",
    current: true,
    description: "Deel is a global HR & payroll platform serving 20,000+ companies worldwide.",
    highlights: [
      "Built scalable frontend features using React.js, TypeScript, Tailwind CSS, and Material UI in fast-paced product environments.",
      "Developed secure authentication systems including Login, Logout, Forgot Password, and 2FA used by thousands of global users.",
      "Designed core Employee Management & Employment Modules, improving workflow efficiency for internal teams.",
      "Implemented i18n multilingual support using i18next, enabling global accessibility across the platform.",
      "Optimized UI performance, responsiveness, and rendering — reducing load times significantly.",
      "Integrated backend APIs using OpenAPI-generated clients ensuring type-safe, maintainable communication.",
      "Developed reusable UI components with Zustand, RxJS, Lodash, Day.js, and Immer.",
      "Improved quality via E2E testing with WebdriverIO & Cucumber — 40% reduction in UI bugs.",
      "Built and maintained the in-house A1-UI component library, reducing development time by 25–30%.",
    ],
    tech: ["React.js", "TypeScript", "Tailwind CSS", "Material UI", "Zustand", "RxJS", "WebdriverIO"],
  },
  {
    company: "Newton School",
    role: "Frontend Developer Intern",
    duration: "May 2021 – Oct 2021",
    type: "Internship",
    current: false,
    description: "Ed-tech platform focused on upskilling developers.",
    highlights: [
      "Developed user-friendly web applications using HTML, CSS, JavaScript, React.js, TypeScript, and Tailwind CSS.",
      "Created and maintained reusable component libraries using Storybook for consistent UI across projects.",
      "Collaborated with QA team for functional and system testing ensuring bug-free delivery.",
    ],
    tech: ["React.js", "TypeScript", "Tailwind CSS", "Storybook", "JavaScript"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} className="section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>Experience</p>
          <h2 className="text-4xl sm:text-5xl font-black" style={{ fontFamily: "Syne, sans-serif" }}>
            Work <span className="text-gradient">History</span>
          </h2>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px hidden md:block" style={{ background: "var(--border)" }} />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative md:pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-5 top-6 w-6 h-6 rounded-full border-2 hidden md:flex items-center justify-center"
                  style={{ borderColor: exp.current ? "var(--accent)" : "var(--border)", background: "var(--bg)", zIndex: 1 }}>
                  {exp.current && (
                    <span className="w-2 h-2 rounded-full" style={{ background: "var(--accent)" }} />
                  )}
                </div>

                <div
                  className="p-8 rounded-2xl border group hover:border-[var(--accent)] transition-all duration-300"
                  style={{ background: "var(--bg-1)", borderColor: "var(--border)" }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ background: "color-mix(in srgb, var(--accent) 15%, transparent)" }}>
                          <Briefcase size={14} style={{ color: "var(--accent)" }} />
                        </div>
                        <h3 className="text-xl font-bold" style={{ fontFamily: "Syne, sans-serif" }}>{exp.company}</h3>
                        {exp.current && (
                          <span className="px-2 py-0.5 rounded-full text-xs font-medium"
                            style={{ background: "color-mix(in srgb, var(--accent) 15%, transparent)", color: "var(--accent)" }}>
                            Current
                          </span>
                        )}
                      </div>
                      <p className="font-medium text-[var(--text-muted)] ml-11">{exp.role}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                      <Calendar size={14} />
                      <span className="font-mono">{exp.duration}</span>
                    </div>
                  </div>

                  <p className="text-sm text-[var(--text-muted)] mb-5 leading-relaxed">{exp.description}</p>

                  <ul className="space-y-2.5 mb-6">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm">
                        <ChevronRight size={14} className="mt-0.5 flex-shrink-0" style={{ color: "var(--accent)" }} />
                        <span className="text-[var(--text-muted)] leading-relaxed">{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
                    {exp.tech.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-md text-xs font-medium"
                        style={{ background: "var(--bg-2)", color: "var(--text-muted)" }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
