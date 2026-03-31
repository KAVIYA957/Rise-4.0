import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import BackButton from '../components/BackButton';
import ScenarioSelector from '../components/practice/ScenarioSelector';
import InteractionEngine from '../components/practice/InteractionEngine';
import { interviewScenarios as scenarios } from '../utils/interviewData';
import { Trophy, ArrowRight, RotateCcw, BrainCircuit, Zap, Target, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

// Replaces the jarring alert() with a premium completion modal
const CompletionModal = ({ onRestart }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
    >
        <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            className="bg-white rounded-[3rem] p-10 md:p-14 max-w-lg w-full text-center shadow-2xl relative overflow-hidden"
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(234,179,8,0.05),transparent_60%)] pointer-events-none"></div>
            
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="w-24 h-24 bg-amber-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-amber-100 shadow-xl shadow-amber-500/10"
            >
                <Trophy className="w-12 h-12 text-amber-500" />
            </motion.div>

            <h2 className="text-3xl font-black text-slate-900 tracking-tighter mb-3">Simulation Complete.</h2>
            <p className="text-slate-500 font-medium leading-relaxed mb-2">
                Excellent performance. Your confidence vectors have been recorded and synced to your Career DNA profile.
            </p>
            <div className="flex items-center justify-center gap-2 mb-10">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-black text-emerald-600 uppercase tracking-widest">Score Synced to Career Profile</span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-10">
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                    <p className="text-lg font-black text-slate-900">Calibrated</p>
                </div>
                <div className="p-5 bg-blue-50 rounded-2xl border border-blue-100">
                    <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Readiness</p>
                    <p className="text-lg font-black text-blue-600">High Signal</p>
                </div>
            </div>

            <div className="flex flex-col gap-3">
                <button
                    onClick={onRestart}
                    className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl"
                >
                    <RotateCcw className="w-4 h-4" /> Run Another Simulation
                </button>
                <Link
                    to="/insights"
                    className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-slate-50 border border-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all"
                >
                    View Intelligence Profile <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </motion.div>
    </motion.div>
);

const InterviewSimulator = () => {
    const { api } = useContext(AuthContext);
    const [mode, setMode] = useState('selector');
    const [currentScenario, setCurrentScenario] = useState(null);
    const [questionIndex, setQuestionIndex] = useState(0);
    const [answer, setAnswer] = useState('');
    const [loading, setLoading] = useState(false);
    const [evalResult, setEvalResult] = useState(null);
    const [showCompletion, setShowCompletion] = useState(false);

    const handleEvaluate = async () => {
        if (!answer.trim()) return;
        setLoading(true);
        try {
            const scenario = scenarios.find(s => s.id === currentScenario.id);
            const question = scenario?.questions[questionIndex];
            if (!question) throw new Error("Question vector not found");

            const res = await api.post('/interview/evaluate', {
                answer,
                expectedKeywords: question.keywords
            });
            setEvalResult(res.data);
        } catch (err) {
            console.error(err);
            setEvalResult({
                confidenceScore: 40,
                feedback: "Neural calibration failed. Check your network or context vectors.",
                keywordMatch: 0
            });
        } finally {
            setLoading(false);
        }
    };

    const nextQuestion = () => {
        if (questionIndex < currentScenario.questions.length - 1) {
            setQuestionIndex(v => v + 1);
            setAnswer('');
            setEvalResult(null);
        } else {
            // Show premium modal instead of alert()
            setShowCompletion(true);
        }
    };

    const handleRestart = () => {
        setShowCompletion(false);
        setMode('selector');
        setQuestionIndex(0);
        setAnswer('');
        setEvalResult(null);
        setCurrentScenario(null);
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl min-h-screen">
            <BackButton fallback="/dashboard" label="Back to Dashboard" />

            {/* Premium Hero Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-950 text-white p-8 md:p-14 rounded-[3.5rem] mt-8 mb-10 relative overflow-hidden border border-slate-800 shadow-2xl"
            >
                <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] -mr-40 -mt-40 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/5 rounded-full blur-[80px] -ml-32 -mb-32 pointer-events-none"></div>

                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-500/10 border border-purple-500/20 rounded-full mb-6">
                            <BrainCircuit className="w-4 h-4 text-purple-400" />
                            <span className="text-[10px] font-black text-purple-300 uppercase tracking-[0.3em]">Neural Practice Engine</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black tracking-tighter leading-none mb-3">Interview Simulator</h1>
                        <p className="text-slate-400 font-medium max-w-md">
                            Calibrate your technical lexicon and verify vector alignment with high-fidelity AI-powered simulations.
                        </p>
                    </div>

                    <div className="flex gap-4 flex-shrink-0">
                        {[
                            { icon: <Target className="w-5 h-5" />, val: scenarios?.length || '8', label: 'Scenarios', color: 'text-blue-400' },
                            { icon: <Zap className="w-5 h-5" />, val: 'AI', label: 'Graded', color: 'text-purple-400' },
                        ].map(({ icon, val, label, color }) => (
                            <div key={label} className="bg-white/5 border border-white/10 rounded-[2rem] p-5 text-center min-w-[90px]">
                                <div className={`flex justify-center mb-2 ${color}`}>{icon}</div>
                                <p className="text-2xl font-black text-white">{val}</p>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-0.5">{label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Progress bar when in session */}
                <AnimatePresence>
                    {mode === 'chat' && currentScenario && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="relative z-10 mt-8 pt-8 border-t border-slate-800"
                        >
                            <div className="flex justify-between items-center mb-3">
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                    {currentScenario.title}
                                </p>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                    {questionIndex + 1} / {currentScenario.questions.length}
                                </p>
                            </div>
                            <div className="w-full bg-slate-800 rounded-full h-1">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${((questionIndex + 1) / currentScenario.questions.length) * 100}%` }}
                                    className="h-full bg-purple-500 rounded-full"
                                />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            {mode === 'selector' ? (
                <ScenarioSelector
                    scenarios={scenarios}
                    currentScenario={currentScenario}
                    setCurrentScenario={setCurrentScenario}
                    setMode={setMode}
                />
            ) : (
                <InteractionEngine
                    currentQuestion={currentScenario.questions[questionIndex]}
                    answer={answer}
                    setAnswer={setAnswer}
                    handleEvaluate={handleEvaluate}
                    loading={loading}
                    evalResult={evalResult}
                    nextQuestion={nextQuestion}
                    setMode={setMode}
                />
            )}

            {/* Premium Completion Modal */}
            <AnimatePresence>
                {showCompletion && <CompletionModal onRestart={handleRestart} />}
            </AnimatePresence>
        </div>
    );
};

export default InterviewSimulator;
