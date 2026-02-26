import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const particles = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 10 + 8,
  delay: Math.random() * 5,
}));

const FloatingParticles = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-neon"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: 0.2,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
      {/* Gradient blobs */}
      <div
        className="gradient-blob"
        style={{
          width: 500,
          height: 500,
          top: "10%",
          left: "-10%",
          background: "radial-gradient(circle, hsl(210 100% 60% / 0.3), transparent)",
        }}
      />
      <div
        className="gradient-blob"
        style={{
          width: 400,
          height: 400,
          bottom: "10%",
          right: "-5%",
          background: "radial-gradient(circle, hsl(40 40% 85% / 0.15), transparent)",
          animationDelay: "5s",
        }}
      />
    </div>
  );
};

export default FloatingParticles;
