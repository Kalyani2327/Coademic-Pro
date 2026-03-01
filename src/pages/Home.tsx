import { motion } from "motion/react";
import { 
  ArrowRight, Code, Briefcase, Users, CheckCircle2, Terminal, 
  FileText, BookOpen, Share2, BarChart3, Video, Layout, Globe, Cpu 
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const careerPaths = [
    { name: "Resume Kit", icon: FileText, link: "resume.html" },
    { name: "HR Mock", icon: Users, link: "hrmock.html" },
    { name: "Technical Questions", icon: Code, link: "technical.html" },
    { name: "Practice Questions", icon: BookOpen, link: "practice.html" },
    { name: "LinkedIn Optimization", icon: Share2, link: "linkedin.html" },
    { name: "DSA Practice", icon: Terminal, link: "dsa.html" },
    { name: "Aptitude and Reasoning", icon: BarChart3, link: "aptitude.html" },
    { name: "Live Mock", icon: Video, link: "livemock.html" },
    { name: "System Design", icon: Layout, link: "systemdesign.html" },
    { name: "Current Affairs", icon: Globe, link: "currentaffairs.html" },
    { name: "Coding IDE", icon: Cpu, link: "ide.html" },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-red/30 bg-brand-red/5 text-brand-red text-sm font-semibold mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
            DUAL CAREER PLATFORM
          </div>
          
          <h1 className="text-6xl md:text-7xl font-display font-bold leading-[1.1] mb-6">
            Master <span className="text-brand-red">Interviews</span> That Actually Get You Hired
          </h1>
          
          <p className="text-xl text-text-secondary mb-10 max-w-xl leading-relaxed">
            IT + Government preparation. Real mock interviews. Built-in coding practice. Everything in one premium platform.
          </p>
          
          <div className="flex items-center gap-8 mb-12">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-slate-900">5,000+</span>
              <span className="text-sm text-slate-500">Students</span>
            </div>
            <div className="w-px h-10 bg-brand-red/20" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-slate-900">2 Tracks</span>
              <span className="text-sm text-slate-500">IT & Govt</span>
            </div>
            <div className="w-px h-10 bg-brand-red/20" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-slate-900">Live</span>
              <span className="text-sm text-slate-500">Mock Support</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4 mb-12">
            <Link to="/dashboard" className="btn-primary flex items-center gap-2">
              Explore Plans <ArrowRight size={18} />
            </Link>
            <button className="btn-secondary">View Demo</button>
          </div>

          <div className="flex flex-wrap gap-3">
            {careerPaths.map((path, i) => (
              <motion.a
                key={path.name}
                href={path.link}
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: i * 0.03, duration: 0.4 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -2,
                  backgroundColor: "rgba(192, 0, 0, 0.05)"
                }}
                className="group flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-brand-red/20 shadow-sm hover:border-brand-red hover:shadow-md transition-all duration-300"
              >
                <div className="text-brand-red group-hover:scale-110 transition-transform duration-300">
                  <path.icon size={14} />
                </div>
                <span className="text-xs font-bold text-slate-700 group-hover:text-brand-red transition-colors">{path.name}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <div className="relative h-[700px] w-full hidden lg:block">
          {/* PLACEHOLDER 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ backgroundColor: "rgba(192, 0, 0, 0.05)" }}
            className="absolute top-0 right-0 w-[280px] h-[350px] rotate-[3deg] z-[3] bg-slate-50 border-2 border-dashed border-brand-red/20 rounded-[12px] flex items-center justify-center shadow-[0_20px_40px_rgba(0,0,0,0.05),0_0_60px_rgba(192,0,0,0.05)] transition-all duration-300"
          >
            <span className="text-slate-400 text-sm font-medium tracking-wider uppercase">Resume Kit</span>
          </motion.div>

          {/* PLACEHOLDER 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ backgroundColor: "rgba(192, 0, 0, 0.05)" }}
            className="absolute top-[380px] right-[40px] w-[200px] h-[250px] rotate-[-2deg] z-[4] bg-slate-50 border-2 border-dashed border-brand-red/20 rounded-[12px] flex items-center justify-center shadow-[0_20px_40px_rgba(0,0,0,0.05),0_0_60px_rgba(192,0,0,0.05)] transition-all duration-300"
          >
            <span className="text-slate-400 text-sm font-medium tracking-wider uppercase">HR Mock</span>
          </motion.div>

          {/* PLACEHOLDER 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ backgroundColor: "rgba(192, 0, 0, 0.05)" }}
            className="absolute top-[220px] left-0 w-[240px] h-[300px] rotate-[-4deg] z-[2] bg-slate-50 border-2 border-dashed border-brand-red/20 rounded-[12px] flex items-center justify-center shadow-[0_20px_40px_rgba(0,0,0,0.05),0_0_60px_rgba(192,0,0,0.05)] transition-all duration-300"
          >
            <span className="text-slate-400 text-sm font-medium tracking-wider uppercase">DSA Practice</span>
          </motion.div>

          {/* PLACEHOLDER 4 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ backgroundColor: "rgba(192, 0, 0, 0.05)" }}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[180px] h-[225px] rotate-[5deg] z-[5] bg-slate-50 border-2 border-dashed border-brand-red/20 rounded-[12px] flex items-center justify-center shadow-[0_20px_40px_rgba(0,0,0,0.05),0_0_60px_rgba(192,0,0,0.05)] transition-all duration-300"
          >
            <span className="text-slate-400 text-sm font-medium tracking-wider uppercase">Govt Aptitude</span>
          </motion.div>

          {/* PLACEHOLDER 5 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ backgroundColor: "rgba(192, 0, 0, 0.05)" }}
            className="absolute top-[20px] left-[20px] w-[160px] h-[200px] rotate-[-3deg] z-[1] bg-slate-50 border-2 border-dashed border-brand-red/20 rounded-[12px] flex items-center justify-center shadow-[0_20px_40px_rgba(0,0,0,0.05),0_0_60px_rgba(192,0,0,0.05)] transition-all duration-300"
          >
            <span className="text-slate-400 text-sm font-medium tracking-wider uppercase">Live Mock</span>
          </motion.div>

          {/* PLACEHOLDER 6 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            whileHover={{ backgroundColor: "rgba(192, 0, 0, 0.05)" }}
            className="absolute bottom-[60px] right-0 w-[200px] h-[250px] rotate-[2deg] z-[4] bg-slate-50 border-2 border-dashed border-brand-red/20 rounded-[12px] flex items-center justify-center shadow-[0_20px_40px_rgba(0,0,0,0.05),0_0_60px_rgba(192,0,0,0.05)] transition-all duration-300"
          >
            <span className="text-slate-400 text-sm font-medium tracking-wider uppercase">System Design</span>
          </motion.div>

          {/* PLACEHOLDER 7 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            whileHover={{ backgroundColor: "rgba(192, 0, 0, 0.05)" }}
            className="absolute top-0 left-[35%] w-[150px] h-[190px] rotate-[6deg] z-[2] bg-slate-50 border-2 border-dashed border-brand-red/20 rounded-[12px] flex items-center justify-center shadow-[0_20px_40px_rgba(0,0,0,0.05),0_0_60px_rgba(192,0,0,0.05)] transition-all duration-300"
          >
            <span className="text-slate-400 text-sm font-medium tracking-wider uppercase">Current Affairs</span>
          </motion.div>

          {/* PLACEHOLDER 8 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            whileHover={{ backgroundColor: "rgba(192, 0, 0, 0.05)" }}
            className="absolute bottom-[120px] left-0 w-[170px] h-[210px] rotate-[-5deg] z-[3] bg-slate-50 border-2 border-dashed border-brand-red/20 rounded-[12px] flex items-center justify-center shadow-[0_20px_40px_rgba(0,0,0,0.05),0_0_60px_rgba(192,0,0,0.05)] transition-all duration-300"
          >
            <span className="text-slate-400 text-sm font-medium tracking-wider uppercase">Coding IDE</span>
          </motion.div>
          <div className="absolute inset-0 bg-brand-red/5 blur-[100px] -z-10 rounded-full" />
        </div>
      </section>

      {/* Tracks Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-4 text-slate-900">Choose Your Career Path</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Whether you're aiming for Big Tech or a stable Government position, we have the specialized resources to help you succeed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              whileHover={{ y: -10 }}
              className="luxury-card group"
            >
              <span className="text-xs font-bold text-brand-red tracking-widest uppercase mb-4 block">Software Careers</span>
              <h3 className="text-3xl font-display font-bold mb-6 text-slate-900">Crack IT Interviews</h3>
              <ul className="space-y-4 mb-10">
                {["DSA Preparation", "HR Questions", "Resume Templates", "Built-in Coding IDE", "Mock Interviews"].map(item => (
                  <li key={item} className="flex items-center gap-3 text-slate-600">
                    <CheckCircle2 size={18} className="text-brand-red" /> {item}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                <span className="text-3xl font-bold text-slate-900">₹999</span>
                <Link to="/login" className="btn-primary py-2">Get Started</Link>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -10 }}
              className="luxury-card group"
            >
              <span className="text-xs font-bold text-brand-red tracking-widest uppercase mb-4 block">Govt Careers</span>
              <h3 className="text-3xl font-display font-bold mb-6 text-slate-900">Clear Government Interviews</h3>
              <ul className="space-y-4 mb-10">
                {["Aptitude & Reasoning", "Current Affairs", "Previous Year Questions", "Personality Development", "Interview Guidance"].map(item => (
                  <li key={item} className="flex items-center gap-3 text-slate-600">
                    <CheckCircle2 size={18} className="text-brand-red" /> {item}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                <span className="text-3xl font-bold text-slate-900">₹799</span>
                <Link to="/login" className="btn-primary py-2">Get Started</Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* IDE Preview Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-display font-bold mb-6 text-slate-900">Practice Like It's Real Interview</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Full browser-based IDE powered by Monaco engine (same engine used in Visual Studio Code). Master DSA and coding challenges in an environment that mimics top tech interviews.
            </p>
            <div className="space-y-4">
              {[
                "Python, Java, C++ Support",
                "Real-time Code Execution",
                "Custom Test Cases",
                "Timed Interview Mode"
              ].map(feature => (
                <div key={feature} className="flex items-center gap-3 text-slate-900 font-medium">
                  <div className="w-8 h-8 rounded-lg bg-brand-red/10 flex items-center justify-center">
                    <Terminal size={16} className="text-brand-red" />
                  </div>
                  {feature}
                </div>
              ))}
            </div>
          </div>
          
          <div className="luxury-card p-0 overflow-hidden border-brand-red/30 shadow-2xl shadow-brand-red/10 bg-slate-950">
            <div className="bg-slate-900 px-4 py-2 border-b border-brand-red/20 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <span className="text-xs text-slate-400 font-mono ml-4">interview_challenge.py</span>
            </div>
            <div className="p-6 font-mono text-sm bg-slate-950">
              <pre className="text-blue-400">def <span className="text-yellow-400">solve_problem</span>(nums, target):</pre>
              <pre className="text-slate-500 ml-4 italic"># Find two numbers that sum to target</pre>
              <pre className="text-white ml-4">seen = {}</pre>
              <pre className="text-white ml-4">for i, num in enumerate(nums):</pre>
              <pre className="text-white ml-8">diff = target - num</pre>
              <pre className="text-white ml-8">if diff in seen:</pre>
              <pre className="text-brand-red ml-12 font-bold">return [seen[diff], i]</pre>
              <pre className="text-white ml-8">seen[num] = i</pre>
              <pre className="text-white ml-4">return []</pre>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 text-2xl font-display font-bold">
            <div className="w-8 h-8 rounded-lg bg-brand-red flex items-center justify-center text-white font-mono text-sm">
              &lt;/_
            </div>
            <div>
              <span className="text-slate-900">Coademic</span>
              <span className="text-brand-red">Pro</span>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-slate-500 text-sm">
            <Link to="/it-track" className="hover:text-brand-red transition-colors">IT Track</Link>
            <Link to="/govt-track" className="hover:text-brand-red transition-colors">Govt Track</Link>
            <Link to="/privacy" className="hover:text-brand-red transition-colors whitespace-nowrap">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-brand-red transition-colors whitespace-nowrap">Terms of Service</Link>
          </div>
          <p className="text-slate-400 text-sm">© 2026 Coademic Interview Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
