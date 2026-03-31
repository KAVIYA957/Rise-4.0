import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Target, User, Briefcase, Cpu, CheckCircle2, Save, Loader2 } from 'lucide-react';
import BackButton from '../components/BackButton';
import UserIdentity from '../components/profile/UserIdentity';
import IntelligenceData from '../components/profile/IntelligenceData';
import { motion, AnimatePresence } from 'framer-motion';

const Profile = () => {
    const { user, api, fetchUser } = useContext(AuthContext);
    const [name, setName] = useState('');
    const [careerGoal, setCareerGoal] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [profileData, setProfileData] = useState(null);

    useEffect(() => {
        const fetchProfileData = async () => {
            try {
                const res = await api.get('/auth/me');
                setProfileData(res.data);
                setName(res.data.name);
                setCareerGoal(res.data.careerGoal || 'Software Engineer');
            } catch (err) {
                console.error("Failed to load profile", err);
            }
        };
        fetchProfileData();
    }, [api]);

    const handleSave = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.put('/auth/profile', { name, careerGoal });
            await fetchUser();
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
        } catch (err) {
            console.error("Failed to update profile");
        }
        setLoading(false);
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl min-h-screen font-sans">
            <BackButton fallback="/dashboard" label="Back to Dashboard" />
            
            {/* Hero Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-950 rounded-[3.5rem] p-8 md:p-14 mt-8 mb-10 relative overflow-hidden border border-slate-800 shadow-2xl"
            >
                <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-600/8 rounded-full blur-[120px] -mr-40 -mt-40 pointer-events-none"></div>
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-6">
                            <User className="w-4 h-4 text-emerald-400" />
                            <span className="text-[10px] font-black text-emerald-300 uppercase tracking-[0.3em]">Identity Module</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-none mb-3">Identity Calibration</h1>
                        <p className="text-slate-400 font-medium max-w-md">Configure your career identity vector and re-calibrate your intelligence gaps relative to industry demand.</p>
                    </div>

                    {/* Stats */}
                    <div className="flex gap-4 flex-shrink-0">
                        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-5 text-center min-w-[90px]">
                            <div className="flex justify-center mb-2 text-blue-400"><Cpu className="w-5 h-5" /></div>
                            <p className="text-2xl font-black text-white">{user?.skills?.length || 0}</p>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-0.5">Skills</p>
                        </div>
                        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-5 text-center min-w-[90px]">
                            <div className="flex justify-center mb-2 text-emerald-400"><Target className="w-5 h-5" /></div>
                            <p className="text-2xl font-black text-white">{user?.careerScore || 0}</p>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-0.5">DNA Score</p>
                        </div>
                    </div>
                </div>

                {/* Success toast */}
                <AnimatePresence>
                    {success && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="relative z-10 mt-6 flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 px-5 py-3 rounded-2xl text-xs font-black uppercase tracking-widest w-fit"
                        >
                            <CheckCircle2 className="w-4 h-4" />
                            Identity vector updated successfully.
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            <UserIdentity 
                name={name} setName={setName} 
                careerGoal={careerGoal} setCareerGoal={setCareerGoal} 
                handleSave={handleSave} 
                loading={loading} 
                success={success} 
            />

            <IntelligenceData user={user} />
        </div>
    );
};

export default Profile;
