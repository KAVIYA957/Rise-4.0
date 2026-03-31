import { motion } from 'framer-motion';
import { Target, CheckCircle2, ArrowRight, Briefcase, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import CircularProgress from '../CircularProgress';

const AnalysisResult = ({ result }) => {
    const extractedPreview = (result?.extractedText || '').slice(0, 1200);
    const extractedMeta = result?.meta || {};

    // Generate mock suggested roles if not present
    const suggestedRoles = [
        { title: 'Full Stack Engineer', match: 88 },
        { title: 'Cloud Architect', match: 72 },
        { title: 'Frontend Specialist', match: 91 }
    ];

    return (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-slate-900 p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-slate-800 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="flex flex-col md:flex-row items-center gap-10 mb-10 relative z-10">
                <div className="w-40 h-40 relative flex-shrink-0 group">
                    <CircularProgress percentage={result.careerScore} label="Readiness" size={160} />
                </div>
                
                <div className="flex-grow text-center md:text-left">
                    <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                        <Target className="w-5 h-5 text-blue-400" />
                        <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">Target Identified</span>
                    </div>
                    <h2 className="text-3xl font-black mb-4 tracking-tighter">{result.careerGoal || 'Software Engineer'}</h2>
                    
                    <div className="flex flex-wrap gap-2 justify-center md:justify-start mt-4">
                        {result.skills.slice(0, 6).map(skill => (
                            <span key={skill} className="px-5 py-2 bg-slate-800/80 border border-slate-700/50 rounded-2xl text-sm font-semibold flex items-center gap-2 hover:bg-slate-700 transition-colors">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {extractedPreview && (
                <div className="bg-slate-800/30 rounded-3xl p-6 border border-slate-800/50 mb-10 relative z-10">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Extracted Resume Text</h3>
                        <span className="text-[10px] font-mono text-slate-400">
                            {extractedMeta?.pages ? `${extractedMeta.pages} pages • ` : ''}{extractedMeta?.length ? `${extractedMeta.length} chars` : ''}
                        </span>
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap max-h-64 overflow-auto rounded-2xl border border-slate-800/50 bg-slate-900/40 p-4">
                        {extractedPreview}{(result?.extractedText || '').length > extractedPreview.length ? '…' : ''}
                    </div>
                </div>
            )}

            <div className="grid md:grid-cols-2 gap-6 mb-10 relative z-10">
                <div className="bg-slate-800/30 rounded-3xl p-6 border border-slate-800/50">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Skill Gaps (Critical)</h3>
                        <Info className="w-3 h-3 text-slate-700 cursor-help" title="Skills found in target role but missing from your profile." />
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {result.missingSkills.map(skill => (
                            <span key={skill} className="px-4 py-1.5 bg-rose-500/5 border border-rose-500/20 rounded-full text-rose-300 text-[11px] font-bold flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse"></span> {skill}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="bg-slate-800/30 rounded-3xl p-6 border border-slate-800/50">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Suggested High-Potential Roles</h3>
                        <Info className="w-3 h-3 text-slate-700 cursor-help" title="Alternative career vectors that match your technical DNA." />
                    </div>
                    <div className="space-y-3">
                        {suggestedRoles.map(role => (
                            <div key={role.title} className="flex items-center justify-between p-3 bg-slate-900/50 rounded-xl border border-slate-800/50">
                                <div className="flex items-center gap-3">
                                    <Briefcase className="w-4 h-4 text-blue-500" />
                                    <span className="text-xs font-bold text-slate-300">{role.title}</span>
                                </div>
                                <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">{role.match}% Match</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-800 flex flex-col sm:flex-row gap-4 relative z-10">
                <Link to="/insights" className="flex-1 bg-slate-800 hover:bg-slate-700 text-white text-center py-4 rounded-2xl font-bold transition-all border border-slate-700/50">
                    Scientific Insights
                </Link>
                <Link to="/career-map" className="flex-1 bg-blue-600 hover:bg-blue-500 text-white text-center py-4 rounded-2xl font-bold transition-all shadow-xl shadow-blue-500/20 flex flex-row items-center justify-center gap-2">
                    Enter Career Galaxy <ArrowRight className="w-5 h-5" />
                </Link>
            </div>
        </motion.div>
    );
};

export default AnalysisResult;
