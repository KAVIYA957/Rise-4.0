import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import JobCard from '../components/JobCard';
import { Search, Briefcase, SlidersHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
import BackButton from '../components/BackButton';

const Jobs = () => {
    const { api } = useContext(AuthContext);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const res = await api.get('/jobs');
                setJobs(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, [api]);

    const filteredJobs = jobs.filter(job => 
        job.title.toLowerCase().includes(search.toLowerCase()) || 
        job.company.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl min-h-screen">
            <BackButton fallback="/dashboard" label="Back to Dashboard" />

            {/* Hero Header */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-950 rounded-[3.5rem] p-8 md:p-14 mt-8 mb-10 relative overflow-hidden border border-slate-800 shadow-2xl"
            >
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/8 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none"></div>
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6">
                            <Briefcase className="w-4 h-4 text-blue-400" />
                            <span className="text-[10px] font-black text-blue-300 uppercase tracking-[0.3em]">Market Board</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-none mb-3">Opportunity Nexus</h1>
                        <p className="text-slate-400 font-medium max-w-md">
                            AI-matched opportunities scored against your career vector. Apply smarter, not harder.
                        </p>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-6 text-center min-w-[120px] flex-shrink-0">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Live Openings</p>
                        <p className="text-4xl font-black text-white">{loading ? '—' : jobs.length}</p>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="relative mt-10 z-10">
                    <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-500" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-14 pr-6 py-5 bg-slate-900 border border-slate-700 text-white rounded-2xl leading-5 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 text-sm font-medium transition-all"
                        placeholder="Search by title, company..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </motion.div>

            {/* Results Header */}
            {!loading && (
                <div className="flex items-center justify-between mb-6">
                    <p className="text-sm font-bold text-slate-500">
                        Showing <span className="text-slate-900 font-black">{filteredJobs.length}</span> opportunity vectors
                        {search && <span className="text-blue-600"> matching "{search}"</span>}
                    </p>
                    <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest">
                        <SlidersHorizontal className="w-4 h-4" />
                        Sorted by AI Match Score
                    </div>
                </div>
            )}

            {loading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="h-72 bg-slate-100 animate-pulse rounded-[2.5rem]"></div>
                    ))}
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredJobs.map((job, idx) => (
                        <JobCard key={job._id} job={job} delay={idx * 0.05} />
                    ))}
                    {filteredJobs.length === 0 && (
                        <div className="col-span-full text-center py-32 bg-white rounded-[3rem] border border-slate-100">
                            <Search className="w-16 h-16 text-slate-200 mx-auto mb-6" />
                            <p className="text-xl font-black text-slate-900 mb-2">No vectors matched</p>
                            <p className="text-slate-500 font-medium">Try a different search term to expand your signal.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Jobs;
