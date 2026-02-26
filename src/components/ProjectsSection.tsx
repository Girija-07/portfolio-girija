import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Github, Brain, Database, Cpu } from "lucide-react";

const projects = [
  {
    title: "Fake ID Card Detection",
    category: "Machine Learning",
    icon: Brain,
    description: "ML-based detection system using high-resolution image input to identify fake identification cards with high accuracy.",
    tags: ["Python", "ML", "Image Processing"],
  },
  {
    title: "Blood Bank Management System",
    category: "Database Systems",
    icon: Database,
    description: "Database-driven system managing donor details and blood inventory. Improved record efficiency by 70%.",
    tags: ["MySQL", "Java", "JDBC"],
  },
  {
    title: "Smart House Automation",
    category: "IoT",
    icon: Cpu,
    description: "Arduino UNO + HC-05 Bluetooth powered system controlled via Android app. Reduced manual operation by 60%.",
    tags: ["Arduino", "Bluetooth", "Android"],
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="relative py-28 px-6" ref={ref}>
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          className="section-heading text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                className="glass-card-hover p-8 flex flex-col group cursor-pointer"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ rotateY: 3, rotateX: -3 }}
                style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center group-hover:bg-primary/25 transition-colors">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <span className="text-xs font-heading uppercase tracking-widest text-primary">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-heading font-bold text-cream mb-3">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-secondary text-primary font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="https://github.com/Girija-07"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github size={16} />
                  <span>View on GitHub</span>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
