import { motion } from "motion/react";

export default function BackgroundAnimation() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-white">
      {/* Base Mesh Gradient Effect */}
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_50%_50%,rgba(192,0,0,0.05),transparent_50%)]" />
      
      {/* Blob 1 - Large Red Top Left */}
      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -100, 50, 0],
          scale: [1, 1.2, 0.9, 1],
          rotate: [0, 45, -45, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[-20%] left-[-10%] w-[900px] h-[900px] rounded-full bg-brand-red/[0.08] blur-[120px]"
      />

      {/* Blob 2 - Medium Red Bottom Right */}
      <motion.div
        animate={{
          x: [0, -150, 100, 0],
          y: [0, 150, -100, 0],
          scale: [1, 0.8, 1.1, 1],
          rotate: [0, -60, 60, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-15%] right-[-5%] w-[800px] h-[800px] rounded-full bg-brand-red/[0.05] blur-[100px]"
      />

      {/* Blob 3 - Small Red Center Accent */}
      <motion.div
        animate={{
          x: [0, 200, -150, 0],
          y: [0, 100, 200, 0],
          scale: [1, 1.3, 0.7, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-red/[0.1] blur-[90px]"
      />

      {/* Blob 4 - Soft White/Red Top Right */}
      <motion.div
        animate={{
          x: [0, 50, -100, 0],
          y: [0, 200, -50, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[10%] right-[10%] w-[700px] h-[700px] rounded-full bg-brand-red/[0.04] blur-[110px]"
      />

      {/* Blob 5 - Bottom Left Accent */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -150, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[10%] left-[5%] w-[600px] h-[600px] rounded-full bg-brand-red/[0.06] blur-[100px]"
      />

      {/* Subtle Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #C00000 1px, transparent 0)`,
          backgroundSize: '80px 80px'
        }}
      />
    </div>
  );
}
