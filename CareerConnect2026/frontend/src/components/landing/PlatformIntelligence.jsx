import { motion } from 'framer-motion';
import { Target, FileText, ActivitySquare, Headphones } from 'lucide-react';

const features = [
  {
    title: 'Resume Context Engine',
    desc: 'Don’t just extract keywords. Our natural language pipeline understands the context of your previous roles and implicitly assigns proficiency levels.',
    icon: <FileText className="w-8 h-8 text-indigo-400" />,
    colSpan: 'md:col-span-2'
  },
  {
    title: 'Readiness Meter',
    desc: 'Live tracking of how close you are to landing your target role.',
    icon: <ActivitySquare className="w-8 h-8 text-rose-400" />,
    colSpan: 'md:col-span-1'
  },
  {
    title: 'Interview Simulator',
    desc: 'Practice technical questions curated specifically for the skill gaps we\'ve found in your profile.',
    icon: <Headphones className="w-8 h-8 text-emerald-400" />,
    colSpan: 'md:col-span-1'
  },
  {
    title: 'Dynamic Gap Detection',
    desc: 'See exactly what courses or certifications you need to bypass ATS filters for tech roles.',
    icon: <Target className="w-8 h-8 text-blue-400" />,
    colSpan: 'md:col-span-2'
  }
];

const PlatformIntelligence = () => {
  return (
    <section className="py-32 bg-slate-950 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Intelligence <span className="text-slate-500">at Every Step</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
             <motion.div
               key={idx}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: idx * 0.1 }}
               whileHover={{ y: -8, scale: 1.02 }}
               className={`bg-slate-900 border border-slate-800 p-8 rounded-3xl group relative overflow-hidden ${feature.colSpan}`}
             >
               {/* Hover Glow Effect */}
               <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               
               <div className="bg-slate-800/80 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 border border-slate-700 group-hover:border-slate-500 transition-colors shadow-inner">
                 {feature.icon}
               </div>

               <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
               <p className="text-slate-400 text-lg leading-relaxed">{feature.desc}</p>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformIntelligence;
