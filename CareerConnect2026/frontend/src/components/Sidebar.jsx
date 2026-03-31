import { Link, useLocation } from 'react-router-dom';
import { 
    LayoutDashboard, 
    FileText, 
    Briefcase, 
    Target, 
    BarChart3, 
    Globe, 
    User,
    LogOut,
    Menu,
    X,
    MessageSquareCode,
    Zap,
    Clock,
    Calendar,
    CheckCircle2
} from 'lucide-react';
import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = () => {
    const { logout, user } = useContext(AuthContext);
    const location = useLocation();
    const [collapsed, setCollapsed] = useState(false);

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
        { name: 'Resume Analyzer', path: '/analyzer', icon: <FileText className="w-5 h-5" /> },
        { name: 'Job Matching', path: '/jobs', icon: <Briefcase className="w-5 h-5" /> },
        { name: 'Skill Galaxy', path: '/career-map', icon: <Globe className="w-5 h-5" /> },
        { name: 'Technical Insights', path: '/insights', icon: <BarChart3 className="w-5 h-5" /> },
        { name: 'Applied Vectors', path: '/tracking/applied', icon: <Clock className="w-5 h-5" /> },
        { name: 'Interview Calibs', path: '/tracking/interview', icon: <Calendar className="w-5 h-5" /> },
        { name: 'Final Offers', path: '/tracking/offer', icon: <CheckCircle2 className="w-5 h-5" /> },
        { name: 'Interview Simulator', path: '/practice', icon: <MessageSquareCode className="w-5 h-5" /> },
        { name: 'Profile Calibration', path: '/profile', icon: <User className="w-5 h-5" /> },
    ];

    if (!user) return null;

    return (
        <aside 
            className={`bg-white/80 backdrop-blur-3xl border-r border-slate-100 flex flex-col h-screen sticky top-0 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] z-40 ${collapsed ? 'w-20' : 'w-72'}`}
        >
            <div className="absolute inset-x-0 h-32 bg-gradient-to-b from-blue-50/50 to-transparent pointer-events-none opacity-50"></div>
            
            <div className="p-6 pb-12 flex items-center justify-between relative z-10">
                {!collapsed && (
                    <Link to="/home" className="flex items-center gap-3 text-xl font-black text-slate-900 tracking-tighter">
                        <div className="w-9 h-9 bg-slate-900 rounded-2xl flex items-center justify-center shadow-2xl shadow-slate-900/20 group hover:rotate-6 transition-transform">
                            <Briefcase className="w-5 h-5 text-white" />
                        </div>
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-500">CareerConnect</span>
                    </Link>
                )}
                <button 
                    onClick={() => setCollapsed(!collapsed)}
                    className="p-2.5 hover:bg-slate-100 rounded-[1rem] transition-all text-slate-400 hover:text-slate-900 hover:rotate-90"
                >
                    {collapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
                </button>
            </div>

            <div className="flex-1 px-4 py-4 space-y-1.5 overflow-y-auto relative z-10 no-scrollbar">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link 
                            key={item.path} 
                            to={item.path}
                            className={`flex items-center gap-4 px-4 py-3.5 rounded-[1.25rem] transition-all group relative overflow-hidden ${
                                isActive 
                                ? 'bg-slate-900 text-white shadow-2xl shadow-slate-900/20' 
                                : 'text-slate-500 hover:bg-slate-100/50 hover:text-slate-900'
                            }`}
                        >
                            {isActive && (
                                <motion.div 
                                    layoutId="glow"
                                    className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-transparent opacity-50 pointer-events-none"
                                />
                            )}
                            <div className={`relative z-10 ${isActive ? 'text-blue-400' : 'text-slate-400 group-hover:text-slate-900 transition-colors'}`}>
                                {item.icon}
                            </div>
                            {!collapsed && (
                                <span className={`font-bold text-[13px] tracking-tight relative z-10 ${isActive ? 'translate-x-1' : ''} transition-transform`}>
                                    {item.name}
                                </span>
                            )}
                            {isActive && !collapsed && (
                                <div className="absolute right-4 w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse shadow-[0_0_8px_#3b82f6]"></div>
                            )}
                        </Link>
                    );
                })}
            </div>

            <div className="p-4 border-t border-slate-50 bg-slate-50/50 backdrop-blur-xl relative z-10">
                <button 
                    onClick={logout}
                    className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-all group mb-4"
                >
                    <LogOut className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    {!collapsed && <span className="font-bold text-[13px] tracking-tight">System Sign Out</span>}
                </button>
                
                {!collapsed && user && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-white rounded-3xl border border-slate-100 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow cursor-default"
                    >
                        <div className="w-11 h-11 bg-slate-900 rounded-[1.25rem] flex items-center justify-center text-white font-black text-lg shadow-xl shadow-slate-900/20">
                            {user.name?.charAt(0)}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <div className="flex items-center gap-1.5">
                                <p className="text-[13px] font-black text-slate-900 truncate">{user.name}</p>
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                            </div>
                            <p className="text-[10px] font-black text-slate-400 truncate uppercase tracking-widest leading-none mt-1.5 italic">
                                {user.careerGoal || 'Nexus Core'}
                            </p>
                        </div>
                    </motion.div>
                )}
            </div>
        </aside>
    );
};

export default Sidebar;
