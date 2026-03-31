import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, FileText, Info, Eye } from 'lucide-react';
import { useState } from 'react';

const IntelligenceData = ({ user }) => {
    const [showPreview, setShowPreview] = useState(false);

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col md:flex-row gap-12 mt-10">
            <div className="flex-1">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Detected Skills <Info className="w-3 h-3 text-slate-300 cursor-help" title="Parsed from your source document." />
                </h3>
                <div className="flex flex-wrap gap-2">
                    {user?.skills?.length > 0 ? (
                        user.skills.map(skill => (
                            <span key={skill} className="px-5 py-2.5 bg-slate-900 text-white rounded-2xl text-xs font-bold shadow-lg shadow-slate-900/10 hover:scale-105 transition-transform cursor-default">
                                {skill}
                            </span>
                        ))
                    ) : (
                        <p className="text-sm text-slate-400 font-medium italic">No intelligence metrics detected. Upload resume via Analyzer.</p>
                    )}
                </div>
            </div>

            <div className="flex-1">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-500" /> Intelligence Gaps <Info className="w-3 h-3 text-slate-300 cursor-help" title="Competencies required for your career goal but missing from profile." />
                </h3>
                <div className="flex flex-wrap gap-2">
                    {user?.missingSkills?.length > 0 ? (
                        user.missingSkills.map(skill => (
                            <span key={skill} className="px-5 py-2.5 bg-rose-50 text-rose-600 border border-rose-100 rounded-2xl text-xs font-bold hover:bg-rose-100 transition-colors cursor-default">
                                {skill}
                            </span>
                        ))
                    ) : (
                        <p className="text-sm text-slate-400 font-medium italic">No gaps detected. Ensure target goal is accurately set.</p>
                    )}
                </div>
            </div>

            <button 
                onClick={() => setShowPreview(!showPreview)}
                className="md:w-64 flex flex-col items-center justify-center p-8 bg-slate-950 rounded-3xl text-white relative overflow-hidden group transition-all hover:ring-4 hover:ring-blue-500/20"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16 group-hover:bg-blue-600/20 transition-all"></div>
                {showPreview ? <Eye className="w-12 h-12 text-blue-400 mb-4 animate-pulse" /> : <FileText className="w-12 h-12 text-slate-600 mb-4 group-hover:text-blue-400 transition-colors" />}
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center mb-1">Source Document</p>
                <p className="text-sm font-bold text-white tracking-tight">Intelligence_Source.pdf</p>
                <span className="mt-4 text-[9px] font-bold text-blue-400 uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">Click to Toggle Preview</span>
            </button>

            {showPreview && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-md p-8 md:p-20 flex items-center justify-center">
                    <div className="bg-white w-full max-w-4xl h-full rounded-[2.5rem] p-12 overflow-y-auto relative shadow-2xl">
                        <button onClick={() => setShowPreview(false)} className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 font-bold p-2">CLOSE</button>
                        <div className="max-w-2xl mx-auto font-serif">
                            <h1 className="text-3xl font-bold mb-6 border-b-2 border-slate-200 pb-4">{user.name || 'Professional Candidate'}</h1>
                            <div className="space-y-6 text-slate-700 leading-relaxed">
                                <section>
                                    <h2 className="font-bold text-lg text-slate-900 border-b border-slate-100 mb-2">SUMMARY</h2>
                                    <p>Highly analytical full-stack engineer with expertise in {user.skills?.slice(0, 3).join(', ')}. Proven track record of architecting scalable systems.</p>
                                </section>
                                <section>
                                    <h2 className="font-bold text-lg text-slate-900 border-b border-slate-100 mb-2">TECHNICAL STACK</h2>
                                    <p className="flex flex-wrap gap-2">
                                        {(user.skills || []).map(s => <span key={s}>{s} •</span>)}
                                    </p>
                                </section>
                                <section>
                                    <h2 className="font-bold text-lg text-slate-900 border-b border-slate-100 mb-2">CORE COMPETENCIES</h2>
                                    <ul className="list-disc pl-5">
                                        <li>System Design & Scalability</li>
                                        <li>Distributed Architectures</li>
                                        <li>Intelligence Recalibration</li>
                                    </ul>
                                </section>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </motion.div>
    );
};

export default IntelligenceData;
