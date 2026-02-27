import { motion } from "framer-motion";
import { Github } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <div className="container mx-auto max-w-6xl py-20">
        {/* Text */}
        <motion.div
          className="text-center z-10"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            className="text-primary font-heading font-medium tracking-widest uppercase text-sm mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Welcome to my portfolio
          </motion.p>

          <motion.h1
            className="text-5xl md:text-7xl font-heading font-bold mb-4 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Hi, I'm{" "}
            <span className="neon-text">Girija Halagali</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-cream font-heading font-light mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Aspiring Software Engineer | Web Developer
          </motion.p>

          <motion.p
            className="text-muted-foreground text-lg max-w-xl mb-10 leading-relaxed mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            A passionate Computer Science Engineering student graduating in 2026 with strong
            expertise in Java, DSA & MySQL. Building scalable software solutions that make a difference.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <a href="#projects" className="glow-button">
              View Projects
            </a>
            <a href="#contact" className="glow-button-outline">
              Contact Me
            </a>
            <a
              href="https://github.com/Girija-07"
              target="_blank"
              rel="noopener noreferrer"
              className="glow-button-outline flex items-center gap-2 px-5"
            >
              <Github size={18} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
export default HeroSection;
