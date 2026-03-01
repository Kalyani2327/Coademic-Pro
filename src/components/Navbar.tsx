import { Link, useNavigate } from "react-router-dom";
import { 
  Info, BookOpen, Briefcase, GraduationCap, 
  Trophy, Star, Phone 
} from "lucide-react";
import { User } from "../types";

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
}

export default function Navbar({ user, onLogout }: NavbarProps) {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 h-[72px] bg-white/40 backdrop-blur-xl border-b border-slate-100 px-6">
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
        {/* LEFT: Logo */}
        <Link to="/" className="flex items-center gap-2 text-2xl font-display font-bold tracking-tight">
          <div className="w-10 h-10 rounded-xl bg-brand-red flex items-center justify-center text-white shadow-red-glow font-mono text-lg">
            &lt;/_
          </div>
          <div>
            <span className="text-slate-900">Coademic</span>
            <span className="text-brand-red">Pro</span>
          </div>
        </Link>

        {/* CENTER: Navigation Links */}
        <div className="hidden lg:flex items-center gap-6 text-slate-600 font-medium text-sm">
          <Link to="/about" className="flex items-center gap-1.5 hover:text-brand-red transition-colors">
            <Info size={16} className="text-brand-red/60" /> About
          </Link>
          <Link to="/story" className="flex items-center gap-1.5 hover:text-brand-red transition-colors whitespace-nowrap">
            <BookOpen size={16} className="text-brand-red/60" /> Our Story
          </Link>
          <Link to="/workshops" className="flex items-center gap-1.5 hover:text-brand-red transition-colors whitespace-nowrap">
            <Briefcase size={16} className="text-brand-red/60" /> Our Services
          </Link>
          <Link to="/courses" className="flex items-center gap-1.5 hover:text-brand-red transition-colors">
            <GraduationCap size={16} className="text-brand-red/60" /> Courses
          </Link>
          <Link to="/placements" className="flex items-center gap-1.5 hover:text-brand-red transition-colors">
            <Trophy size={16} className="text-brand-red/60" /> Placements
          </Link>
          <Link to="/why-us" className="flex items-center gap-1.5 hover:text-brand-red transition-colors whitespace-nowrap">
            <Star size={16} className="text-brand-red/60" /> Why Us
          </Link>
          <Link to="/contact" className="flex items-center gap-1.5 hover:text-brand-red transition-colors">
            <Phone size={16} className="text-brand-red/60" /> Contact
          </Link>
        </div>

        {/* RIGHT: CTA Button */}
        <div className="flex items-center gap-4">
          {user && (
            <button 
              onClick={onLogout}
              className="text-slate-500 hover:text-brand-red transition-colors text-xs font-medium mr-2"
            >
              Logout
            </button>
          )}
          <button 
            onClick={() => navigate(user ? "/dashboard" : "/login")}
            className="bg-brand-red text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:bg-brand-red/90 hover:shadow-lg active:scale-95"
          >
            {user ? "Dashboard" : "Get Started"}
          </button>
        </div>
      </div>
    </nav>
  );
}
