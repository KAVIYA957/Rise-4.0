import { useState, useEffect, useContext, useRef } from 'react';
import { AuthContext } from '../context/AuthContext';
import BackButton from '../components/BackButton';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Map, CheckCircle2, Circle, MapPin, Rocket, Zap, Target, Cpu, ArrowRight } from 'lucide-react';

const CareerRoadmap = () => {
    const { api } = useContext(AuthContext);
    const [roadmap, setRoadmap] = useState([]);
    const [loading, setLoading] = useState(true);
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const pathLength = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    useEffect(() => {
        const fetchRoadmap = async () => {
            try {
                const res = await api.get('/roadmap/generate');
                setRoadmap(res.data.roadmap);
            } catch (err) {
                console.error("Failed to fetch roadmap", err);
            }
            setLoading(false);
        };
        fetchRoadmap();
    }, [api]);

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
            <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-600 rounded-full animate-spin mb-6"></div>
            <p className="text-sm font-black text-slate-400 uppercase tracking-widest font-mono">Synthesizing Neural Path...</p>
        </div>
    );

    return (
        <div ref={containerRef} className="container mx-auto px-4 py-12 max-w-5xl min-h-screen bg-slate-50 relative overflow-hidden font-sans">
            <BackButton fallback="/dashboard" label="Return to Hub" />
            
            {/* Ambient Background Elements */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[150px] -mr-64 -mt-64 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[150px] -ml-44 -mb-44 pointer-events-none"></div>

            <div className="text-center mb-24 mt-12 relative z-10">
                <motion.div 
                    initial={{ scale: 0, rotate: -45 }} 
                    animate={{ scale: 1, rotate: 0 }} 
                    className="inline-flex items-center justify-center p-6 bg-slate-900 rounded-[2.5rem] shadow-2xl mb-8 border border-slate-800"
                >
                    <Map className="w-10 h-10 text-blue-400" />
                </motion.div>
                <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter leading-none mb-4">Intelligence Route Map</h1>
                <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">A dynamically optimized, high-fidelity path to close your skill gaps and reach your target trajectory.</p>
            </div>

            <div className="relative mt-24 max-w-4xl mx-auto">
                {/* SVG Connecting Line */}
                <div className="absolute left-[38px] md:left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 z-0">
                    <svg className="w-full h-full overflow-visible">
                        <motion.line
                            x1="50%" y1="0" x2="50%" y2="100%"
                            stroke="#e2e8f0"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />
                        <motion.line
                            style={{ pathLength }}
                            x1="50%" y1="0" x2="50%" y2="100%"
                            stroke="#3b82f6"
                            strokeWidth="4"
                            strokeLinecap="round"
                            className="drop-shadow-[0_0_8px_#3b82f6]"
                        />
                    </svg>
                </div>
                
                <div className="space-y-32">
                    {roadmap.map((step, idx) => (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }} 
                            whileInView={{ opacity: 1, scale: 1 }} 
                            viewport={{ once: true, margin: "-100px" }}
                            key={step.id} 
                            className={`flex flex-col md:flex-row items-center w-full ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} relative z-10`}
                        >
                            {/* Card Content */}
                            <div className={`w-full md:w-5/12 ml-20 md:ml-0 ${idx % 2 === 0 ? 'md:pr-20 md:text-right' : 'md:pl-20 md:text-left'}`}>
                                <div className="bg-white p-10 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-blue-200 transition-all group relative overflow-hidden">
                                     <div className={`absolute top-0 ${idx % 2 === 0 ? 'right-0' : 'left-0'} w-32 h-32 bg-slate-50 rounded-full -m-16 transition-transform group-hover:scale-150`}></div>
                                     
                                     <div className="relative z-10">
                                        <div className={`text-[10px] font-black uppercase tracking-[0.3em] mb-4 font-mono ${step.status === 'current' ? 'text-blue-600' : 'text-slate-400'}`}>
                                            Module Node {step.id.toString().padStart(2, '0')}
                                        </div>
                                        <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight leading-none group-hover:text-blue-600 transition-colors">
                                            {step.title}
                                        </h3>
                                        <p className="text-slate-500 font-medium leading-relaxed mb-8 italic">
                                            {step.desc}
                                        </p>
                                        
                                        <div className="flex flex-wrap gap-2 mb-8 justify-start md:justify-end">
                                            {['Theory', 'Practice', 'Deploy'].map((tag, i) => (
                                                <span key={i} className="px-3 py-1 bg-slate-100 text-slate-400 rounded-lg text-[9px] font-black uppercase tracking-[0.2em] font-mono border border-slate-200">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        {step.status === 'current' ? (
                                            <button className="w-full md:w-auto px-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-sm hover:bg-blue-600 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-slate-900/20 flex items-center justify-center gap-3">
                                                Initiate Module <Rocket className="w-5 h-5" />
                                            </button>
                                        ) : step.status === 'completed' ? (
                                            <div className="flex items-center gap-2 text-emerald-500 font-black text-xs uppercase tracking-widest justify-center md:justify-end">
                                                <CheckCircle2 className="w-5 h-5" /> Path Finalized
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-2 text-slate-300 font-black text-xs uppercase tracking-widest justify-center md:justify-end opacity-50">
                                                <Circle className="w-4 h-4" /> Locked Vector
                                            </div>
                                        )}
                                     </div>
                                </div>
                            </div>

                            {/* Center LifeNode */}
                            <div className="absolute left-[38px] md:left-1/2 flex items-center justify-center -translate-x-1/2 z-20">
                                <motion.div 
                                    whileHover={{ scale: 1.2, rotate: 15 }}
                                    className={`w-20 h-20 rounded-[2rem] border-4 border-slate-50 flex items-center justify-center shadow-2xl relative overflow-hidden ${
                                        step.status === 'current' ? 'bg-blue-600 shadow-blue-500/20' : 
                                        step.status === 'completed' ? 'bg-emerald-500 shadow-emerald-500/20' : 
                                        'bg-white border-slate-100'
                                    }`}
                                >
                                    {step.status === 'current' ? (
                                        <>
                                            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                                            <MapPin className="w-8 h-8 text-white relative z-10 drop-shadow-md" />
                                        </>
                                    ) : step.status === 'completed' ? (
                                        <CheckCircle2 className="w-8 h-8 text-white" />
                                    ) : (
                                        <Cpu className="w-6 h-6 text-slate-300" />
                                    )}
                                </motion.div>
                            </div>
                            
                            {/* Stats Spacer (Right Side for even, Left for odd) */}
                            <div className={`hidden md:flex w-5/12 items-center ${idx % 2 === 0 ? 'justify-start pl-20' : 'justify-end pr-20'}`}>
                                <div className="space-y-4 opacity-40 group-hover:opacity-100 transition-opacity">
                                    <div className="flex items-center gap-3 text-slate-400 font-black text-[10px] uppercase tracking-widest">
                                        <Zap className="w-4 h-4 text-blue-400" /> Efficiency Node
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-400 font-black text-[10px] uppercase tracking-widest">
                                        <Target className="w-4 h-4 text-purple-400" /> Calibration 85%
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Bottom Final Goal Section */}
            <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-48 bg-slate-900 rounded-[4rem] p-16 md:p-24 text-white text-center relative overflow-hidden border border-slate-800"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent pointer-events-none"></div>
                <div className="relative z-10">
                    <div className="w-24 h-24 bg-white/10 rounded-[2rem] flex items-center justify-center mx-auto mb-10 backdrop-blur-xl border border-white/10">
                        <Zap className="w-12 h-12 text-blue-400" />
                    </div>
                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 italic">Final Destination Aligned</h2>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-medium">Your career trajectory is fully synchronized with the target role vector. Execute all modules to unlock final certification.</p>
                    <button className="px-12 py-6 bg-blue-600 text-white rounded-3xl font-black text-lg hover:bg-blue-500 hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-blue-600/20 flex items-center gap-4 mx-auto">
                        Final Resume Synergy Calibration <ArrowRight className="w-6 h-6" />
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default CareerRoadmap;
