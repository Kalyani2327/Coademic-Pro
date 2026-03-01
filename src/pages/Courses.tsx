import { motion } from "motion/react";
import { 
  Code, History, ChevronRight, Play, 
  BookOpen, Clock, Star, Users 
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const courses = [
  { 
    id: "c1", 
    title: "Data Structures & Algorithms", 
    description: "Master the foundations of computer science with our comprehensive DSA course.",
    type: "IT", 
    lessons: 24,
    duration: "40 Hours",
    rating: 4.9,
    students: "1.2k+"
  },
  { 
    id: "c2", 
    title: "System Design Fundamentals", 
    description: "Learn how to design scalable systems that handle millions of users.",
    type: "IT", 
    lessons: 18,
    duration: "30 Hours",
    rating: 4.8,
    students: "800+"
  },
  { 
    id: "c3", 
    title: "Quantitative Aptitude Masterclass", 
    description: "Prepare for competitive exams with our in-depth aptitude training.",
    type: "Govt", 
    lessons: 32,
    duration: "50 Hours",
    rating: 4.7,
    students: "2.5k+"
  },
  { 
    id: "c4", 
    title: "Full Stack Web Development", 
    description: "Build modern web applications from scratch using React, Node.js, and MongoDB.",
    type: "IT", 
    lessons: 45,
    duration: "120 Hours",
    rating: 4.9,
    students: "3.1k+"
  }
];

export default function Courses() {
  const navigate = useNavigate();

  return (
    <div className="py-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-red/30 bg-brand-red/5 text-brand-red text-sm font-semibold mb-6"
          >
            OUR COURSES
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-display font-bold mb-6 text-slate-900"
          >
            Master Your <span className="text-brand-red">Future</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto"
          >
            Choose from our industry-leading courses designed to make you job-ready and confident.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {courses.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="luxury-card group overflow-hidden"
            >
              <div className="flex flex-col md:flex-row gap-8 p-8">
                <div className="w-full md:w-48 h-48 rounded-2xl bg-slate-100 flex items-center justify-center group-hover:bg-brand-red/5 transition-colors duration-500 relative overflow-hidden">
                  {course.type === "IT" ? (
                    <Code size={64} className="text-brand-red/20 group-hover:text-brand-red transition-colors" />
                  ) : (
                    <History size={64} className="text-brand-red/20 group-hover:text-brand-red transition-colors" />
                  )}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white rounded-full text-[10px] font-bold text-slate-400 uppercase tracking-widest shadow-sm">
                    {course.type} Track
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-display font-bold text-slate-900 group-hover:text-brand-red transition-colors">
                      {course.title}
                    </h3>
                  </div>
                  
                  <p className="text-slate-600 leading-relaxed">
                    {course.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <BookOpen size={16} className="text-brand-red" />
                      <span>{course.lessons} Lessons</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Clock size={16} className="text-brand-red" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Star size={16} className="text-brand-red" />
                      <span>{course.rating} Rating</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Users size={16} className="text-brand-red" />
                      <span>{course.students} Students</span>
                    </div>
                  </div>

                  <div className="pt-6 flex items-center justify-between border-t border-slate-100">
                    <button 
                      onClick={() => navigate("/login")}
                      className="btn-primary py-2.5 px-6 flex items-center gap-2 group/btn"
                    >
                      Enroll Now <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                    <div className="text-brand-red font-bold text-lg">
                      Free Access
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
