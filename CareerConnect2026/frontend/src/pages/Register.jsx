import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import BackButton from '../components/BackButton';
import NeuralHero from '../components/landing/NeuralHero';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(name, email, password);
            navigate('/dashboard');
        } catch (err) {
            alert('Registration failed. Try a different email.');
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
                    className="w-full max-w-md bg-white rounded-[40px] shadow-2xl shadow-purple-500/10 border border-slate-100 p-8 md:p-12 relative overflow-hidden"
                >
                    <div className="absolute top-0 left-0 w-32 h-32 bg-purple-50 rounded-full blur-3xl -ml-16 -mt-16 pointer-events-none"></div>
                    
                    <div className="relative z-10 flex flex-col items-center mb-10">
                        <div className="w-16 h-16 bg-purple-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-purple-600/30 mb-6">
                            <Sparkles className="w-8 h-8" />
                        </div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tighter text-center">Join Intelligence</h2>
                        <p className="text-slate-500 mt-2 font-medium text-center italic">Initialize your professional trajectory.</p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 pl-1">Biological Identity</label>
                            <input 
                                type="text" 
                                className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 transition-all bg-slate-50/50 font-medium"
                                placeholder="John Doe"
                                value={name} onChange={e => setName(e.target.value)} required 
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 pl-1">Vector ID (Email)</label>
                            <input 
                                type="email" 
                                className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 transition-all bg-slate-50/50 font-medium"
                                placeholder="name@company.com"
                                value={email} onChange={e => setEmail(e.target.value)} required 
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 pl-1">Security Cipher</label>
                            <input 
                                type="password" 
                                className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 transition-all bg-slate-50/50 font-medium"
                                placeholder="••••••••"
                                value={password} onChange={e => setPassword(e.target.value)} required 
                        />
                        </div>
                        <button type="submit" className="w-full bg-purple-600 text-white font-black py-4 rounded-2xl hover:bg-purple-700 transition-all transform hover:scale-[1.01] active:scale-[0.99] shadow-xl shadow-purple-900/10 flex items-center justify-center gap-2 mt-4 text-xs uppercase tracking-widest">
                            Establish Node <ArrowRight className="w-5 h-5" />
                        </button>
                    </form>

                    <p className="mt-10 text-center text-slate-400 text-xs font-bold">
                        Already synced? <Link to="/login" className="text-purple-600 font-black hover:underline uppercase tracking-tighter">Access Neural Portal</Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Register;
