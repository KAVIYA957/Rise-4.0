import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Target, Activity, CheckCircle2, Info, Cpu, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import CircularProgress from '../CircularProgress';

const NeuralBackground = () => {
    const canvasRef = useRef(null);
    
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        
        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };
        
        window.addEventListener('resize', resize);
        resize();
        
        const dots = Array.from({ length: 40 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5
        }));
        
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = 'rgba(59, 130, 246, 0.1)';
            ctx.lineWidth = 0.5;
            
            dots.forEach((dot, i) => {
                dot.x += dot.vx;
                dot.y += dot.vy;
                
                if (dot.x < 0 || dot.x > canvas.width) dot.vx *= -1;
                if (dot.y < 0 || dot.y > canvas.height) dot.vy *= -1;
                
                dots.forEach((other, j) => {
                    if (i === j) return;
                    const dist = Math.sqrt((dot.x - other.x)**2 + (dot.y - other.y)**2);
                    if (dist < 100) {
                        ctx.beginPath();
                        ctx.moveTo(dot.x, dot.y);
                        ctx.lineTo(other.x, other.y);
                        ctx.stroke();
                    }
                });
            });
            
            animationFrameId = requestAnimationFrame(draw);
        };
        
        draw();
        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);
    
    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-40 z-0" />;
};

const MetricsGrid = ({ user, applications = [] }) => {
    const careerScore = user?.careerScore || 0;
    const missingCount = user?.missingSkills?.length || 0;
    const skillsCount = user?.skills?.length || 0;
    
    // Detailed DNA Metrics
    const dnaMetrics = [
        { label: 'Skill Match', value: user?.careerScore || 0 },
        { label: 'Experience Level', value: user?.experienceLevel || 0 },
        { label: 'Project Strength', value: user?.projectStrength || 0 },
        { label: 'Market Demand', value: user?.marketDemand || 0 }
    ];

    const statuses = ['Applied', 'Interview', 'Offer', 'Rejected'];
    const getAppsByStatus = (status) => applications.filter(app => app.status === status);
    
    const pieData = statuses.map(s => ({ name: s, value: getAppsByStatus(s).length })).filter(d => d.value > 0);
    const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#ef4444'];

    return (
        <div className="grid md:grid-cols-4 gap-6 mb-12 relative z-10">
            <div className="col-span-1 md:col-span-2 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 p-8 rounded-[2.5rem] shadow-xl border border-slate-700 text-white relative overflow-hidden group">
                <NeuralBackground />
                <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none transition-transform group-hover:scale-110 duration-700"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center h-full gap-8">
                    <div className="flex-1">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4 backdrop-blur-sm">
                            <Cpu className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
                            <span className="text-[10px] font-bold text-blue-300 uppercase tracking-widest font-mono">Neural Intelligence Core</span>
                        </div>
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Total Career DNA Score</h3>
                        <div className="flex items-baseline gap-2">
                             <motion.p 
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300 leading-none"
                             >
                                {careerScore}
                             </motion.p>
                             <span className="text-2xl font-bold text-slate-500">/ 100</span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 mt-8">
                             {dnaMetrics.map((m, i) => (
                                 <div key={i} className="flex flex-col">
                                     <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">{m.label}</span>
                                     <div className="flex items-center gap-2">
                                         <div className="flex-1 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                             <motion.div initial={{ width: 0 }} animate={{ width: `${m.value || 0}%` }} className="bg-blue-500 h-full shadow-[0_0_8px_#3b82f6]"></motion.div>
                                         </div>
                                         <span className="text-[10px] font-bold text-slate-300 font-mono">{m.value}%</span>
                                     </div>
                                 </div>
                             ))}
                        </div>
                        
                        <p className="text-xs text-slate-400 mt-6 font-medium bg-white/5 backdrop-blur-md inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/10 group cursor-pointer hover:bg-white/10 transition-all">
                            <Target className="w-3.5 h-3.5 text-indigo-400" /> 
                            Calibrating: <span className="text-indigo-300 font-bold ml-1">{user?.careerGoal || 'Software Engineer'}</span>
                        </p>
                    </div>
                    <div className="w-40 h-40 flex items-center justify-center relative">
                        <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-2xl animate-pulse"></div>
                        <CircularProgress percentage={careerScore} label="Career Score" size={140} />
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-slate-100 flex flex-col justify-center group overflow-hidden relative">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-150 duration-700"></div>
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2 relative z-10">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Skills Matrix
                </h3>
                <div className="space-y-4 relative z-10">
                    <div>
                        <div className="flex justify-between text-sm font-bold text-slate-700 mb-1">
                            <span>Mastered</span>
                            <span className="text-emerald-600 px-2 py-0.5 bg-emerald-50 rounded-md">{skillsCount}</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min((skillsCount/15)*100, 100)}%` }} className="bg-emerald-500 h-full shadow-[0_0_8px_rgba(16,185,129,0.3)]"></motion.div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between text-sm font-bold text-slate-700 mb-1">
                            <span>Target Gaps</span>
                            <span className="text-rose-500 px-2 py-0.5 bg-rose-50 rounded-md">{missingCount}</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min((missingCount/5)*100, 100)}%` }} className="bg-rose-500 h-full shadow-[0_0_8px_rgba(244,63,94,0.3)]"></motion.div>
                        </div>
                    </div>
                    
                    <div className="pt-4 mt-2 border-t border-slate-50">
                        <div className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                             <span>Market Alignment</span>
                             <span className="text-blue-600">{user?.marketDemand || 0}%</span>
                        </div>
                        <div className="flex gap-1">
                             {[...Array(5)].map((_, i) => (
                                 <div key={i} className={`h-1.5 flex-1 rounded-full ${i < Math.floor((user?.marketDemand || 0)/20) ? 'bg-blue-500 animate-pulse' : 'bg-slate-100'}`} style={{ animationDelay: `${i * 150}ms` }}></div>
                             ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center justify-center relative group overflow-hidden">
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-blue-50 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2 text-center relative z-10">Active Applications</h3>
                <motion.p 
                    key={applications.length}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-6xl font-black text-blue-600 mb-4 relative z-10"
                >
                    {applications.length}
                </motion.p>
                <div className="h-24 w-full relative z-10">
                    {pieData.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={pieData} innerRadius={22} outerRadius={38} paddingAngle={4} dataKey="value" stroke="none" cornerRadius={10}>
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="text-[10px] font-black text-center text-slate-300 mt-4 uppercase tracking-widest">No Active Vectors</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MetricsGrid;
