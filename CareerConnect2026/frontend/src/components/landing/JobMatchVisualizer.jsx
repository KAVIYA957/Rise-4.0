import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Briefcase } from 'lucide-react';
import CircularProgress from '../CircularProgress';

const JobMatchVisualizer = () => {
  return (
    <section className="py-24 relative bg-slate-950">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-20">
           <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4"
           >
              Precision <span className="text-purple-400">Match UI</span>
           </motion.h2>
           <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Never guess if you're qualified again. See an exact percentage breakdown of what you know vs what the job requires.
           </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-purple-500"></div>
           
           <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="flex-1 space-y-6">
                 <div>
                    <div className="flex items-center gap-3 mb-2">
                       <Briefcase className="w-6 h-6 text-slate-400" />
                       <h3 className="text-2xl font-bold text-white">Frontend Developer</h3>
                    </div>
                    <p className="text-slate-400">Stripe • San Francisco, CA</p>
                 </div>

                 <div className="space-y-4">
                    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                       <p className="text-sm font-bold text-slate-300 mb-3 uppercase tracking-wider">Matched Skills</p>
                       <div className="flex flex-wrap gap-2">
                          <span className="flex items-center gap-1 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-sm font-medium border border-emerald-500/20">
                             <CheckCircle2 className="w-4 h-4" /> React
                          </span>
                          <span className="flex items-center gap-1 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-sm font-medium border border-emerald-500/20">
                             <CheckCircle2 className="w-4 h-4" /> TypeScript
                          </span>
                       </div>
                    </div>
                    
                    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                       <p className="text-sm font-bold text-slate-300 mb-3 uppercase tracking-wider">Skill Gap</p>
                       <div className="flex flex-wrap gap-2">
                          <span className="flex items-center gap-1 bg-rose-500/10 text-rose-400 px-3 py-1 rounded-full text-sm font-medium border border-rose-500/20">
                             <XCircle className="w-4 h-4" /> Docker
                          </span>
                          <span className="flex items-center gap-1 bg-rose-500/10 text-rose-400 px-3 py-1 rounded-full text-sm font-medium border border-rose-500/20">
                             <XCircle className="w-4 h-4" /> CI/CD
                          </span>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="md:w-64 flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-slate-800 pt-8 md:pt-0 pl-0 md:pl-8">
                  <CircularProgress percentage={82} label="Match Accuracy" size={180} />
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default JobMatchVisualizer;
