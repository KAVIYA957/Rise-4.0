import React, { useRef, useMemo, useCallback } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import * as d3 from 'd3-force';

const GalaxyGraph = ({ data, onNodeClick }) => {
    const fgRef = useRef();

    // Visual configuration for different node types
    const nodeConfig = {
        mastered: { color: '#60a5fa', shadow: '#3b82f6', size: 9, label: 'Mastered' },
        missing: { color: '#475569', shadow: '#1e293b', size: 7, label: 'Gap' },
        future: { color: '#c084fc', shadow: '#a855f7', size: 12, label: 'Target', glow: true }
    };

    const paintNode = useCallback((node, ctx, globalScale) => {
        const config = nodeConfig[node.type] || nodeConfig.mastered;
        const label = node.id;
        const fontSize = 12 / globalScale;
        
        ctx.font = `bold ${fontSize}px "Outfit", sans-serif`;

        // Draw shadow glow for atmospheric effect
        ctx.shadowBlur = config.glow ? 25 : 15;
        ctx.shadowColor = config.shadow;

        // Draw node circle (the "Star")
        ctx.beginPath();
        ctx.arc(node.x, node.y, config.size, 0, 2 * Math.PI, false);
        ctx.fillStyle = config.color;
        ctx.fill();

        // Add a secondary pulse ring for future/target nodes
        if (config.glow) {
            ctx.beginPath();
            ctx.arc(node.x, node.y, config.size + 4, 0, 2 * Math.PI, false);
            ctx.strokeStyle = `${config.color}44`;
            ctx.lineWidth = 2;
            ctx.stroke();
        }

        // Reset shadow for text to keep it sharp
        ctx.shadowBlur = 0;

        // Draw label with background for readability
        const textWidth = ctx.measureText(label).width;
        ctx.fillStyle = 'rgba(2, 6, 23, 0.8)';
        ctx.fillRect(node.x - textWidth/2 - 4, node.y + config.size + 4, textWidth + 8, fontSize + 4);
        
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(label, node.x, node.y + config.size + 6);
    }, []);

    return (
        <div className="w-full h-full bg-slate-950 rounded-[2.5rem] border border-slate-800/50 overflow-hidden relative group shadow-2xl">
            {/* Background Space Dust & Nebula Effect */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[140px] opacity-40"></div>
                <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[120px] opacity-30"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-radial-gradient from-blue-500/5 via-transparent to-transparent opacity-50"></div>
            </div>

            <div className="absolute top-8 left-8 z-10 flex flex-col gap-3">
                <div className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-400 shadow-[0_0_8px_#3b82f6]"></div>
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest font-mono">Quantum Nodes</span>
                </div>
                <div className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md text-purple-400">
                    <div className="w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_8px_#a855f7]"></div>
                    <span className="text-[10px] font-bold uppercase tracking-widest font-mono">Evolution Path</span>
                </div>
            </div>

            <ForceGraph2D
                ref={fgRef}
                graphData={data}
                nodeCanvasObject={paintNode}
                nodeRelSize={6}
                linkColor={() => '#1e293b'}
                linkWidth={link => link.isPath ? 3 : 1}
                linkDirectionalParticles={4}
                linkDirectionalParticleSpeed={0.005}
                linkDirectionalParticleColor={link => link.isPath ? '#a855f7' : '#334155'}
                linkDirectionalParticleWidth={link => link.isPath ? 4 : 0}
                backgroundColor="#020617"
                onNodeClick={onNodeClick}
                cooldownTicks={100}
                d3VelocityDecay={0.1}
                d3AlphaDecay={0.01}
            />
            
            <div className="absolute bottom-8 right-8 z-10 flex items-center gap-4">
                <div className="text-slate-500 text-[9px] font-bold uppercase tracking-[0.2em] font-mono pointer-events-none bg-slate-900/50 px-4 py-2 rounded-lg border border-slate-800/50 backdrop-blur-sm">
                    Neural Engine v4.0.2 // Active
                </div>
            </div>
        </div>
    );
};

export default GalaxyGraph;
