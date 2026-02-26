import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Briefcase } from "lucide-react";

const skills = [
  { name: "Java", level: 90 },
  { name: "Data Structures", level: 85 },
  { name: "MySQL", level: 80 },
  { name: "Web Development", level: 85 },
  { name: "Python", level: 70 },
  { name: "Problem Solving", level: 90 },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-28 px-6" ref={ref}>
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          className="section-heading text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Education & Experience */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card-hover p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <GraduationCap size={20} className="text-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-cream">Education</h3>
              </div>
              <p className="font-heading font-medium text-foreground">B.E. in Computer Science</p>
              <p className="text-muted-foreground">ACS College of Engineering</p>
              <p className="text-muted-foreground">2022 – 2026</p>
              <p className="text-primary font-semibold mt-2">CGPA: 9.0</p>
            </div>

            <div className="glass-card-hover p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Briefcase size={20} className="text-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-cream">Internship</h3>
              </div>
              <p className="font-heading font-medium text-foreground">Full Stack Development Intern</p>
              <p className="text-muted-foreground">Airobosoft Products and Services LLP</p>
              <p className="text-muted-foreground">2 Months</p>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              A dedicated problem-solver with a strong foundation in computer science fundamentals.
              Eager to grow as a Software Engineer, I thrive on building elegant solutions to
              complex challenges and continuously expanding my technical horizons.
            </p>
          </motion.div>

          {/* Skill Bars */}
          <motion.div
            className="space-y-5"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-xl font-heading font-semibold text-cream mb-6">Core Competencies</h3>
            {skills.map((skill, i) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-2">
                  <span className="text-foreground font-medium">{skill.name}</span>
                  <span className="text-primary text-sm">{skill.level}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: "linear-gradient(90deg, hsl(210 100% 60%), hsl(210 80% 70%))",
                      boxShadow: "0 0 10px hsl(210 100% 60% / 0.5)",
                    }}
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: 0.5 + i * 0.1, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
