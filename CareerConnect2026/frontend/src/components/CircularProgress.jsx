import React from 'react';
import { motion } from 'framer-motion';

const CircularProgress = ({ percentage = 0, label = "Match Score", size = 180, strokeWidth = 12, dark = true }) => {
    // Rebuilding using SVG progress logic as requested
    // Formula:
    // circumference = 2 * PI * radius
    // strokeDasharray = circumference
    // strokeDashoffset = circumference * (1 - percentage/100)
    
    const radius = (size - strokeWidth) / 2;
    const center = size / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference * (1 - percentage / 100);

    return (
        <div className="flex flex-col items-center justify-center font-sans">
            <div className="relative" style={{ width: size, height: size }}>
                {/* SVG for the Progress Ring */}
                <svg 
                    className="transform -rotate-90 w-full h-full drop-shadow-2xl" 
                    viewBox={`0 0 ${size} ${size}`}
                >
                    {/* Background Track - Subtle & Elegant */}
                    <circle
                        cx={center}
                        cy={center}
                        r={radius}
                        stroke={dark ? "rgba(241, 245, 249, 0.1)" : "rgba(15, 23, 42, 0.05)"}
                        strokeWidth={strokeWidth}
                        fill="transparent"
                    />
                    
                    {/* Progress Fill - Dynamic Gradient Feel */}
                    <motion.circle
                        cx={center}
                        cy={center}
                        r={radius}
                        stroke="url(#progressGradient)"
                        strokeWidth={strokeWidth}
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: strokeDashoffset }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        fill="transparent"
                        strokeLinecap="round"
                    />
                    
                    {/* Gradient Definition */}
                    <defs>
                        <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#3b82f6" /> {/* blue-500 */}
                            <stop offset="100%" stopColor="#8b5cf6" /> {/* violet-500 */}
                        </linearGradient>
                    </defs>
                </svg>
                
                {/* Center Content - High Contrast & Modern */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <motion.span 
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                        className={`text-4xl font-black tracking-tighter ${dark ? 'text-white' : 'text-slate-900'}`}
                    >
                        {percentage}%
                    </motion.span>
                    <span className={`text-[10px] font-bold uppercase tracking-[0.2em] mt-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                        {label}
                    </span>
                </div>

                {/* Outer Glow Effect */}
                <div 
                    className="absolute inset-0 rounded-full blur-3xl -z-10 opacity-20 bg-blue-500 transition-all duration-1000"
                    style={{ transform: `scale(${0.8 + (percentage / 200)})` }}
                ></div>
            </div>
        </div>
    );
};

export default CircularProgress;
