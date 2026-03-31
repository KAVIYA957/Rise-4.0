import { motion } from 'framer-motion';

const RingProgress = ({ value, label, color, delay }) => {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-28 h-28 flex items-center justify-center">
        {/* Background track */}
        <svg className="w-full h-full transform -rotate-90">
          <circle 
            cx="56" cy="56" r={radius} 
            stroke="currentColor" 
            strokeWidth="8" 
            fill="transparent" 
            className="text-slate-800" 
          />
          {/* Animated progress ring */}
          <motion.circle 
            cx="56" cy="56" r={radius}
            stroke="currentColor" 
            strokeWidth="8" 
            fill="transparent"
            strokeLinecap="round"
            className={color}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay, ease: "easeOut" }}
            style={{ strokeDasharray: circumference }}
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-xl font-bold tracking-tighter text-white">{value}</span>
          <span className="text-[10px] text-slate-400 uppercase tracking-widest leading-none">Score</span>
        </div>
      </div>
      <p className="mt-4 font-medium text-sm text-slate-300">{label}</p>
    </div>
  );
};

const CareerDNASection = () => {
  return (
    <section className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-5xl text-center">
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Unlock your <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">Career DNA</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Stop guessing your worth. Our AI analyzes your skills, experience, and the current market to build your personalized career profile in seconds.
          </p>
        </motion.div>

        <div className="bg-slate-900/50 backdrop-blur-lg border border-slate-800 rounded-3xl p-10 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-4 relative">
             <div className="md:hidden absolute top-1/2 left-0 w-full h-px bg-slate-800 -translate-y-1/2"></div>
             
             <RingProgress value={92} label="Market Demand" color="text-emerald-400" delay={0.2} />
             <RingProgress value={85} label="Skill Strength" color="text-violet-400" delay={0.4} />
             <RingProgress value={76} label="Experience Weight" color="text-blue-400" delay={0.6} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerDNASection;
