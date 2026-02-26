import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Java", level: 90 },
      { name: "JavaScript", level: 80 },
      { name: "C", level: 75 },
      { name: "Python", level: 70 },
    ],
  },
  {
    title: "Web Technologies",
    skills: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "Bootstrap", level: 80 },
    ],
  },
  {
    title: "Database",
    skills: [{ name: "MySQL", level: 85 }],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", level: 80 },
      { name: "GitHub", level: 85 },
      { name: "VSCode", level: 90 },
    ],
  },
  {
    title: "Core Concepts",
    skills: [
      { name: "OOPs", level: 90 },
      { name: "Data Structures", level: 88 },
    ],
  },
];

const CircularProgress = ({ level, name, delay }: { level: number; name: string; delay: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const circumference = 2 * Math.PI * 36;
  const offset = circumference - (level / 100) * circumference;

  return (
    <motion.div
      ref={ref}
      className="flex flex-col items-center gap-2"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay }}
    >
      <div className="relative w-20 h-20">
        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" fill="none" strokeWidth="4" className="progress-ring-track" />
          <motion.circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            strokeWidth="4"
            className="progress-ring-fill"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset: offset } : {}}
            transition={{ duration: 1.2, delay: delay + 0.2, ease: "easeOut" }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-heading font-semibold text-primary">
          {level}%
        </span>
      </div>
      <span className="text-sm font-medium text-foreground text-center">{name}</span>
    </motion.div>
  );
};

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative py-28 px-6" ref={ref}>
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          className="section-heading text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Skills & Expertise
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={cat.title}
              className="glass-card-hover p-6"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              style={{ perspective: "1000px" }}
            >
              <h3 className="text-lg font-heading font-semibold text-cream mb-6 text-center">
                {cat.title}
              </h3>
              <div className="flex flex-wrap justify-center gap-4">
                {cat.skills.map((skill, i) => (
                  <CircularProgress
                    key={skill.name}
                    level={skill.level}
                    name={skill.name}
                    delay={catIdx * 0.1 + i * 0.1}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
