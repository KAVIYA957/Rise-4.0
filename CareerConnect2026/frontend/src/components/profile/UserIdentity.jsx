import { motion } from 'framer-motion';
import { Target, User, ShieldCheck, Mail } from 'lucide-react';

const UserIdentity = ({ name, setName, careerGoal, setCareerGoal, handleSave, loading, success }) => {
    return (
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-50/50 rounded-full blur-3xl pointer-events-none -mr-24 -mt-24"></div>
            
            <div className="flex flex-col md:flex-row gap-10">
                <div className="flex-shrink-0">
                    <div className="w-32 h-32 bg-slate-900 rounded-3xl flex items-center justify-center text-white relative group">
                        <User className="w-12 h-12" />
                        <div className="absolute inset-0 bg-blue-600/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                </div>

                <div className="flex-grow">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-blue-500" /> Identity Vectors
                    </h3>
                    
                    <form onSubmit={handleSave} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 pl-1">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input 
                                        type="text" 
                                        className="w-full pl-12 pr-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-bold text-slate-700 bg-slate-50/50"
                                        value={name} onChange={e => setName(e.target.value)} required 
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 pl-1">Target Engine Optimization</label>
                                <div className="relative">
                                    <Target className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <select 
                                        className="w-full pl-12 pr-5 py-4 rounded-2xl border border-slate-200 appearance-none focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-bold text-slate-700 bg-slate-50/50"
                                        value={careerGoal} onChange={e => setCareerGoal(e.target.value)}
                                    >
                                        <option value="Software Engineer">Software Engineer</option>
                                        <option value="Frontend Developer">Frontend Developer</option>
                                        <option value="Backend Developer">Backend Developer</option>
                                        <option value="Full Stack Developer">Full Stack Developer</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-4">
                            <button 
                                type="submit" 
                                disabled={loading}
                                className="bg-slate-900 text-white font-bold px-10 py-4 rounded-2xl hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 flex items-center gap-2"
                            >
                                {loading ? 'Syncing Profile...' : 'Sync Identity'}
                            </button>
                            {success && (
                                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-emerald-500 font-bold text-sm bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100">
                                    Profile Synced Successfully
                                </motion.span>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </motion.div>
    );
};

export default UserIdentity;
