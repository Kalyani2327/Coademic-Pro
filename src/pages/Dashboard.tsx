import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, Code, Video, FileText, 
  History, BarChart3, Lock, CheckCircle2,
  ChevronRight, Play, Calendar, Star,
  Trophy, ArrowLeft, ExternalLink
} from "lucide-react";
import { User, MockInterview, Course, UserProgress } from "../types";
import { useNavigate } from "react-router-dom";

interface DashboardProps {
  user: User;
}

const COURSES: Course[] = [
  { 
    id: "c1", 
    title: "Data Structures & Algorithms", 
    description: "Master the foundations of computer science with our comprehensive DSA course.",
    videoUrl: "https://www.youtube.com/embed/8hly31xKli0", 
    type: "IT", 
    lessons: 24 
  },
  { 
    id: "c2", 
    title: "System Design Fundamentals", 
    description: "Learn how to design scalable systems that handle millions of users.",
    videoUrl: "https://www.youtube.com/embed/SqcXvc34668", 
    type: "IT", 
    lessons: 18 
  },
  { 
    id: "c3", 
    title: "Quantitative Aptitude Masterclass", 
    description: "Prepare for competitive exams with our in-depth aptitude training.",
    videoUrl: "https://www.youtube.com/embed/N-79_T_I_S0", 
    type: "Govt", 
    lessons: 32 
  },
  { 
    id: "c4", 
    title: "Full Stack Web Development", 
    description: "Build modern web applications from scratch using React, Node.js, and MongoDB.",
    videoUrl: "https://www.youtube.com/embed/nu_pCVPKzTk", 
    type: "IT", 
    lessons: 45 
  }
];

const MOCK_INTERVIEWS: MockInterview[] = [
  { id: "int-1", title: "Technical Interview - Python/DSA", date: "2026-02-20", status: "completed", feedbackId: "fb-1" },
  { id: "int-2", title: "System Design Mock", date: "2026-02-15", status: "completed", feedbackId: "fb-2" },
  { id: "int-3", title: "HR & Behavioral Mock", date: "2026-02-28", status: "scheduled" },
];

