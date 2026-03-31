import { motion } from 'framer-motion';
import { TrendingUp, Flame, Activity } from 'lucide-react';

const skills = [
  { name: 'React', demand: 'High', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', icon: <Activity className="w-5 h-5 text-blue-400" />, fill: '85%' },
  { name: 'Node.js', demand: 'High', color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20', icon: <TrendingUp className="w-5 h-5 text-green-400" />, fill: '78%' },
  { name: 'Docker', demand: 'Medium', color: 'text-sky-400', bg: 'bg-sky-500/10', border: 'border-sky-500/20', icon: <Activity className="w-5 h-5 text-sky-400" />, fill: '65%' },
  { name: 'AI / LLMs', demand: 'Exploding', color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/20', icon: <Flame className="w-5 h-5 text-rose-400" />, fill: '98%' },
];

const MarketIntelligence = () => {
  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl z-0"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
             <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">Live Market <span className="text-blue-400">Intelligence</span></h2>
             <p className="text-slate-400 text-lg">
                We track thousands of job listings across the web to bring you real-time data on exactly what skills companies are paying for.
             </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div 
               key={skill.name}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.5, delay: index * 0.1 }}
               whileHover={{ y: -5, scale: 1.02 }}
               className={`p-6 rounded-2xl border ${skill.border} bg-slate-900/60 backdrop-blur-sm shadow-xl cursor-default`}
            >
               <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${skill.bg}`}>
                     {skill.icon}
                  </div>
                  <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${skill.bg} ${skill.color}`}>
                     {skill.demand}
                  </span>
               </div>
               
               <h3 className="text-2xl font-bold text-white mb-6">{skill.name}</h3>
               
               <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-400 font-medium">
                     <span>Market Saturation</span>
                     <span>{skill.fill}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                     <motion.div 
                        className={`h-full ${skill.color.replace('text-', 'bg-')}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: skill.fill }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 + (index * 0.1) }}
                     ></motion.div>
                  </div>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketIntelligence;
