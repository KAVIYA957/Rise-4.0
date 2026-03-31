import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
    MapPin, 
    DollarSign, 
    Building, 
    AlertCircle, 
    CheckCircle2, 
    Zap, 
    Target, 
    ShieldCheck, 
    ArrowRight,
    Cpu,
    Info,
    TrendingUp,
    HeartHandshake
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BackButton from '../components/BackButton';
import CircularProgress from '../components/CircularProgress';

const JobDetails = () => {
    const { id } = useParams();
    const { api, user } = useContext(AuthContext);
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [msg, setMsg] = useState('');

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await api.get(`/jobs/${id}`);
                setJob(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id, api]);

    const handleApply = async () => {
        if (!user) {
            setMsg('System Alert: Authentication required for trajectory initiation.');
            return;
        }
        setApplying(true);
        try {
            await api.post('/applications', { jobId: id });
            setMsg('Success: Neural trajectory established. Application synced.');
        } catch (err) {
            setMsg(err.response?.data?.msg || 'Error: Vector synchronization failed.');
        } finally {
            setApplying(false);
        }
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mb-4"></div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Calibrating Job Vector...</p>
        </div>
    );

    if (!job) return (
        <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-slate-50">
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-16 rounded-[4rem] border border-slate-100 shadow-2xl max-w-lg relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(244,63,94,0.05),transparent_70%)] pointer-events-none"></div>
                
                <div className="w-24 h-24 bg-rose-50 text-rose-500 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-rose-100 shadow-lg shadow-rose-500/5">
                    <AlertCircle className="w-12 h-12" />
                </div>
                
                <h1 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter leading-none">Vector Not Found</h1>
                <p className="text-slate-500 font-medium leading-relaxed mb-10">
                    The intelligence engine could not locate the requested professional opportunity. The node may have been decommissioned or the identifier is invalid.
                </p>
                
                <Link to="/jobs" className="inline-flex items-center gap-3 px-10 py-5 bg-slate-900 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-2xl shadow-slate-950/20 hover:bg-blue-600 hover:scale-105 transition-all">
                     Return to Market Board <ArrowRight className="w-5 h-5" />
                </Link>
            </motion.div>
        </div>
    );

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl min-h-screen font-sans">
            <BackButton fallback="/jobs" label="Return to Market Board" />
            
            {/* Header Hero Section */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-950 rounded-[3.5rem] p-8 md:p-16 text-white relative overflow-hidden mb-12 shadow-2xl mt-8 border border-slate-800"
            >
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/5 rounded-full blur-[100px] -ml-48 -mb-48 pointer-events-none"></div>
                
                <div className="relative z-10">
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
                        <div className="flex-grow max-w-3xl">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8">
                                <Zap className="w-4 h-4 text-blue-400" />
                                <span className="text-[10px] font-black text-blue-300 uppercase tracking-widest">Active Opportunity Vector</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter leading-none">{job.title}</h1>
                            <div className="flex flex-wrap items-center gap-8 text-slate-400 font-bold text-base">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-10 h-10 bg-white/5 rounded-2xl flex items-center justify-center text-white border border-white/10">
                                        <Building className="w-5 h-5" />
                                    </div>
                                    <span className="text-slate-100">{job.company}</span>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <div className="w-10 h-10 bg-white/5 rounded-2xl flex items-center justify-center text-white border border-white/10">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <span className="text-slate-100">{job.location || 'Remote Node'}</span>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <div className="w-10 h-10 bg-white/5 rounded-2xl flex items-center justify-center text-white border border-white/10">
                                        <DollarSign className="w-5 h-5" />
                                    </div>
                                    <span className="text-slate-100">{job.salary || 'Vector Competitive'}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center bg-white/5 backdrop-blur-3xl rounded-[2.5rem] p-10 border border-white/10 shadow-2xl">
                            <div className="mb-4">
                                <CircularProgress percentage={job.matchScore || 0} size={140} dark={true} label="Match" />
                            </div>
                            <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1 italic">Intelligence Verdict</p>
                            <p className="text-sm font-bold text-slate-300">Target Aligned</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Main Content Bifold */}
            <div className="grid lg:grid-cols-3 gap-12">
                
                {/* Left Column: Details */}
                <div className="lg:col-span-2 space-y-12">
                    
                    {/* Responsibilities */}
                    <section className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-sm">
                                <Target className="w-6 h-6" />
                            </div>
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight">The Mission</h2>
                        </div>
                        <ul className="space-y-6">
                            {(job.responsibilities && job.responsibilities.length > 0 ? job.responsibilities : [job.description]).map((item, idx) => (
                                <li key={idx} className="flex gap-4 group">
                                    <div className="w-6 h-6 rounded-full bg-slate-50 border border-slate-100 flex-shrink-0 flex items-center justify-center mt-1 group-hover:bg-blue-600 group-hover:border-blue-600 transition-colors">
                                        <div className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-white"></div>
                                    </div>
                                    <p className="text-slate-600 font-medium leading-relaxed group-hover:text-slate-900 transition-colors">{item}</p>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Skill Analysis */}
                    <section className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shadow-sm">
                                <Cpu className="w-6 h-6" />
                            </div>
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Technical Ecosystem</h2>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Mastery Requirements
                                </h3>
                                <div className="flex flex-wrap gap-2.5">
                                    {job.skillsRequired.map((skill, idx) => {
                                        const isMissing = job.missingSkills?.includes(skill);
                                        return (
                                            <span 
                                                key={idx} 
                                                className={`px-5 py-2.5 rounded-xl text-sm font-bold border transition-transform hover:scale-105 ${
                                                    isMissing 
                                                    ? 'bg-rose-50 text-rose-700 border-rose-100 line-through opacity-60' 
                                                    : 'bg-emerald-50 text-emerald-700 border-emerald-100'
                                                }`}
                                            >
                                                {skill}
                                            </span>
                                        );
                                    })}
                                </div>
                            </div>
                            
                            {job.missingSkills && job.missingSkills.length > 0 && (
                                <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
                                    <h3 className="text-xs font-black text-rose-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <AlertCircle className="w-4 h-4" /> Vector Calibration Gaps
                                    </h3>
                                    <p className="text-sm font-medium text-slate-500 leading-relaxed mb-6">
                                        Our intelligence engine detected {job.missingSkills.length} critical gaps in your alignment. These should be addressed post-application.
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {job.missingSkills.map((skill, idx) => (
                                            <span key={idx} className="px-3 py-1 bg-white text-rose-600 border border-rose-100 text-[10px] font-black rounded-lg uppercase tracking-wider">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Culture & Benefits */}
                    <section className="bg-slate-950 rounded-[3rem] p-10 md:p-14 text-white relative overflow-hidden shadow-2xl border border-slate-800">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] -mr-40 -mt-40 pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/5 rounded-full blur-[80px] -ml-32 -mb-32 pointer-events-none"></div>
                        
                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-800">
                                <div className="w-12 h-12 bg-blue-500/10 text-blue-400 rounded-2xl flex items-center justify-center border border-blue-500/20">
                                    <HeartHandshake className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] mb-1">Company Culture</p>
                                    <h2 className="text-2xl font-black text-white tracking-tight">Environmental Ops</h2>
                                </div>
                            </div>
                            
                            <blockquote className="text-slate-300 font-medium leading-relaxed italic mb-10 border-l-2 border-blue-500/50 pl-6">
                                "{job.companyCulture || 'We are building the next generation of intelligent systems in a decentralized, remote-first environment focused on innovation and growth.'}"
                            </blockquote>
                            
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                {(job.benefits || ['Premium Health', 'Equity Options', 'Learning Fund', 'Remote Focus', 'Flexible PTO', 'Stock Grants']).map((benefit, idx) => (
                                    <div key={idx} className="flex items-center gap-3 bg-white/5 hover:bg-white/10 p-4 rounded-2xl border border-white/10 transition-colors group">
                                        <div className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0 group-hover:shadow-[0_0_8px_#60a5fa]"></div>
                                        <span className="text-xs font-black text-slate-300 uppercase tracking-wider group-hover:text-white transition-colors">{benefit}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                </div>

                {/* Right Column: Sidebar Actions */}
                <div className="space-y-8">
                    <div className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-slate-200/50 border border-slate-100 sticky top-32">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-8 flex items-center gap-2">
                           <ShieldCheck className="w-4 h-4 text-emerald-500" /> Execution Terminal
                        </h3>
                        
                        <div className="space-y-6 mb-10">
                            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Compensation Tier</p>
                                <p className="text-2xl font-black text-slate-900 leading-none">{job.salary || '$Confidential'}</p>
                            </div>
                            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Career Outlook</p>
                                <div className="flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5 text-emerald-500" />
                                    <p className="text-lg font-black text-slate-900 leading-none">High-Growth</p>
                                </div>
                            </div>
                        </div>

                        <AnimatePresence mode="wait">
                            {msg && (
                                <motion.div 
                                    initial={{ opacity: 0, height: 0 }} 
                                    animate={{ opacity: 1, height: 'auto' }} 
                                    exit={{ opacity: 0, height: 0 }}
                                    className={`mb-8 p-6 rounded-3xl flex flex-col gap-2 font-bold text-sm ${msg.includes('Success') ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-rose-50 text-rose-700 border border-rose-100'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <Info className="w-5 h-5" />
                                        System Notification
                                    </div>
                                    <p className="font-medium opacity-80">{msg}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button 
                            onClick={handleApply}
                            disabled={applying}
                            className="w-full flex items-center justify-between px-10 py-6 bg-slate-900 text-white rounded-3xl font-black text-base hover:bg-blue-600 hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-slate-900/20 disabled:opacity-50 disabled:grayscale group h-20"
                        >
                            {applying ? (
                                <span className="flex items-center gap-3 mx-auto">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Syncing Trajectory...
                                </span>
                            ) : (
                                <>
                                    Establish Link
                                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                        
                        <p className="mt-6 text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Neural Encryption Active</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default JobDetails;
