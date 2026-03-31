import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { Sparkles, BrainCircuit, Activity } from 'lucide-react';

const mockRadarData = [
  { skill: 'React', value: 85 },
  { skill: 'Node.js', value: 70 },
  { skill: 'Docker', value: 50 },
  { skill: 'System Design', value: 65 },
  { skill: 'AWS', value: 45 },
];

const HeroPreview = () => {
  return (
    <div className="relative w-full max-w-lg mx-auto lg:mx-0">
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-violet-600 rounded-2xl blur opacity-30 animate-pulse"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-700 p-6 rounded-2xl shadow-2xl"
      >
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2 text-slate-300">
            <BrainCircuit className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-semibold tracking-wide">Live Analysis</span>
          </div>
          <div className="flex gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <motion.div 
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.4 }}
             className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 relative overflow-hidden group"
          >
             <div className="absolute inset-0 bg-blue-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
             <p className="text-slate-400 text-xs font-medium mb-1">Overall MatchScore</p>
             <p className="text-3xl font-bold text-white flex items-baseline gap-1">
                82<span className="text-sm text-emerald-400 font-normal">↑ 4%</span>
             </p>
          </motion.div>
          <motion.div 
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.5 }}
             className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 relative overflow-hidden group"
          >
             <div className="absolute inset-0 bg-purple-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
             <p className="text-slate-400 text-xs font-medium mb-1">Career DNA</p>
             <div className="flex items-center gap-2 mt-2">
                 <div className="flex-1 bg-slate-700 h-2 rounded-full overflow-hidden">
                     <motion.div initial={{ width: 0 }} animate={{ width: "85%" }} transition={{ duration: 1, delay: 0.8 }} className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500"></motion.div>
                 </div>
                 <span className="text-xs text-white font-bold">85/100</span>
             </div>
          </motion.div>
        </div>

        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.6 }}
           className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50 h-56 flex flex-col"
        >
           <p className="text-slate-400 text-xs font-medium flex items-center gap-1 mb-2">
               <Activity className="w-3 h-3 text-cyan-400" /> Skill Vector Map
           </p>
           <div className="flex-1 w-full relative">
               <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={mockRadarData}>
                     <PolarGrid stroke="#334155" />
                     <PolarAngleAxis dataKey="skill" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                     <Radar name="User" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                  </RadarChart>
               </ResponsiveContainer>
           </div>
        </motion.div>

        <div className="mt-4 flex items-center justify-center text-xs text-slate-500 gap-1 animate-pulse">
            <Sparkles className="w-3 h-3 text-yellow-400" />
            AI Scanning live market data...
        </div>
      </motion.div>
    </div>
  );
};

export default HeroPreview;
