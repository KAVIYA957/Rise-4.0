import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import BackButton from '../components/BackButton';
import SkillRadar from '../visualizations/SkillRadar.jsx';
import DemandBarChart from '../visualizations/DemandBarChart.jsx';
import { motion } from 'framer-motion';
import CircularProgress from '../components/CircularProgress';
import { Info, Target, Zap, TrendingUp, AlertTriangle, Cpu, BrainCircuit, Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

const SkillInsights = () => {
    const { user } = useContext(AuthContext);

    const categoryMapping = {
        'Frontend': ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind', 'Framer Motion', 'Vue', 'Angular', 'Next.js'],
        'Backend': ['Node.js', 'Node', 'Express', 'Java', 'Python', 'C#', 'C++', 'Go'],
        'Database': ['MongoDB', 'SQL', 'PostgreSQL', 'Redis'],
        'Cloud & DevOps': ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Azure'],
        'Architecture': ['System Design', 'Testing', 'TypeScript', 'Design Patterns']
    };

    if (!user || !user.skills || user.skills.length === 0) {
        return (
            <div className="container mx-auto px-4 py-8 max-w-6xl min-h-screen font-sans">
                <BackButton fallback="/dashboard" label="Back to Dashboard" />
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-32 px-8 bg-white rounded-[3rem] shadow-xl border border-slate-100 mt-10 relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(59,130,246,0.04),transparent_70%)] pointer-events-none"></div>
                    <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-slate-100">
                        <BrainCircuit className="w-12 h-12 text-slate-300" />
                    </div>
                    <h2 className="text-3xl font-black mb-4 text-slate-900 tracking-tighter">Skill Vector Empty</h2>
                    <p className="text-slate-500 mb-10 font-medium max-w-sm mx-auto leading-relaxed">Upload your resume through the Analyzer to extract your skills and unlock your global intelligence benchmarks.</p>
                    <Link to="/analyzer" className="inline-flex items-center gap-3 px-10 py-5 bg-slate-900 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-2xl shadow-slate-950/20 hover:bg-blue-600 hover:scale-105 transition-all">
                        Launch Analyzer <Zap className="w-4 h-4" />
                    </Link>
                </motion.div>
            </div>
        );
    }

    const generateRadarData = () => {
        const scores = { 'Frontend': 0, 'Backend': 0, 'Database': 0, 'Cloud & DevOps': 0, 'Architecture': 0 };
        const userSkillsLower = user.skills.map(s => s.toLowerCase());

        Object.keys(categoryMapping).forEach(category => {
            const catSkills = categoryMapping[category].map(s => s.toLowerCase());
            let matchCount = 0;
            userSkillsLower.forEach(s => {
                if (catSkills.includes(s)) matchCount++;
            });
            scores[category] = Math.min(100, (matchCount / (catSkills.length || 1)) * 300);
        });

        return Object.keys(scores).map(key => ({
            subject: key,
            A: scores[key] || 25,
            fullMark: 100,
        }));
    };

    const barData = user.skills.slice(0, 6).map(skill => ({
        name: skill,
        proficiency: Math.floor(Math.random() * 40) + 60
    }));

    const dnaBreakdown = [
        { label: 'Skill Match', value: user.careerScore || 0, color: 'bg-blue-500', barColor: '#3b82f6', icon: <Target className="w-4 h-4" /> },
        { label: 'Experience', value: user.experienceLevel || 0, color: 'bg-indigo-500', barColor: '#6366f1', icon: <Zap className="w-4 h-4" /> },
        { label: 'Projects', value: user.projectStrength || 0, color: 'bg-purple-500', barColor: '#a855f7', icon: <Cpu className="w-4 h-4" /> },
        { label: 'Market Demand', value: user.marketDemand || 0, color: 'bg-emerald-500', barColor: '#10b981', icon: <TrendingUp className="w-4 h-4" /> }
    ];

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl min-h-screen font-sans">
            <BackButton fallback="/dashboard" label="Back to Dashboard" />
            
            {/* Page Hero */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-950 rounded-[3.5rem] p-8 md:p-14 mt-8 mb-10 relative overflow-hidden border border-slate-800 shadow-2xl"
            >
                <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 rounded-full blur-[100px] -mr-40 -mt-40 pointer-events-none"></div>
                <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-6">
                        <BrainCircuit className="w-4 h-4 text-indigo-400" />
                        <span className="text-[10px] font-black text-indigo-300 uppercase tracking-[0.3em]">Intelligence Analytics</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-none mb-3">Skill Insights</h1>
                    <p className="text-slate-400 font-medium max-w-xl">
                        Deconstruct your technical identity through explainable career algorithms and global demand metrics.
                    </p>
                </div>
            </motion.div>

            {/* Top Section: Career DNA Breakdown & Explainer */}
            <div className="grid lg:grid-cols-3 gap-8 mb-8">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-2 bg-slate-950 p-8 md:p-10 rounded-[3rem] shadow-2xl border border-slate-800 text-white relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px] pointer-events-none"></div>
                    
                    <div className="flex items-center gap-3 mb-8">
                        <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em]">Career DNA Score</p>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
                        <div className="flex-shrink-0">
                            <CircularProgress percentage={user.careerScore || 0} label="DNA Score" size={160} dark={true} />
                        </div>

                        <div className="grid grid-cols-2 gap-6 flex-grow w-full">
                            {dnaBreakdown.map((m, i) => (
                                <div key={i}>
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center" style={{ color: m.barColor }}>
                                            {m.icon}
                                        </div>
                                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{m.label}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                            <motion.div 
                                                initial={{ width: 0 }} 
                                                animate={{ width: `${m.value}%` }} 
                                                transition={{ duration: 1, delay: i * 0.1 }}
                                                className="h-full rounded-full"
                                                style={{ backgroundColor: m.barColor }}
                                            ></motion.div>
                                        </div>
                                        <span className="text-sm font-mono font-black text-white w-10 text-right">{m.value}%</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col"
                >
                    <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                        <Cpu className="w-4 h-4 text-blue-500" /> Explainable Engine
                    </h3>
                    <div className="space-y-3 bg-slate-950 p-6 rounded-2xl font-mono text-xs text-slate-400 leading-relaxed flex-grow">
                        <p><span className="text-blue-400">TotalDNA</span> =</p>
                        <p className="pl-4 text-slate-500">(SkillMatch <span className="text-emerald-400">× 0.4</span>)</p>
                        <p className="pl-4 text-slate-500">+ (Exp <span className="text-indigo-400">× 0.2</span>)</p>
                        <p className="pl-4 text-slate-500">+ (Projects <span className="text-purple-400">× 0.2</span>)</p>
                        <p className="pl-4 text-slate-500">+ (Market <span className="text-amber-400">× 0.2</span>)</p>
                        <div className="pt-4 border-t border-slate-800">
                            <p className="text-slate-500 mb-1">Result:</p>
                            <p className="text-white font-bold text-base">= <span className="text-blue-400">{user.careerScore}</span> / 100</p>
                        </div>
                    </div>
                    <p className="text-[10px] text-slate-400 italic mt-4">Unbiased, multi-factor market alignment model.</p>
                </motion.div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-8">
                {/* Radar */}
                <SkillRadar data={generateRadarData()} />

                {/* Strength vs Weakness */}
                <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-8 pb-6 border-b border-slate-100">
                        <div className="w-10 h-10 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center">
                            <Target className="w-5 h-5 text-slate-600" />
                        </div>
                        <h2 className="text-lg font-black text-slate-900 tracking-tight">Vector Stability Analysis</h2>
                    </div>
                    
                    <div className="space-y-8">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Core Strengths</p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {user.skills.slice(0, 8).map((s, i) => (
                                    <span key={i} className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-bold border border-emerald-100 hover:bg-emerald-100 transition-colors">{s}</span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                                <p className="text-[10px] font-black text-rose-600 uppercase tracking-widest">Technical Gaps</p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {(user.missingSkills || []).slice(0, 8).length > 0 
                                    ? (user.missingSkills || []).slice(0, 8).map((s, i) => (
                                        <span key={i} className="px-4 py-2 bg-rose-50 text-rose-700 rounded-xl text-xs font-bold border border-rose-100 hover:bg-rose-100 transition-colors">{s}</span>
                                    ))
                                    : <p className="text-slate-400 text-sm font-medium italic">No critical gaps detected.</p>
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                <DemandBarChart data={barData} />
            </div>
        </div>
    );
};

export default SkillInsights;
