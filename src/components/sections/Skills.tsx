"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const skillCategories = [
  {
    label: "Languages",
    skills: [
      { name: "TypeScript", level: 95 },
      { name: "JavaScript", level: 95 },
      { name: "HTML", level: 98 },
      { name: "CSS", level: 92 },
    ],
  },
  {
    label: "Frameworks & Libraries",
    skills: [
      { name: "React.js", level: 96 },
      { name: "Next.js", level: 88 },
      { name: "Tailwind CSS", level: 94 },
      { name: "Material UI", level: 90 },
      { name: "RxJS", level: 82 },
      { name: "Zustand", level: 90 },
      { name: "Lodash", level: 88 },
      { name: "Day.js", level: 85 },
      { name: "i18next", level: 87 },
      { name: "clsx", level: 95 },
    ],
  },
  {
    label: "Tools & Technologies",
    skills: [
      { name: "Git / GitHub", level: 93 },
      { name: "Webpack", level: 80 },
      { name: "PNPM / NPM", level: 92 },
      { name: "OpenAPI", level: 85 },
      { name: "REST APIs", level: 95 },
    ],
  },
  {
    label: "Testing",
    skills: [
      { name: "WebdriverIO", level: 85 },
      { name: "Cucumber", level: 82 },
      { name: "Jest", level: 88 },
      { name: "React Testing Library", level: 86 },
    ],
  },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-xs font-mono" style={{ color: "var(--accent)" }}>{level}%</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--bg-2)" }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: "linear-gradient(90deg, var(--accent), #A78BFA)" }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState(0);

  return (
    <section id="skills" ref={ref} className="section-padding" style={{ background: "var(--bg-1)" }}>
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>
            Skills
          </p>
          <h2 className="text-4xl sm:text-5xl font-black" style={{ fontFamily: "Syne, sans-serif" }}>
            My <span className="text-gradient">Toolkit</span>
          </h2>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {skillCategories.map((cat, i) => (
            <button
              key={cat.label}
              onClick={() => setActive(i)}
              className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
              style={
                active === i
                  ? { background: "var(--accent)", color: "white" }
                  : { background: "var(--bg-2)", color: "var(--text-muted)" }
              }
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-2xl mx-auto space-y-5"
        >
          {skillCategories[active].skills.map((skill, i) => (
            <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 0.05} />
          ))}
        </motion.div>

        {/* All skills cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-6">All Technologies</p>
          <div className="flex flex-wrap justify-center gap-2">
            {skillCategories.flatMap(c => c.skills).map(({ name }) => (
              <span
                key={name}
                className="px-3 py-1.5 rounded-lg text-xs font-medium border hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-200 cursor-default"
                style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--text-muted)" }}
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