export default function Dashboard({ user }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("My Course");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [progress, setProgress] = useState<UserProgress[]>([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const savedProgress = localStorage.getItem(`progress_${user.id}`);
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress));
    } else {
      const initialProgress = COURSES.map(c => ({ courseId: c.id, completed: false, progress: 0 }));
      setProgress(initialProgress);
    }
  }, [user.id]);

  const saveProgress = (newProgress: UserProgress[]) => {
    setProgress(newProgress);
    localStorage.setItem(`progress_${user.id}`, JSON.stringify(newProgress));
  };

  const toggleComplete = (courseId: string) => {
    const newProgress = progress.map(p => {
      if (p.courseId === courseId) {
        const isNowCompleted = !p.completed;
        if (isNowCompleted) {
          setShowCelebration(true);
          setTimeout(() => setShowCelebration(false), 5000);
        }
        return { ...p, completed: isNowCompleted, progress: isNowCompleted ? 100 : 0 };
      }
      return p;
    });
    saveProgress(newProgress);
  };

  const getCourseProgress = (courseId: string) => {
    return progress.find(p => p.courseId === courseId);
  };

  const completedCount = progress.filter(p => p.completed).length;

  const handlePayment = async () => {
    // Mock payment flow
    const res = await fetch("/api/payment/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id, amount: 999 }),
    });
    const data = await res.json();
    
    if (data.success) {
      // Simulate Razorpay success
      const verifyRes = await fetch("/api/payment/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, orderId: data.orderId }),
      });
      const verifyData = await verifyRes.json();
      if (verifyData.success) {
        alert("Payment successful! Refreshing dashboard...");
        window.location.reload();
      }
    }
  };

  const sidebarItems = [
    { name: "My Course", icon: BookOpen },
    { name: "Coding Practice", icon: Code },
    { name: "Mock Interviews", icon: Video },
    { name: "Resume Downloads", icon: FileText },
    { name: "Govt Preparation", icon: History },
    { name: "Progress Tracker", icon: BarChart3 },
  ];

  return (
    <div className="flex min-h-[calc(100vh-72px)]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-100 p-6 hidden md:block">
        <div className="space-y-2">
          {sidebarItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.name 
                  ? "bg-brand-red text-white shadow-red-glow" 
                  : "text-slate-600 hover:bg-brand-red/10 hover:text-brand-red"
              }`}
            >
              <item.icon size={18} />
              <span className="font-medium text-sm">{item.name}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 relative">
        <div className="max-w-5xl mx-auto">
          <header className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-3xl font-display font-bold mb-1 text-slate-900">Hello, {user.name}</h1>
              <p className="text-slate-600">Track your progress and continue learning</p>
            </div>
            {!user.is_paid && (
              <button onClick={handlePayment} className="btn-primary py-2">
                Upgrade to Pro
              </button>
            )}
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="luxury-card p-6">
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2 block">Courses Completed</span>
              <span className="text-3xl font-bold text-slate-900">{completedCount}/{COURSES.length}</span>
            </div>
            <div className="luxury-card p-6">
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2 block">Coding Score</span>
              <span className="text-3xl font-bold text-slate-900">{user.codingScore || 0}</span>
            </div>
            <div className="luxury-card p-6">
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2 block">Mock Interviews</span>
              <span className="text-3xl font-bold text-slate-900">{MOCK_INTERVIEWS.length}</span>
            </div>
          </div>

          <div className="relative">
            {/* Celebration Animation */}
            <AnimatePresence>
              {showCelebration && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.5 }}
                  className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center"
                >
                  <div className="relative">
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      {[...Array(12)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ y: 0, opacity: 1 }}
                          animate={{ y: -200, opacity: 0 }}
                          transition={{ duration: 1, delay: i * 0.05 }}
                          className="absolute w-2 h-8 rounded-full bg-brand-red"
                          style={{ transform: `rotate(${i * 30}deg) translateY(-50px)` }}
                        />
                      ))}
                    </motion.div>
                    <div className="bg-white p-8 rounded-full shadow-2xl border-4 border-brand-red flex flex-col items-center">
                      <Trophy size={64} className="text-brand-red mb-4 animate-bounce" />
                      <h2 className="text-2xl font-bold text-slate-900">Course Completed!</h2>
                      <p className="text-slate-500">You're one step closer to your dream job.</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {!user.is_paid && activeTab !== "Coding Practice" && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/60 backdrop-blur-sm rounded-2xl border border-brand-red/20 p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-brand-red/10 flex items-center justify-center mb-6">
                  <Lock className="text-brand-red" size={32} />
                </div>
                <h2 className="text-2xl font-display font-bold mb-4 text-slate-900">Content Locked</h2>
                <p className="text-slate-600 max-w-sm mb-8">
                  Upgrade to the Pro plan to unlock all courses, coding practice, and mock interviews.
                </p>
                <button onClick={handlePayment} className="btn-primary">
                  Unlock Everything Now
                </button>
              </div>
            )}

            <div className={(user.is_paid || activeTab === "Coding Practice") ? "" : "opacity-30 pointer-events-none"}>
              {activeTab === "My Course" && (
                <>
                  {selectedCourse ? (
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <button 
                        onClick={() => setSelectedCourse(null)}
                        className="flex items-center gap-2 text-slate-500 hover:text-brand-red transition-colors mb-4"
                      >
                        <ArrowLeft size={18} /> Back to Courses
                      </button>
                      
                      <div className="luxury-card overflow-hidden">
                        <div className="aspect-video w-full bg-black">
                          <iframe 
                            width="100%" 
                            height="100%" 
                            src={selectedCourse.videoUrl} 
                            title={selectedCourse.title}
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowFullScreen
                          ></iframe>
                        </div>
                        <div className="p-8">
                          <div className="flex justify-between items-start mb-6">
                            <div>
                              <h2 className="text-3xl font-display font-bold text-slate-900 mb-2">{selectedCourse.title}</h2>
                              <p className="text-slate-600">{selectedCourse.description}</p>
                            </div>
                            <button 
                              onClick={() => toggleComplete(selectedCourse.id)}
                              className={`px-6 py-3 rounded-full font-bold flex items-center gap-2 transition-all ${
                                getCourseProgress(selectedCourse.id)?.completed
                                  ? "bg-emerald-500 text-white shadow-lg"
                                  : "bg-brand-red text-white hover:bg-brand-red/90"
                              }`}
                            >
                              {getCourseProgress(selectedCourse.id)?.completed ? (
                                <><CheckCircle2 size={20} /> Completed</>
                              ) : (
                                "Mark as Complete"
                              )}
                            </button>
                          </div>
                          
                          <div className="grid md:grid-cols-3 gap-6 pt-6 border-t border-slate-100">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-brand-red/10 flex items-center justify-center text-brand-red">
                                <Video size={18} />
                              </div>
                              <div>
                                <p className="text-xs text-slate-400 font-bold uppercase">Format</p>
                                <p className="text-sm font-bold text-slate-900">Video Lessons</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-brand-red/10 flex items-center justify-center text-brand-red">
                                <BookOpen size={18} />
                              </div>
                              <div>
                                <p className="text-xs text-slate-400 font-bold uppercase">Lessons</p>
                                <p className="text-sm font-bold text-slate-900">{selectedCourse.lessons} Modules</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-brand-red/10 flex items-center justify-center text-brand-red">
                                <ExternalLink size={18} />
                              </div>
                              <div>
                                <p className="text-xs text-slate-400 font-bold uppercase">Resources</p>
                                <p className="text-sm font-bold text-slate-900">PDFs & Code</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <>
                      <h2 className="text-xl font-display font-bold mb-6 text-slate-900">Continue Learning</h2>
                      <div className="grid gap-4">
                        {COURSES.map((course) => (
                          <div key={course.id} className="luxury-card flex items-center justify-between p-5 group hover:border-brand-red/30 transition-all">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center relative">
                                {course.type === "IT" ? <Code size={20} className="text-brand-red" /> : <History size={20} className="text-brand-red" />}
                                {getCourseProgress(course.id)?.completed && (
                                  <div className="absolute -top-1 -right-1 bg-emerald-500 text-white rounded-full p-0.5 border-2 border-white">
                                    <CheckCircle2 size={10} />
                                  </div>
                                )}
                              </div>
                              <div>
                                <h3 className="font-bold text-slate-900">{course.title}</h3>
                                <p className="text-xs text-slate-400">{course.type} Track • {course.lessons} Lessons</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-6">
                              {getCourseProgress(course.id)?.completed && (
                                <span className="text-xs font-bold text-emerald-500 flex items-center gap-1">
                                  <CheckCircle2 size={14} /> COMPLETED
                                </span>
                              )}
                              <button 
                                onClick={() => setSelectedCourse(course)}
                                className="flex items-center gap-2 text-brand-red font-bold text-sm hover:gap-3 transition-all"
                              >
                                {getCourseProgress(course.id)?.completed ? "Review" : "Resume"} <ChevronRight size={16} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </>
              )}

              {activeTab === "Coding Practice" && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-20 h-20 rounded-2xl bg-brand-red/10 flex items-center justify-center mb-6">
                    <Code className="text-brand-red" size={40} />
                  </div>
                  <h2 className="text-2xl font-display font-bold mb-4 text-slate-900">Coding Practice Environment</h2>
                  <p className="text-slate-600 max-w-md mb-8">
                    Master your coding skills with our integrated development environment. Practice DSA, algorithms, and more.
                  </p>
                  <button 
                    onClick={() => navigate("/ide")}
                    className="btn-primary px-8 py-3 flex items-center gap-2"
                  >
                    Launch Coding IDE <ChevronRight size={18} />
                  </button>
                </div>
              )}

              {activeTab === "Mock Interviews" && (
                <>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-display font-bold text-slate-900">Interview History & Feedback</h2>
                    <button className="btn-primary py-2 text-sm">Schedule Mock</button>
                  </div>
                  <div className="grid gap-4">
                    {MOCK_INTERVIEWS.map((interview) => (
                      <div key={interview.id} className="luxury-card flex items-center justify-between p-5">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            interview.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-brand-red/10 text-brand-red'
                          }`}>
                            {interview.status === 'completed' ? <CheckCircle2 size={20} /> : <Calendar size={20} />}
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-900">{interview.title}</h3>
                            <p className="text-xs text-slate-400">{interview.date} • {interview.status.charAt(0).toUpperCase() + interview.status.slice(1)}</p>
                          </div>
                        </div>
                        {interview.feedbackId ? (
                          <button 
                            onClick={() => navigate(`/feedback/${interview.feedbackId}`)}
                            className="flex items-center gap-2 text-brand-red font-bold text-sm hover:gap-3 transition-all"
                          >
                            View Feedback <Star size={16} />
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400 italic">
                            {interview.status === 'scheduled' ? 'Awaiting session...' : 'Feedback pending...'}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {activeTab !== "My Course" && activeTab !== "Mock Interviews" && activeTab !== "Coding Practice" && (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-16 h-16 rounded-full bg-brand-red/5 flex items-center justify-center mb-4">
                    <History className="text-brand-red/40" size={32} />
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-slate-900">Coming Soon</h3>
                  <p className="text-slate-600 max-w-xs">We are currently building the {activeTab} feature for you.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
