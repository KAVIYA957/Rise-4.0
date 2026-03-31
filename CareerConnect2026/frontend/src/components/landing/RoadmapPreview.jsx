import { motion } from 'framer-motion';
import { Network, FileCode, Database, Code, CheckCircle } from 'lucide-react';

const roadmapSteps = [
  { id: 1, title: 'Learn Docker', icon: <Network className="w-6 h-6 text-sky-400" />, desc: 'Containerization basics and image building.', status: 'current' },
  { id: 2, title: 'Build Full Stack Project', icon: <Code className="w-6 h-6 text-violet-400" />, desc: 'Integrate Node JS with React and Mongo.', status: 'next' },
  { id: 3, title: 'System Design Basics', icon: <Database className="w-6 h-6 text-orange-400" />, desc: 'Microservices, caching, and scalable architecture.', status: 'upcoming' }
];

const RoadmapPreview = () => {
  return (
    <section className="py-24 bg-slate-900 overflow-hidden relative border-y border-slate-800">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-indigo-500/10 to-transparent blur-3xl pointer-events-none rounded-full"></div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="text-center mb-16">
           <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">
              AI-Generated <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">Roadmaps</span>
           </h2>
           <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Your career path isn't a straight line. Our engine plots the exact next steps required to close your unique skill gaps.
           </p>
        </div>

        <div className="relative pl-8 md:pl-0">
           {/* Vertical line connecting nodes */}
           <div className="absolute left-12 md:left-1/2 top-4 bottom-4 w-1 bg-slate-800 -translate-x-1/2">
             <motion.div 
               className="w-full bg-blue-500 rounded-full"
               initial={{ height: 0 }}
               whileInView={{ height: '50%' }}
               viewport={{ once: true }}
               transition={{ duration: 1.5, ease: "circOut" }}
             ></motion.div>
           </div>

           <div className="space-y-12">
             {roadmapSteps.map((step, idx) => (
                <div key={step.id} className={`flex items-center w-full ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}>
                   
                   {/* Card space */}
                   <motion.div 
                     initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: idx * 0.2 }}
                     className={`w-full md:w-5/12 ml-16 md:ml-0 ${idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}
                   >
                     <div className="bg-slate-800/60 backdrop-blur border border-slate-700 p-6 rounded-2xl hover:border-slate-500 transition-colors shadow-lg">
                       <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                       <p className="text-slate-400">{step.desc}</p>
                     </div>
                   </motion.div>

                   {/* Timeline Node */}
                   <div className="absolute left-12 md:left-1/2 flex items-center justify-center -translate-x-1/2">
                     <motion.div 
                       className={`w-14 h-14 rounded-full flex items-center justify-center border-4 border-slate-900 relative shadow-2xl ${
                          step.status === 'current' ? 'bg-blue-500' : 'bg-slate-700'
                       }`}
                       initial={{ scale: 0 }}
                       whileInView={{ scale: 1 }}
                       viewport={{ once: true }}
                       transition={{ duration: 0.4, delay: (idx * 0.2) + 0.2 }}
                     >
                       {step.status === 'current' ? (
                          <>
                             <motion.div 
                               animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }} 
                               transition={{ duration: 2, repeat: Infinity }}
                               className="absolute inset-0 bg-blue-400 rounded-full blur-sm"
                             ></motion.div>
                             <CheckCircle className="w-6 h-6 text-white relative z-10" />
                          </>
                       ) : (
                          step.icon
                       )}
                     </motion.div>
                   </div>

                   {/* Empty spacer for alternating layout */}
                   <div className="hidden md:block w-5/12"></div>
                </div>
             ))}
           </div>
        </div>
      </div>
    </section>
  );
};

export default RoadmapPreview;
