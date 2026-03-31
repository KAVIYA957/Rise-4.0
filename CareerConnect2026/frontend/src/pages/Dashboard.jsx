import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Activity, Zap, BrainCircuit, LayoutDashboard, ChevronRight } from 'lucide-react';
import BackButton from '../components/BackButton';
import MetricsGrid from '../components/dashboard/MetricsGrid';
import KanbanBoard from '../components/dashboard/KanbanBoard';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MarketPulse = () => {
    const pulseItems = [
        "Intelligence Update: Market demand for TypeScript normalized at 92%.",
        "Economic Sync: 5 new technical vectors detected in your sector.",
        "Calibrating: Career DNA stability remains high at current growth rate.",
        "Vector Insight: Cloud architecture proficiencies are trending +12.4%.",
        "Neural Alert: React ecosystem accounts for 38% of open roles this quarter.",
    ];
    
    return (
        <div className="bg-slate-950 border-y border-slate-800 py-3 overflow-hidden whitespace-nowrap mb-10 -mx-4 relative">
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none"></div>
            <motion.div 
                animate={{ x: [0, -1500] }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="flex items-center gap-12 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] pl-[100%]"
            >
                {pulseItems.concat(pulseItems).map((text, i) => (
                    <span key={i} className="flex items-center gap-3 flex-shrink-0">
                        <Zap className="w-3 h-3 text-blue-500 fill-current flex-shrink-0" />
                        <span className="text-slate-400">{text}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-700 mx-2 flex-shrink-0"></span>
                    </span>
                ))}
            </motion.div>
        </div>
    );
};

const DashboardSkeleton = () => (
    <div className="container mx-auto px-4 py-8 max-w-7xl min-h-screen">
        <div className="h-8 w-32 bg-slate-200 rounded-2xl animate-pulse mb-8"></div>
        <div className="h-48 bg-slate-900 rounded-[3rem] animate-pulse mb-6 opacity-50"></div>
        <div className="h-4 bg-slate-200 rounded-full animate-pulse mb-8 w-full"></div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[...Array(4)].map((_, i) => (
                <div key={i} className="h-36 bg-slate-100 rounded-[2rem] animate-pulse"></div>
            ))}
        </div>
        <div className="h-6 bg-slate-200 rounded-full animate-pulse mb-6 w-64"></div>
        <div className="grid grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
                <div key={i} className="h-56 bg-slate-100 rounded-[2rem] animate-pulse"></div>
            ))}
        </div>
    </div>
);

const Dashboard = () => {
    const { api, user } = useContext(AuthContext);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchApps = async () => {
        try {
            const res = await api.get('/applications');
            setApplications(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApps();
    }, [api]);

    const updateStatus = async (appId, currentStatus) => {
        const nextMap = { 'Applied': 'Interview', 'Interview': 'Offer' };
        const nextStatus = nextMap[currentStatus];
        if (!nextStatus) return;

        try {
            await api.put(`/applications/${appId}`, { status: nextStatus });
            if (nextStatus === 'Offer') {
                confetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ['#3b82f6', '#10b981', '#ffffff']
                });
            }
            await fetchApps();
        } catch (err) {
            console.error("Failed to update status");
        }
    };

    if (loading) return <DashboardSkeleton />;

    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl min-h-screen font-sans">
            <BackButton fallback="/home" label="Back to Home" />
            
            {/* Hero Header */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-blue-950 rounded-[3.5rem] p-8 md:p-14 mt-8 mb-0 relative overflow-hidden border border-blue-800 shadow-2xl"
            >
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/8 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-600/5 rounded-full blur-[100px] -ml-40 -mb-40 pointer-events-none"></div>

                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                                <span className="text-[10px] font-black text-blue-300 uppercase tracking-[0.3em]">Nexus Sync Active</span>
                            </div>
                        </div>
                        <p className="text-slate-500 font-mono text-xs tracking-widest uppercase mb-2">{greeting},</p>
                        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-none mb-3">
                            {user?.name?.split(' ')[0] || 'Professional'}.
                        </h1>
                        <p className="text-slate-400 font-medium max-w-md">Your career intelligence is synchronized. Track, analyze, and optimize your professional trajectory.</p>
                    </div>

                    <div className="flex items-center gap-4 flex-shrink-0">
                        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-6 text-center min-w-[100px]">
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Applications</p>
                            <p className="text-4xl font-black text-white">{applications.length}</p>
                        </div>
                        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-6 text-center min-w-[100px]">
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">DNA Score</p>
                            <p className="text-4xl font-black text-blue-400">{user?.careerScore || 0}</p>
                        </div>
                    </div>
                </div>

                {/* Quick Nav */}
                <div className="relative z-10 flex flex-wrap gap-3 mt-10 pt-8 border-t border-slate-800">
                    {[
                        { label: 'Resume Analyzer', path: '/analyzer', color: 'hover:border-blue-500/40 hover:bg-blue-500/5' },
                        { label: 'Skill Insights', path: '/insights', color: 'hover:border-indigo-500/40 hover:bg-indigo-500/5' },
                        { label: 'Practice Interview', path: '/practice', color: 'hover:border-purple-500/40 hover:bg-purple-500/5' },
                        { label: 'Career Map', path: '/career-map', color: 'hover:border-emerald-500/40 hover:bg-emerald-500/5' },
                        { label: 'Explore Jobs', path: '/jobs', color: 'hover:border-amber-500/40 hover:bg-amber-500/5' },
                    ].map((item) => (
                        <Link 
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10 rounded-2xl text-xs font-black text-slate-400 uppercase tracking-widest transition-all ${item.color} hover:text-white group`}
                        >
                            {item.label}
                            <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                    ))}
                </div>
            </motion.div>

            <MarketPulse />

            {/* Feature Module: Metrics */}
            <MetricsGrid user={user} applications={applications} />

            {/* Feature Module: Kanban */}
            <div className="flex items-center justify-between mb-6 mt-10">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-900 text-white rounded-2xl flex items-center justify-center">
                        <LayoutDashboard className="w-5 h-5" />
                    </div>
                    Application Pipeline
                </h3>
                <Link to="/jobs" className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline flex items-center gap-1">
                    Browse Opportunities <ChevronRight className="w-3 h-3" />
                </Link>
            </div>
            <KanbanBoard applications={applications} updateStatus={updateStatus} />
        </div>
    );
};

export default Dashboard;
