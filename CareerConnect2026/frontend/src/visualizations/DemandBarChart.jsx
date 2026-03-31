import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

const DemandBarChart = ({ data }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col"
        >
            <div className="flex items-center gap-3 w-full mb-8">
                <div className="p-3 bg-blue-100 rounded-2xl text-blue-600">
                    <Activity className="w-6 h-6" />
                </div>
                <div>
                    <h2 className="text-xl font-black text-slate-900 leading-none">Market Demand Sync</h2>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Global Proficiency Benchmarking</p>
                </div>
            </div>
            
            <div className="w-full h-[350px] mt-auto relative">
                <ResponsiveContainer width="99%" height="100%" minWidth={0}>
                    <BarChart data={data} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11, fontWeight: 700 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: '#64748b', fontSize: 11, fontWeight: 700 }} axisLine={false} tickLine={false} />
                        <Tooltip 
                            cursor={{ fill: '#f8fafc' }} 
                            contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }} 
                        />
                        <Bar 
                            dataKey="proficiency" 
                            fill="#3b82f6" 
                            radius={[12, 12, 12, 12]} 
                            barSize={32}
                            background={{ fill: '#f1f5f9', radius: 12 }}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="mt-8 flex items-center justify-between p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                <span className="text-sm font-bold text-blue-900">Aggregate Score</span>
                <span className="text-xl font-black text-blue-600">Stable</span>
            </div>
        </motion.div>
    );
};

export default DemandBarChart;
