import { motion } from "motion/react";

export default function About() {
  return (
    <div className="py-24 px-6 max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-5xl font-display font-bold mb-8 text-slate-900">About <span className="text-brand-red">Coademic Pro</span></h1>
        <div className="prose prose-lg text-slate-600">
          <p className="mb-6">
            Coademic Pro (Coademic Interview Pro) was founded with a single mission: to bridge the gap between academic learning and professional success. We believe that everyone deserves a fair shot at their dream career, whether it's in the dynamic world of IT or the stable environment of Government service.
          </p>
          <p className="mb-6">
            Our platform combines cutting-edge technology, like our built-in Monaco-powered IDE, with deep industry insights to provide a comprehensive preparation ecosystem. We don't just provide questions; we provide a simulated environment where you can practice, fail, and improve until you're ready for the real thing.
          </p>
          <h2 className="text-2xl font-display font-bold text-slate-900 mt-12 mb-4">Our Vision</h2>
          <p>
            To become the world's most trusted career preparation platform, empowering millions of students to crack interviews with confidence and build meaningful careers.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
