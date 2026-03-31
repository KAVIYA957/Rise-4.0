import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Building2, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BackButton from '../components/BackButton';
import NeuralHero from '../components/landing/NeuralHero';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const success = await login(email, password);
        if (success) {
            navigate('/dashboard');
        } else {
            setError('Email or password is incorrect. Please try again.');
        }
    };

    const handleDemoLogin = async () => {
        setError('');
        const success = await login('kaviya123@gmail.com', 'kaviya123');
        if (success) {
            navigate('/dashboard');
        } else {
            setError('Demo login failed. Make sure the backend is running and the database is seeded.');
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col relative overflow-hidden">
            <NeuralHero />
            <BackButton fallback="/home" label="Back to Home" />
            
            <div className="flex-grow flex items-center justify-center px-4 py-12 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-md bg-white rounded-[40px] shadow-2xl shadow-blue-500/10 border border-slate-100 p-8 md:p-12 relative overflow-hidden"
                >
                    <div className="absolute top-0 left-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -ml-16 -mt-16 pointer-events-none"></div>
                    
                    <div className="relative z-10 flex flex-col items-center mb-10">
                        <div className="w-16 h-16 bg-blue-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-blue-600/30 mb-6">
                            <ShieldCheck className="w-8 h-8" />
                        </div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tighter text-center">Neural Login</h2>
                        <p className="text-slate-500 mt-2 font-medium text-center italic">Initialize your professional vector.</p>
                    </div>

                    <AnimatePresence mode="wait">
                        {error && (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="mb-6 bg-rose-50 border border-rose-100 text-rose-600 p-4 rounded-2xl text-xs font-bold flex items-center gap-3"
                            >
                                <AlertCircle className="w-4 h-4" />
                                {error}
                            </motion.div>
                        )}
                    </AnimatePresence>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 pl-1">Vector Entity (Email)</label>
                            <input 
                                type="email" 
                                className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-slate-50/50 font-medium"
                                placeholder="name@company.com"
                                value={email} onChange={e => setEmail(e.target.value)} required 
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 pl-1">Access Cipher</label>
                            <input 
                                type="password" 
                                className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-slate-50/50 font-medium"
                                placeholder="••••••••"
                                value={password} onChange={e => setPassword(e.target.value)} required 
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl hover:bg-blue-700 transition-all transform hover:scale-[1.01] active:scale-[0.99] shadow-xl shadow-blue-900/10 flex items-center justify-center gap-2 mt-4 text-xs uppercase tracking-widest">
                            Sync Identity <ArrowRight className="w-5 h-5" />
                        </button>
                    </form>

                    <div className="mt-8 flex items-center gap-4">
                        <hr className="flex-grow border-slate-100" />
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Sandbox</span>
                        <hr className="flex-grow border-slate-100" />
                    </div>

                    <button 
                        onClick={handleDemoLogin} 
                        className="mt-6 w-full bg-slate-50 border border-slate-100 text-slate-500 font-black py-4 rounded-2xl hover:bg-slate-100 hover:text-slate-900 transition-all flex items-center justify-center gap-3 text-[10px] uppercase tracking-widest group"
                    >
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        Launch Internship Demo
                    </button>

                    <p className="mt-10 text-center text-slate-400 text-xs font-bold">
                        Anomaly? <Link to="/register" className="text-blue-600 font-black hover:underline uppercase tracking-tighter">Establish Node</Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
