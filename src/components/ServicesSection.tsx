import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Layout, Database, Sparkles } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Building responsive, modern websites with clean code and optimal performance.",
  },
  {
    icon: Layout,
    title: "Frontend Design",
    description: "Crafting beautiful, intuitive interfaces with attention to user experience.",
  },
  {
    icon: Database,
    title: "Database Integration",
    description: "Designing efficient database schemas and seamless backend integration.",
  },
  {
    icon: Sparkles,
    title: "Performance Optimization",
    description: "Clean UI architecture with fast load times and smooth interactions.",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative py-28 px-6" ref={ref}>
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          className="section-heading text-center mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          What I Do
        </motion.h2>
        <motion.p
          className="text-center text-muted-foreground mb-16 max-w-lg mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Delivering end-to-end solutions from concept to deployment
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                className="glass-card-hover p-6 text-center group"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <motion.div
                  className="w-14 h-14 mx-auto mb-5 rounded-xl bg-primary/15 flex items-center justify-center"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                >
                  <Icon size={26} className="text-primary" />
                </motion.div>
                <h3 className="text-lg font-heading font-semibold text-cream mb-3">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
