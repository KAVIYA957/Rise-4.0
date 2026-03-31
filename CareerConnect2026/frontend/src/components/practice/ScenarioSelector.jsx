import { motion } from 'framer-motion';
import { Terminal, Cpu, Database, Layout } from 'lucide-react';

const ScenarioSelector = ({ scenarios, currentScenario, setCurrentScenario, setMode }) => {
    const icons = {
        'React & Frontend': <Layout className="w-6 h-6" />,
        'Node.js & Backend': <Terminal className="w-6 h-6" />,
        'System Design': <Cpu className="w-6 h-6" />,
        'Databases': <Database className="w-6 h-6" />
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-2 gap-4 mb-8">
            {scenarios.map(s => (
                <button 
                key={s.id}
                onClick={() => setCurrentScenario(s)}
                className={`p-6 rounded-3xl border-2 text-left transition-all flex items-start gap-4 ${currentScenario?.id === s.id ? 'border-blue-500 bg-blue-50 shadow-lg shadow-blue-500/10' : 'border-slate-100 bg-white hover:border-slate-200'}`}
                >
                <div className={`p-3 rounded-2xl ${currentScenario?.id === s.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                    {icons[s.title] || <Terminal className="w-6 h-6" />}
                </div>
                <div>
                    <h3 className="font-bold text-slate-900">{s.title}</h3>
                    <p className="text-sm text-slate-500 mt-1">{s.questions.length} Questions • Medium Difficulty</p>
                </div>
                </button>
            ))}
            
            <button 
                onClick={() => setMode('chat')}
                className="md:col-span-2 mt-4 bg-slate-900 text-white font-bold py-4 rounded-[2rem] hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 flex items-center justify-center gap-2"
                disabled={!currentScenario}
            >
                Initialize Simulation Engine <Terminal className="w-5 h-5" />
            </button>
        </motion.div>
    );
};

export default ScenarioSelector;
