import { UploadCloud, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const UploadZone = ({ file, setFile, handleUpload, loading }) => {
    return (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-blue-500/5 border border-slate-100 mb-10 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            
            <form onSubmit={handleUpload} className="relative z-10">
                <div role="button" className="border-2 border-dashed border-slate-200 rounded-[2.5rem] p-12 hover:border-blue-500 hover:bg-blue-50/30 transition-all cursor-pointer relative">
                    <input 
                        id="resume-upload"
                        type="file" 
                        accept=".pdf,.docx"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                        onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                                setFile(e.target.files[0]);
                            }
                        }}
                    />
                    <div className="flex flex-col items-center">
                        <div className="w-20 h-20 bg-blue-600/10 rounded-3xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                            <UploadCloud className="w-10 h-10" />
                        </div>
                        <p className="text-xl font-black text-slate-900 mb-2">
                            {file ? file.name : 'Click or drag your resume here'}
                        </p>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Supported formats: PDF, DOCX (Max 5MB)</p>
                    </div>
                </div>
                
                <button 
                    type="submit" 
                    disabled={loading || !file}
                    className="mt-10 px-12 py-5 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 hover:scale-105 transition-all shadow-xl shadow-blue-500/20 disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed w-full md:w-auto text-sm uppercase tracking-widest flex items-center justify-center gap-3 group"
                >
                    {loading ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            Neural Decomposition Active...
                        </>
                    ) : (
                        <>
                            Extract Career Metrics
                            <Zap className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors animate-pulse" />
                        </>
                    )}
                </button>
            </form>
        </motion.div>
    );
};

export default UploadZone;
