import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroPreview from '../components/landing/HeroPreview';
import CareerDNASection from '../components/landing/CareerDNASection';
import MarketIntelligence from '../components/landing/MarketIntelligence';
import JobMatchVisualizer from '../components/landing/JobMatchVisualizer';
import RoadmapPreview from '../components/landing/RoadmapPreview';
import PlatformIntelligence from '../components/landing/PlatformIntelligence';

const Landing = () => {
  return (
    <div className="w-full bg-slate-950 font-sans text-slate-300">
      
      {/* 1. Intelligent Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-32 pb-20 overflow-hidden bg-[radial-gradient(circle_at_50%_-20%,rgba(59,130,246,0.15),transparent_70%)]">
         {/* Adaptive Neural Mesh Overlay */}
         <div className="absolute inset-0 z-0 opacity-30 pointer-events-none overflow-hidden">
             <motion.div 
               animate={{ 
                 backgroundPosition: ['0% 0%', '100% 100%'],
                 opacity: [0.1, 0.3, 0.1]
               }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="w-[200%] h-[200%] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"
             />
         </div>

         <div className="container mx-auto px-6 max-w-7xl relative z-10">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
               
               {/* Left side: Typography & CTA */}
               <motion.div 
                 initial={{ opacity: 0, x: -50 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ duration: 1, ease: "circOut" }}
                 className="flex flex-col gap-8"
               >
                  <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 w-fit backdrop-blur-md shadow-2xl shadow-blue-500/5">
                     <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
                     <span className="text-xs font-black text-blue-300 uppercase tracking-[0.2em] font-mono">Neural Nexus 4.0 Active</span>
                  </div>
                  
                  <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.95] tracking-tighter">
                    Precision <br/>
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-indigo-300 to-white drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                      Career DNA.
                    </span>
                  </h1>
                  
                  <p className="text-xl text-slate-400 max-w-xl leading-relaxed font-medium">
                     The world's first AI-driven career cockpit. We don't just match keywords; we compute your professional trajectory using deterministic skill vector mapping.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-5 mt-4">
                     <Link to="/register" className="group relative bg-white text-slate-950 px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-[0_20px_50px_rgba(255,255,255,0.1)] hover:shadow-blue-500/40 text-center overflow-hidden">
                        <span className="relative z-10">Initiate Sequence</span>
                        <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300 -z-0"></div>
                     </Link>
                     <Link to="/login" className="bg-slate-900/50 backdrop-blur-md border border-slate-700/50 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all text-center group flex items-center justify-center gap-2">
                        Nexus Entry <span className="group-hover:translate-x-1 transition-transform">→</span>
                     </Link>
                  </div>

                  <div className="mt-8 flex gap-12 border-t border-slate-800/50 pt-8">
                      <div>
                          <p className="text-3xl font-black text-white">98%</p>
                          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Match Precision</p>
                      </div>
                      <div>
                          <p className="text-3xl font-black text-white">15k+</p>
                          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Skill Nodes</p>
                      </div>
                  </div>
               </motion.div>

               {/* Right side: Dashboard Preview */}
               <HeroPreview />
            </div>
         </div>
      </section>

      {/* 2. Interactive Career Score */}
      <CareerDNASection />

      {/* 3. Skill Market Intelligence */}
      <MarketIntelligence />

      {/* 4. Job Match Visualization */}
      <JobMatchVisualizer />

      {/* 5. Career Roadmap Preview */}
      <RoadmapPreview />

      {/* 6. Platform Intelligence Section */}
      <PlatformIntelligence />

    </div>
  );
};

export default Landing;
