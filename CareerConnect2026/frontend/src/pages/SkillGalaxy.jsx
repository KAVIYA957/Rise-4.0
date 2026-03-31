import React, { useState, useEffect, useContext, useMemo } from 'react';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Target, ShieldCheck, ArrowRight, X, Loader2 } from 'lucide-react';
import BackButton from '../components/BackButton';
import GalaxyGraph from '../visualizations/GalaxyGraph.jsx';

const SkillGalaxy = () => {
    const { user, api } = useContext(AuthContext);
    const [allSkills, setAllSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedNode, setSelectedNode] = useState(null);

    const handleNodeClick = (node) => {
        setSelectedNode(node);
    };

    useEffect(() => {
        const fetchSkills = async () => {
            try {
                const res = await api.get('/skills');
                setAllSkills(res.data);
            } catch (err) {
                console.error("Vector data retrieval failed", err);
            } finally {
                setLoading(false);
            }
        };
        fetchSkills();
    }, [api]);

    const graphData = useMemo(() => {
        if (!allSkills.length) return { nodes: [], links: [] };

        const nodes = allSkills.map(skill => {
            const isUserSkill = user?.skills?.includes(skill.name);
            const isMissing = user?.missingSkills?.includes(skill.name);
            
            let type = 'future'; // Default to future/potential
            if (isUserSkill) type = 'mastered';
            if (isMissing) type = 'missing';

            return {
                id: skill.name,
                name: skill.name,
                category: skill.category,
                demand: skill.marketDemand,
                description: skill.description,
                type: type
            };
        });

        const links = [];
        
        // Logical connection vectors based on system integration patterns
        const CATEGORY_FLOW = {
            'Frontend': 'Backend',
            'Backend': 'Database',
            'Database': 'DevOps',
            'DevOps': 'Cloud',
            'Architecture': 'Backend'
        };

        nodes.forEach(source => {
            const targetCategory = CATEGORY_FLOW[source.category];
            if (targetCategory) {
                const availableTargets = nodes.filter(n => n.category === targetCategory);
                availableTargets.forEach(target => {
                    links.push({ source: source.id, target: target.id, isPath: true });
                });
            }

            // Cross-category synergy (Neural density)
            nodes.forEach(target => {
                if (source.id !== target.id && Math.random() > 0.96) {
                    links.push({ source: source.id, target: target.id, isPath: false });
                }
            });
        });

        return { nodes, links };
    }, [allSkills, user]);

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-screen text-slate-700 font-bold bg-slate-50">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
            <p className="text-xl tracking-tight">Syncing Career Intelligence Network...</p>
        </div>
    );

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl min-h-screen font-sans bg-slate-50">
            <BackButton fallback="/dashboard" label="Back to Dashboard" />
            
        <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-950 rounded-[3.5rem] p-8 md:p-14 mt-8 mb-10 relative overflow-hidden border border-slate-800 shadow-2xl"
            >
                <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/8 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/5 rounded-full blur-[80px] -ml-32 -mb-32 pointer-events-none"></div>

                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-6">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></span>
                            <span className="text-[10px] font-black text-indigo-300 uppercase tracking-[0.3em]">Neural Vector Map · Live</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-none mb-3">Skill Galaxy</h1>
                        <p className="text-slate-400 font-medium max-w-md">
                            Explore the dynamic neural network of your technical intelligence. Every node synchronized with real-time industry data.
                        </p>
                    </div>

                    <div className="flex gap-4 flex-shrink-0">
                        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-6 text-center min-w-[100px]">
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Total Nodes</p>
                            <p className="text-3xl font-black text-white">{allSkills.length}</p>
                        </div>
                        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-6 text-center min-w-[100px]">
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Mastered</p>
                            <p className="text-3xl font-black text-blue-400">{user?.skills?.length || 0}</p>
                        </div>
                    </div>
                </div>

                {/* Legend */}
                <div className="relative z-10 flex flex-wrap gap-6 mt-8 pt-8 border-t border-slate-800">
                    {[['bg-blue-500 shadow-[0_0_8px_#3b82f6]', 'Mastered'], ['bg-rose-500 shadow-[0_0_8px_#f43f5e]', 'Gap Identified'], ['bg-purple-500 shadow-[0_0_8px_#a855f7]', 'Growth Target']].map(([cls, label]) => (
                        <div key={label} className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${cls}`}></div>
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{label}</span>
                        </div>
                    ))}
                </div>
            </motion.div>

            <div className="grid lg:grid-cols-4 gap-8 h-[700px]">
                <div className="lg:col-span-3 h-full">
                    <GalaxyGraph data={graphData} onNodeClick={handleNodeClick} />
                </div>
                
                <div className="lg:col-span-1 h-full font-sans">
                    <AnimatePresence mode="wait">
                        {selectedNode ? (
                            <motion.div 
                                key={selectedNode.id}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 50 }}
                                className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-100 h-full relative flex flex-col overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-6">
                                    <button onClick={() => setSelectedNode(null)} className="p-2 hover:bg-slate-50 rounded-xl transition-colors text-slate-400 hover:text-slate-600">
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="relative z-10 flex-1">
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className={`w-2.5 h-2.5 rounded-full ${selectedNode.type === 'mastered' ? 'bg-blue-500 shadow-[0_0_8px_#3b82f6]' : selectedNode.type === 'future' ? 'bg-purple-500 shadow-[0_0_8px_#a855f7]' : 'bg-slate-400'}`}></div>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">{selectedNode.type} Skill Vector</span>
                                    </div>
                                    <h2 className="text-4xl font-black text-slate-900 mb-8 tracking-tight">{selectedNode.name}</h2>
                                    
                                    <div className="space-y-8">
                                        <div>
                                            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 font-mono">Intelligence Profile</h4>
                                            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-[9px] font-black uppercase tracking-widest mb-2 inline-block italic border border-slate-200">{selectedNode.category} Module</span>
                                            <p className="text-sm text-slate-600 leading-relaxed font-medium">
                                                {selectedNode.description || `High-performance technical node identified in the career intelligence matrix. Part of the ${selectedNode.category} specialization vector.`}
                                            </p>
                                        </div>

                                        <div className="bg-slate-950 p-6 rounded-3xl shadow-2xl relative overflow-hidden group">
                                            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl -mr-12 -mt-12 group-hover:bg-blue-500/20 transition-all"></div>
                                            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2 font-mono">
                                                <Activity className="w-3.5 h-3.5 text-blue-400" /> Market Synchronization
                                            </h4>
                                            <div className="flex items-end gap-3">
                                                <span className="text-4xl font-black text-white">{selectedNode.demand}%</span>
                                                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest pb-1.5 flex items-center gap-1 font-mono">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Active
                                                </span>
                                            </div>
                                        </div>

                                        <div>
                                            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 font-mono">High-Potential Alignment</h4>
                                            <div className="grid gap-3">
                                                <div className="flex font-bold text-slate-700 text-sm items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all cursor-default">
                                                    <ShieldCheck className="w-4 h-4 text-blue-500" /> Senior System Analyst
                                                </div>
                                                <div className="flex font-bold text-slate-700 text-sm items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all cursor-default">
                                                    <ShieldCheck className="w-4 h-4 text-blue-500" /> Technical Architect
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div 
                                initial={{ opacity: 0 }} 
                                animate={{ opacity: 1 }} 
                                className="bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl border border-slate-800 h-full flex flex-col items-center justify-center text-center text-white relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent pointer-events-none"></div>
                                <div className="p-5 bg-slate-800/80 rounded-3xl mb-8 backdrop-blur-md border border-slate-700">
                                    <Target className="w-12 h-12 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                                </div>
                                <h3 className="text-2xl font-black mb-4 tracking-tight">Quantum Navigator</h3>
                                <p className="text-sm text-slate-400 font-medium leading-relaxed mb-10">Select any skill node in the galaxy to deconstruct its intelligence profile and market synchronization.</p>
                                
                                <div className="space-y-4 w-full">
                                    <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_#3b82f6]"></div>
                                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">User Nodes</span>
                                        </div>
                                        <span className="text-xs font-mono text-slate-400">Stable</span>
                                    </div>
                                    <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_#a855f7]"></div>
                                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">Growth Target</span>
                                        </div>
                                        <span className="text-xs font-mono text-slate-400 italic">High Energy</span>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default SkillGalaxy;
