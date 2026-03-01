import { motion } from "motion/react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
};

const floatingVariants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

export default function Story() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="relative z-10 py-24 px-6 max-w-5xl mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12"
        >
          <div className="text-center space-y-6 mb-16">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-200 bg-white/50 backdrop-blur-md text-purple-600 text-sm font-semibold shadow-sm">
              OUR STORY
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-6xl md:text-7xl font-display font-bold tracking-tight text-slate-900">
              The Story Behind <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-red via-brand-red/80 to-slate-900">Coademic</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-2xl md:text-3xl font-display font-medium text-slate-500">
              Where Academics Meet Careers
            </motion.p>
          </div>

          <motion.div 
            variants={itemVariants}
            className="grid lg:grid-cols-12 gap-12 items-start"
          >
            <div className="lg:col-span-7 space-y-8 text-lg text-slate-600 leading-relaxed">
              <motion.p variants={itemVariants}>
                Coademic was founded in 2025 with a simple but powerful goal: to remove the gap between academic education and real-world job requirements. We noticed a common struggle students had degrees and knowledge, but lacked the practical skills and confidence needed by the industry.
              </motion.p>
              
              <motion.p variants={itemVariants}>
                To change this, our founders made a bold choice. They resigned from their professional careers to build Coademic, driven purely by passion and belief in meaningful education. This was not just a startup it was a mission to transform how students learn and prepare for their careers.
              </motion.p>
              
              <motion.p variants={itemVariants}>
                What began as a small training initiative has grown into a comprehensive learning and innovation platform. Today, Coademic offers industry-focused courses across multiple technology domains, hands-on projects, real-time problem solving, and strong industry exposure.
              </motion.p>
            </div>

            <div className="lg:col-span-5">
              <motion.div 
                variants={floatingVariants}
                animate="animate"
                className="relative p-8 bg-white/40 backdrop-blur-xl border border-white/60 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-red via-brand-red/60 to-brand-red/30" />
                <p className="text-xl font-medium text-slate-800 italic leading-relaxed relative z-10">
                  "Coademic is more than an education platform it’s a passion, a sacrifice, and a commitment to every student’s career success."
                </p>
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-brand-red/10 rounded-full blur-2xl group-hover:bg-brand-red/20 transition-colors duration-700" />
              </motion.div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="pt-12 border-t border-slate-100">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { label: "Founded", value: "2025" },
                { label: "Mission", value: "Job-Ready" },
                { label: "Focus", value: "Hands-on" }
              ].map((stat, i) => (
                <motion.div 
                  key={stat.label}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-2xl bg-slate-50/50 border border-slate-100 text-center"
                >
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</div>
                  <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
