import { motion } from 'framer-motion';
import { Target, MessageSquare, ShieldCheck, Activity, Zap } from 'lucide-react';

const InteractionEngine = ({ 
    currentQuestion, 
    answer, 
    setAnswer, 
    handleEvaluate, 
    loading, 
    evalResult, 
    nextQuestion, 
    setMode 
}) => {
    return (
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-[32px] shadow-2xl shadow-blue-500/5 border border-slate-100 p-8 md:p-12">
            <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-3">
                    <div className="bg-blue-600 text-white p-2 rounded-xl">
                        <MessageSquare className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-slate-800 tracking-tight">Active Simulation</span>
                </div>
                <button onClick={() => setMode('selector')} className="text-slate-400 hover:text-slate-600 font-bold text-xs uppercase tracking-widest">Terminate Engine</button>
            </div>

            <div className="mb-10">
                <h2 className="text-2xl font-black text-slate-900 mb-4">{currentQuestion.text}</h2>
                <div className="flex gap-4">
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100 flex items-center gap-1">
                        <Activity className="w-3 h-3" /> Technical
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full border border-slate-100">Medium</span>
                </div>
            </div>

            <textarea 
                className="w-full h-48 bg-slate-50 border-2 border-slate-100 rounded-3xl p-6 md:p-8 text-slate-800 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-lg font-medium leading-relaxed mb-6"
                placeholder="Type your technical response..."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                disabled={loading || evalResult}
            />

            {!evalResult ? (
                <button 
                    onClick={handleEvaluate}
                    disabled={!answer.trim() || loading}
                    className="w-full bg-slate-900 text-white font-black py-5 rounded-[2rem] hover:bg-blue-600 hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-slate-900/20 disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed flex items-center justify-center gap-3 text-sm uppercase tracking-widest group"
                >
                    {loading ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            Analyzing Technical Vector...
                        </>
                    ) : (
                        <>
                            Evaluate Vector (Send)
                            <Zap className="w-4 h-4 text-blue-400 group-hover:text-white transition-colors" />
                        </>
                    )}
                </button>
            ) : (
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-slate-900 border border-slate-800 p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none group-hover:scale-150 transition-transform duration-1000"></div>
                    
                    <div className="flex flex-col md:flex-row items-center gap-10 mb-10 relative z-10">
                        <div className="w-40 h-40 flex-shrink-0 relative">
                            <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-2xl animate-pulse"></div>
                            <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-6 bg-slate-800/80 backdrop-blur-xl rounded-full border border-blue-500/30">
                                <span className="text-4xl font-black text-blue-400 font-mono tracking-tighter">{evalResult.confidenceScore || 0}%</span>
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Confidence</span>
                            </div>
                        </div>
                        
                        <div className="flex-grow text-center md:text-left">
                            <div className="flex items-center gap-3 justify-center md:justify-start mb-4">
                                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                                <h3 className="text-sm font-black text-slate-300 uppercase tracking-widest font-mono">Neural Calibration Complete</h3>
                            </div>
                            <div className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700/50 transition-colors hover:bg-slate-800/70">
                                <p className="text-slate-300 leading-relaxed font-medium italic">"{evalResult.feedback}"</p>
                            </div>
                        </div>
                    </div>
                    
                    <button 
                        onClick={nextQuestion}
                        className="w-full relative z-10 bg-white text-slate-950 font-black py-5 rounded-2xl hover:bg-blue-600 hover:text-white hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 text-sm uppercase tracking-widest shadow-xl shadow-white/5"
                    >
                        Sync Next Calibration Node
                        <Target className="w-5 h-5" />
                    </button>
                    
                    <div className="mt-8 pt-8 border-t border-slate-800 flex justify-center relative z-10">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2">
                             <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
                             Vector Synergy: Optimal
                        </p>
                    </div>
                </motion.div>
            )}
        </motion.div>
    );
};

export default InteractionEngine;
