import React from "react";
import { motion } from "framer-motion";

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0b0f19]">
      {/* Gradient aurora waves */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-purple-600/40 via-indigo-500/30 to-blue-500/40 blur-3xl"
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating Aurora Lines */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-full h-40 bg-gradient-to-r from-transparent via-purple-400/40 to-transparent blur-2xl"
          style={{ top: `${20 + i * 25}%` }}
          animate={{ x: ["-20%", "20%", "-20%"], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 10 + i * 3, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Holographic Rings */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute border border-indigo-400/20 rounded-full"
          style={{
            width: `${200 + i * 200}px`,
            height: `${200 + i * 200}px`,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 30 + i * 10, repeat: Infinity, ease: "linear" }}
        />
      ))}

      {/* Floating particles */}
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-white rounded-full shadow-lg shadow-white/10"
          style={{
            width: `${2 + Math.random() * 4}px`,
            height: `${2 + Math.random() * 4}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -40 - Math.random() * 60, 0],
            x: [0, Math.random() * 40 - 20, 0],
            opacity: [0, 1, 0],
          }}
          transition={{ duration: 5 + Math.random() * 8, repeat: Infinity }}
        />
      ))}

      {/* Soft vertical glow bars */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-full w-32 bg-gradient-to-b from-purple-500/10 via-indigo-400/10 to-transparent blur-2xl"
          style={{ left: `${i * 25}%` }}
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 6 + i * 2, repeat: Infinity }}
        />
      ))}
    </div>
  );
};

export default AnimatedBackground;