import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    CheckCircle2, 
    Clock, 
    Calendar, 
    Building2, 
    MapPin, 
    DollarSign, 
    ArrowRight, 
    Target,
    Zap,
    Cpu,
    ArrowLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';
import BackButton from '../components/BackButton';

const ApplicationTracking = () => {
    const { status } = useParams();
    const { api } = useContext(AuthContext);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    const statusConfig = {
        applied: { title: 'Applied Vectors', icon: <Clock className="w-6 h-6" />, color: 'blue' },
        interview: { title: 'Interview Calibrations', icon: <Calendar className="w-6 h-6" />, color: 'indigo' },
        offer: { title: 'Final Offers / Success', icon: <CheckCircle2 className="w-6 h-6" />, color: 'emerald' },
        rejected: { title: 'Rejected Vectors', icon: <Target className="w-6 h-6" />, color: 'rose' }
    };

    const config = statusConfig[status?.toLowerCase()] || statusConfig.applied;

    useEffect(() => {
        const fetchApps = async () => {
            setLoading(true);
            try {
                const res = await api.get('/applications');
                // Filter by status on frontend for high-fidelity interactive feel
                const filtered = res.data.filter(app => 
                    app.status.toLowerCase() === status?.toLowerCase()
                );
                setApplications(filtered);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchApps();
    }, [api, status]);

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl min-h-screen">
            <BackButton fallback="/dashboard" label="Return to Neural Dashboard" />
            
            <div className="mt-8 mb-12 relative overflow-hidden bg-slate-950 p-10 lg:p-16 rounded-[4rem] border border-slate-800 shadow-2xl">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] -mr-48 -mt-48 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/5 rounded-full blur-[80px] -ml-32 -mb-32 pointer-events-none"></div>

                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
                    <div className="flex items-center gap-6">
                        <div className={`p-5 rounded-[2.5rem] bg-${config.color}-500/10 text-${config.color}-400 border border-${config.color}-500/20 backdrop-blur-xl shadow-2xl`}>
                            {config.icon}
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.4em] font-mono mb-2">Nexus Tracking System</p>
                            <h1 className="text-4xl lg:text-5xl font-black text-white tracking-tighter leading-none mb-2">{config.title}</h1>
                            <p className="text-slate-400 font-medium max-w-md">Synchronizing and monitoring your active professional vectors within the {status} phase.</p>
                        </div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-3xl px-10 py-8 rounded-[3rem] border border-white/10 shadow-2xl flex items-center gap-10">
                        <div className="text-center">
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Active Vectors</p>
                            <p className="text-4xl font-black text-white leading-none tracking-tighter">{applications.length}</p>
                        </div>
                        <div className="w-px h-12 bg-white/10"></div>
                        <div className="text-center">
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Phase Mode</p>
                            <div className="flex items-center gap-2 justify-center">
                                <div className={`w-2 h-2 rounded-full bg-${config.color}-500 animate-pulse shadow-[0_0_8px_#3b82f6]`}></div>
                                <p className="text-sm font-black text-slate-200 uppercase tracking-widest leading-none">{status}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="h-80 bg-slate-900/40 animate-pulse rounded-[3rem] border border-slate-800"></div>
                    ))}
                </div>
            ) : applications.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {applications.map((app, idx) => (
                        <motion.div 
                            key={app._id}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="bg-white rounded-[3rem] p-10 shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden group hover:border-blue-400/30 transition-all hover:-translate-y-2"
                        >
                             <div className={`absolute top-0 right-0 w-32 h-32 bg-${config.color}-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150`}></div>
                            
                            <div className="relative z-10">
                                <div className="flex items-center gap-2 mb-8">
                                    <div className="px-4 py-1.5 bg-slate-100 rounded-full text-[10px] font-black uppercase text-slate-500 tracking-widest border border-slate-200">
                                        Vector {app._id.slice(-6).toUpperCase()}
                                    </div>
                                </div>

                                <h3 className="text-2xl font-black text-slate-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors tracking-tight">
                                    {app.job?.title}
                                </h3>
                                <div className="flex items-center gap-2.5 text-slate-500 font-bold text-sm mb-8">
                                    <div className="w-8 h-8 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors">
                                        <Building2 className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                                    </div>
                                    {app.job?.company}
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    <div className="p-4 bg-slate-50 rounded-3xl border border-slate-100">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Location</p>
                                        <p className="text-xs font-bold text-slate-800 truncate">{app.job?.location || 'Remote'}</p>
                                    </div>
                                    <div className="p-4 bg-slate-50 rounded-3xl border border-slate-100">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Match Index</p>
                                        <p className="text-xs font-bold text-blue-600 font-mono tracking-tighter">{app.job?.matchScore || 85}%</p>
                                    </div>
                                </div>

                                <Link 
                                    to={`/jobs/${app.job?._id}`}
                                    className="w-full flex items-center justify-between px-8 py-5 bg-slate-950 text-white rounded-3xl font-black text-xs uppercase tracking-widest group-hover:bg-blue-600 transition-all shadow-2xl shadow-slate-950/10 group-hover:shadow-blue-500/20"
                                >
                                    Access Intelligence
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            ) : (
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-32 bg-white rounded-[4rem] border border-slate-100 shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(59,130,246,0.05),transparent_70%)] pointer-events-none"></div>
                    
                    <div className="w-32 h-32 bg-slate-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 text-slate-200 border border-slate-100 relative z-10 group overflow-hidden">
                        <Cpu className="w-14 h-14 group-hover:scale-110 transition-transform duration-700 text-slate-300" />
                        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-shimmer"></div>
                    </div>
                    
                    <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter">No Active Projections.</h2>
                    <p className="text-slate-500 max-w-sm mx-auto mb-12 font-medium leading-relaxed">
                        The intelligence network has not detected any professional trajectories in the <span className="font-black text-slate-900 uppercase tracking-widest text-[10px]">{status}</span> phase yet.
                    </p>
                    
                    <Link to="/jobs" className="inline-flex items-center gap-3 px-10 py-5 bg-slate-900 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-2xl shadow-slate-950/20 hover:bg-blue-600 hover:scale-105 active:scale-95 transition-all group">
                         Initiate Career Search <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>
            )}
        </div>
    );
};

export default ApplicationTracking;
