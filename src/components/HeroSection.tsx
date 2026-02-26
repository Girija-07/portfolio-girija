import { motion } from "framer-motion";
import { Github } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <div className="container mx-auto max-w-6xl flex flex-col lg:flex-row items-center gap-12 lg:gap-20 py-20">
        {/* Text */}
        <motion.div
          className="flex-1 text-center lg:text-left z-10"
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
            className="text-muted-foreground text-lg max-w-xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            A passionate Computer Science Engineering student graduating in 2026 with strong
            expertise in Java, DSA & MySQL. Building scalable software solutions that make a difference.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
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

        {/* Profile Image */}
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            {/* Spinning ring */}
            <div className="profile-ring" />
            <div className="absolute inset-[3px] rounded-full overflow-hidden bg-background">
              <img
                src={profileImg}
                alt="Girija Halagali"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Glow effect */}
            <div className="absolute -inset-4 rounded-full bg-neon/10 blur-2xl -z-10" />
          </div>

          {/* Floating orb */}
          <motion.div
            className="absolute -right-8 -bottom-4 w-20 h-20 rounded-full"
            style={{
              background: "radial-gradient(circle, hsl(210 100% 60% / 0.6), hsl(40 40% 85% / 0.2))",
              filter: "blur(1px)",
            }}
            animate={{ y: [-10, 10, -10], x: [-5, 5, -5] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
