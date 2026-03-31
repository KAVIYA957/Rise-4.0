import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, DollarSign, Building } from 'lucide-react';

const JobCard = ({ job, delay = 0 }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all relative overflow-hidden"
        >
            {job.matchScore !== undefined && (
                <div className={`absolute top-0 right-0 px-4 py-1 text-sm font-bold rounded-bl-xl text-white ${
                    job.matchScore >= 70 ? 'bg-green-500' : job.matchScore >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                }`}>
                    {job.matchScore}% Match
                </div>
            )}
            
            <h3 className="text-xl font-bold text-slate-900 mb-1 mt-2">{job.title}</h3>
            
            <div className="flex items-center text-slate-600 gap-4 mb-4 text-sm mt-3">
                <span className="flex items-center gap-1"><Building className="w-4 h-4" /> {job.company}</span>
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location || 'Remote'}</span>
                <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" /> {job.salary || 'Not specified'}</span>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-4">
                {job.skillsRequired.slice(0, 4).map((skill, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-100">
                        {skill}
                    </span>
                ))}
            </div>

            {job.missingSkills && job.missingSkills.length > 0 && job.matchScore < 100 && (
                <div className="mb-6 bg-rose-50/50 p-3 rounded-xl border border-rose-100/50">
                    <p className="text-[10px] font-bold text-rose-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span> Technical Gaps
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                        {job.missingSkills.slice(0, 3).map((skill, index) => (
                            <span key={index} className="text-[10px] font-bold text-rose-700 bg-rose-100/50 px-2 py-0.5 rounded-md">
                                {skill}
                            </span>
                        ))}
                        {job.missingSkills.length > 3 && (
                            <span className="text-[10px] font-bold text-rose-400">+{job.missingSkills.length - 3} more</span>
                        )}
                    </div>
                </div>
            )}
            
            <div className="flex gap-4 items-center">
                <Link 
                    to={`/jobs/${job._id}`} 
                    className="flex-1 text-center py-2.5 bg-slate-100 text-slate-800 font-bold rounded-xl hover:bg-slate-200 transition-all text-sm"
                >
                    View Details
                </Link>
                <button 
                    onClick={() => window.location.href = `/jobs/${job._id}`}
                    className="flex-1 text-center py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all text-sm shadow-lg shadow-blue-500/20"
                >
                    Apply Now
                </button>
            </div>
        </motion.div>
    );
};

export default JobCard;
