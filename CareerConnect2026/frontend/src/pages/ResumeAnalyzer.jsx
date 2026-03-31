import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import BackButton from '../components/BackButton';
import UploadZone from '../components/analyzer/UploadZone';
import AnalysisResult from '../components/analyzer/AnalysisResult';
import { Cpu, Zap, Search, ShieldCheck, Info } from 'lucide-react';

const ScanningEffect = () => {
    const [statusIdx, setStatusIdx] = useState(0);
    const statuses = [
        "Initializing Neural Parse...",
        "Deconstructing Document Vectors...",
        "Calibrating Skill Matrices...",
        "Computing Career DNA Alignment...",
        "Finalizing Intelligence Report..."
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setStatusIdx(prev => (prev + 1) % statuses.length);
        }, 1500);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center p-12 py-20 bg-white rounded-[3rem] shadow-2xl border border-slate-100 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-50/30 to-transparent"></div>
            
            <div className="relative mb-12">
                <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="w-48 h-48 border-4 border-dashed border-blue-200 rounded-full flex items-center justify-center"
                >
                    <div className="w-40 h-40 border-4 border-blue-500/20 rounded-full flex items-center justify-center">
                        <div className="w-32 h-32 bg-blue-600/10 rounded-full blur-xl animate-pulse"></div>
                    </div>
                </motion.div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <Cpu className="w-12 h-12 text-blue-600 animate-bounce" />
                </div>
                
                {/* Scanning Bar */}
                <motion.div 
                    animate={{ y: [0, 160, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_15px_#3b82f6] z-10"
                />
            </div>

            <div className="text-center relative z-10">
                <AnimatePresence mode="wait">
                    <motion.p 
                        key={statusIdx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-lg font-black text-slate-900 mb-2 tracking-tight"
                    >
                        {statuses[statusIdx]}
                    </motion.p>
                </AnimatePresence>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Nexus Security: Active
                </p>
            </div>
            
            <div className="mt-10 flex gap-2">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" style={{ animationDelay: `${i * 200}ms` }}></div>
                ))}
            </div>
        </div>
    );
};

const ResumeAnalyzer = () => {
    const { api, fetchUser } = useContext(AuthContext);
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return;

        setLoading(true);
        setError(null);
        const formData = new FormData();
        formData.append('resume', file);

        try {
            const res = await api.post('/resume/analyze', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            // Simulate extra analysis time for visual impact
            await new Promise(r => setTimeout(r, 4500));
            setResult(res.data);
            await fetchUser();
        } catch (err) {
            console.error(err);
            const msg = err?.response?.data?.msg || err?.response?.data?.error || err?.message || 'Failed to analyze resume';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl min-h-screen">
            <BackButton fallback="/dashboard" label="Back to Dashboard" />
            
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-10 mt-8 bg-slate-950 text-white p-10 md:p-14 rounded-[3.5rem] relative overflow-hidden border border-slate-800 shadow-2xl"
            >
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/5 rounded-full blur-[80px] -ml-32 -mb-32 pointer-events-none"></div>
                <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                        <Zap className="w-3.5 h-3.5 text-blue-400" />
                        <span className="text-[10px] font-black text-blue-300 uppercase tracking-[0.3em]">Intelligence Module v2</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter leading-none">AI Resume Deconstruction</h1>
                    <p className="text-slate-400 font-medium max-w-xl mx-auto leading-relaxed">
                        Upload your professional document to initialize the neural parse and compute your career trajectory vectors against the market index.
                    </p>
                    <div className="flex items-center justify-center gap-8 mt-8 pt-8 border-t border-slate-800">
                        {[['< 5s', 'Analysis Time'], ['98%', 'Extract Accuracy'], ['Real-time', 'Market Matching']].map(([val, label]) => (
                            <div key={label} className="text-center">
                                <p className="text-xl font-black text-white">{val}</p>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">{label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {error && (
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-8 rounded-3xl border border-rose-200 bg-rose-50 px-6 py-5 text-rose-700 font-bold flex items-center gap-3"
                >
                    <Info className="w-5 h-5 flex-shrink-0" />
                    {error}
                </motion.div>
            )}

            {loading ? (
                <ScanningEffect />
            ) : !result ? (
                <UploadZone file={file} setFile={setFile} handleUpload={handleUpload} loading={loading} />
            ) : (
                <AnalysisResult result={result} />
            )}
        </div>
    );
};

export default ResumeAnalyzer;
