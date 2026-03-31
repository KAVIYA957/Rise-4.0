import { motion } from 'framer-motion';
import { Building2, MapPin, Target, Zap, Cpu, TrendingUp, Sparkles, ChevronRight } from 'lucide-react';

const KanbanBoard = ({ applications, updateStatus }) => {
    const statuses = ['Applied', 'Interview', 'Offer', 'Rejected'];
    const getAppsByStatus = (status) => applications.filter(app => app.status === status);

    return (
        <div className="flex overflow-x-auto gap-6 pb-6 snap-x no-scrollbar">
            {statuses.map((status, idx) => (
                <div key={status} className="min-w-[340px] bg-slate-50/50 backdrop-blur-sm rounded-[2.5rem] p-5 border border-slate-200 snap-center shrink-0 flex flex-col h-full min-h-[500px]">
                    <div className="flex items-center justify-between mb-6 px-3">
                        <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${status === 'Offer' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`}></div>
                            <h2 className="font-black text-slate-800 uppercase tracking-tighter text-sm">{status}</h2>
                        </div>
                        <span className="bg-white text-slate-900 text-[10px] font-black px-2.5 py-1 rounded-full shadow-sm border border-slate-100">{getAppsByStatus(status).length}</span>
                    </div>
                    
                    <div className="space-y-5 flex-grow">
                        {getAppsByStatus(status).map((app, appIdx) => (
                            <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                whileHover={{ scale: 1.02, y: -5 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                key={app._id} 
                                className="bg-white p-6 rounded-[2rem] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 cursor-pointer group hover:shadow-[0_20px_50px_-10px_rgba(59,130,246,0.15)] hover:border-blue-200 transition-all relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50/50 rounded-full blur-3xl -mr-12 -mt-12 transition-transform group-hover:scale-150"></div>
                                
                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-3">
                                        <h4 className="font-black text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">{app.job?.title}</h4>
                                        <div className="flex gap-1">
                                            {status === 'Interview' && <div className="p-1 px-2 bg-indigo-50 text-indigo-600 rounded-lg"><Zap className="w-3 h-3 fill-current" /></div>}
                                            {status === 'Offer' && (
                                                <motion.div 
                                                    animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
                                                    transition={{ duration: 2, repeat: Infinity }}
                                                    className="p-1 px-2 bg-emerald-50 text-emerald-600 rounded-lg"
                                                >
                                                    <Sparkles className="w-3 h-3 fill-current" />
                                                </motion.div>
                                            )}
                                        </div>
                                    </div>
                                    
                                    <p className="text-xs font-bold text-slate-400 flex items-center gap-1.5 mb-4 italic">
                                        <Building2 className="w-3.5 h-3.5 text-slate-300" /> {app.job?.company}
                                    </p>
                                    
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {(app.job?.skillsRequired || []).slice(0, 3).map((skill, si) => (
                                            <span key={si} className="text-[9px] font-black uppercase tracking-widest px-2 py-1 bg-slate-50 text-slate-500 rounded-lg border border-slate-100 group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:border-blue-100 transition-colors">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                    
                                    <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between items-center">
                                        <div className="flex items-center gap-1.5 grayscale group-hover:grayscale-0 transition-all">
                                            <div className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[8px] font-black text-slate-500">K</div>
                                            <span className="text-[10px] font-bold text-slate-400">Assigned: AI Sync</span>
                                        </div>
                                        
                                        {status !== 'Offer' && status !== 'Rejected' && (
                                            <button 
                                                onClick={(e) => { e.stopPropagation(); updateStatus(app._id, status); }}
                                                className="bg-slate-900 text-white px-4 py-2 rounded-xl text-[10px] font-black hover:bg-blue-600 transition-all flex items-center gap-1.5 shadow-xl shadow-slate-900/10 active:scale-95"
                                            >
                                                Advance <ChevronRight className="w-3 h-3" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                        {getAppsByStatus(status).length === 0 && (
                            <div className="border-2 border-dashed border-slate-200 rounded-[2.5rem] p-12 text-center flex flex-col items-center justify-center bg-white/30 backdrop-blur-xl group h-full min-h-[300px]">
                                <motion.div 
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity }}
                                    className="w-16 h-16 rounded-[1.5rem] bg-white flex items-center justify-center text-slate-400 mb-6 shadow-xl shadow-slate-200/50 group-hover:scale-110 transition-transform duration-500 border border-slate-100"
                                >
                                    {status === 'Applied' && <Target className="w-8 h-8 text-blue-500/30" />}
                                    {status === 'Interview' && <Zap className="w-8 h-8 text-indigo-500/30" />}
                                    {status === 'Offer' && <Cpu className="w-8 h-8 text-emerald-500/30" />}
                                    {status === 'Rejected' && <TrendingUp className="w-8 h-8 text-slate-500/30" />}
                                </motion.div>
                                <h4 className="text-[10px] font-black text-slate-800 uppercase tracking-[0.2em] mb-3">
                                    {status === 'Applied' && "Vector Sync Ready"}
                                    {status === 'Interview' && "Node Discovery"}
                                    {status === 'Offer' && "Saturation Point"}
                                    {status === 'Rejected' && "Calibration Clear"}
                                </h4>
                                <p className="text-[10px] text-slate-400 font-bold leading-relaxed max-w-[180px] mx-auto italic">
                                    {status === 'Applied' && "Initialize your focus by applying to new technical nodes."}
                                    {status === 'Interview' && "Prepare your technical lexicon for upcoming invitations."}
                                    {status === 'Offer' && "Your career DNA is reaching a global saturation threshold."}
                                    {status === 'Rejected' && "Zero failures detected. Maintain high-density projects."}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default KanbanBoard;
