import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, X, Play, Target, Gauge, Map, Briefcase, Zap, Sparkles } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const demoSteps = [
    { 
        id: 1, 
        title: 'Step 1: Skill Extraction', 
        description: 'Upload your resume to deconstruct your professional identity into technical vectors.', 
        path: '/analyzer',
        icon: <Target className="w-5 h-5" />
    },
    { 
        id: 2, 
        title: 'Step 2: DNA Insights', 
        description: 'Visualize your Career DNA score and understand the 4-factor scoring logic.', 
        path: '/insights',
        icon: <Gauge className="w-5 h-5" />
    },
    { 
        id: 3, 
        title: 'Step 3: Skill Galaxy', 
        description: 'Explore the interactive network graph to see your mastered vs missed trajectories.', 
        path: '/career-map',
        icon: <Map className="w-5 h-5" />
    },
    { 
        id: 4, 
        title: 'Step 4: Job Context', 
        description: 'See live job matches with precise weighted scores based on real-time market data.', 
        path: '/jobs',
        icon: <Briefcase className="w-5 h-5" />
    }
];

const DemoGuide = () => {
    const [isActive, setIsActive] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const navigate = useNavigate();
    const location = useLocation();

    // Reset step if user navigates manually but keep guide open if they follow the path
    useEffect(() => {
        const stepIndex = demoSteps.findIndex(s => s.path === location.pathname);
        if (stepIndex !== -1) {
            setCurrentStep(stepIndex);
        }
    }, [location.pathname]);

    const startDemo = (e) => {
        e?.preventDefault();
        e?.stopPropagation();
        setIsActive(true);
        navigate(demoSteps[0].path);
    };

    if (!isActive) {
        return (
            <motion.button 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startDemo}
                className="fixed bottom-10 right-10 bg-slate-900 text-white px-8 py-5 rounded-[2rem] font-black flex items-center gap-4 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_80px_-10px_rgba(59,130,246,0.5)] transition-all z-50 group border border-slate-700/50 backdrop-blur-xl"
            >
                <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20 group-hover:rotate-12 transition-transform">
                    <Play className="w-5 h-5 fill-current" />
                </div>
                <div className="text-left">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 leading-tight">Interactive Mode</p>
                    <p className="text-sm font-black tracking-tight">Launch Intelligence Tour</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition-transform" />
            </motion.button>
        );
    }

    const step = demoSteps[currentStep];

    return (
        <AnimatePresence>
            {isActive && (
                <>
                    {/* Intelligence Focus Overlay */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsActive(false)}
                        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[55] cursor-zoom-out"
                    />

                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 100 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 100 }}
                        className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/95 border border-white backdrop-blur-2xl p-8 rounded-[3rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.4)] z-[60] w-[95%] max-w-2xl overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl -ml-32 -mb-32"></div>

                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 bg-slate-900 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl shadow-slate-900/20">
                                        <div className="animate-pulse">
                                            {step.icon}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                             <h4 className="font-black text-slate-900 text-xl tracking-tight">{step.title}</h4>
                                             <Sparkles className="w-4 h-4 text-amber-500 fill-current" />
                                        </div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <div className="h-1 w-24 bg-slate-100 rounded-full overflow-hidden">
                                                <div 
                                                    className="h-full bg-blue-600 transition-all duration-1000" 
                                                    style={{ width: `${((currentStep + 1) / demoSteps.length) * 100}%` }}
                                                ></div>
                                            </div>
                                            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest leading-none">
                                                Vector Node {currentStep + 1} of {demoSteps.length}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => setIsActive(false)} 
                                    className="bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-600 p-3 rounded-2xl transition-all"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <p className="text-slate-600 text-[15px] font-medium mb-8 leading-relaxed bg-slate-50 p-6 rounded-[2rem] border border-slate-100 italic">
                                "{step.description}"
                            </p>

                            <div className="flex justify-between items-center">
                                <div className="flex gap-2">
                                    {demoSteps.map((_, i) => (
                                        <div 
                                            key={i} 
                                            className={`h-2 rounded-full transition-all duration-500 ${
                                                i === currentStep 
                                                ? 'w-10 bg-slate-900' 
                                                : i < currentStep 
                                                ? 'w-3 bg-emerald-500' 
                                                : 'w-3 bg-slate-200'
                                            }`}
                                        ></div>
                                    ))}
                                </div>
                                <button 
                                    onClick={(e) => {
                                        e.preventDefault();
                                        if (currentStep < demoSteps.length - 1) {
                                            navigate(demoSteps[currentStep + 1].path);
                                        } else {
                                            setIsActive(false);
                                            navigate('/dashboard');
                                        }
                                    }}
                                    className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-sm flex items-center gap-3 hover:bg-blue-600 transition-all shadow-2xl shadow-slate-900/20 active:scale-95 translate-y-0 hover:-translate-y-1"
                                >
                                    {currentStep < demoSteps.length - 1 ? 'Sync Next Module' : 'Complete Calibration'}
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default DemoGuide;
