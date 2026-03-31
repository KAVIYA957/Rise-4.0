import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';
import { Target } from 'lucide-react';

const SkillRadar = ({ data }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col items-center"
        >
            <div className="flex items-center gap-3 w-full mb-8">
                <div className="p-3 bg-indigo-100 rounded-2xl text-indigo-600">
                    <Target className="w-6 h-6" />
                </div>
                <div>
                    <h2 className="text-xl font-black text-slate-900 leading-none">Core Vector Distribution</h2>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Multi-Category Mapping</p>
                </div>
            </div>
            
            <div className="w-full h-[350px] relative">
                <ResponsiveContainer width="99%" height="100%" minWidth={0}>
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                        <PolarGrid stroke="#e2e8f0" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11, fontWeight: 700 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar 
                            name="User Vector" 
                            dataKey="A" 
                            stroke="#4f46e5" 
                            fill="#4f46e5" 
                            fillOpacity={0.6} 
                            strokeWidth={3}
                            animationBegin={0}
                            animationDuration={2000}
                            animationEasing="ease-in-out"
                        />
                        <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                    </RadarChart>
                </ResponsiveContainer>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Primary Balance</p>
                    <p className="text-sm font-bold text-slate-700">Highly Specialized</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Vector Strength</p>
                    <p className="text-sm font-bold text-slate-700">Stable Infrastructure</p>
                </div>
            </div>
        </motion.div>
    );
};

export default SkillRadar;
