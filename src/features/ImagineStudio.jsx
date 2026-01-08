import React, { useState } from 'react';

const ImagineStudio = () => {
    const [activeStudio, setActiveStudio] = useState(null);

    const studios = [
        {
            id: 'art',
            name: 'Art Plate',
            icon: '🎨',
            desc: 'Creative Documentation',
            color: '#7afcff',
            detail: 'Document your artistic vision and create unique art plates.'
        },
        {
            id: 'sound',
            name: 'Imagination Songs',
            icon: '🎵',
            desc: 'Sonic Creation',
            color: '#ff7eb9',
            detail: 'Compose and generate original songs driven by your vibe.'
        },
        {
            id: 'visual',
            name: 'Imagination Videos',
            icon: '🎬',
            desc: 'Visual Generation',
            color: '#feff9c',
            detail: 'Generate high-fidelity videos from your imagination.'
        },
        {
            id: 'board',
            name: 'Imagination Boards',
            icon: '📋',
            desc: 'Architect & Crate',
            color: '#9cafff',
            detail: 'Design and curate bespoke imagination boards.'
        }
    ];

    if (activeStudio) {
        const studio = studios.find(s => s.id === activeStudio);
        return (
            <div className="w-full space-y-10 animate-in fade-in slide-in-from-bottom duration-700">
                <div className="flex items-center gap-6 justify-between border-b border-white/10 pb-6">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setActiveStudio(null)}
                            className="w-10 h-10 rounded-full glass-effect flex items-center justify-center hover:bg-white/10 transition-colors"
                        >
                            ←
                        </button>
                        <div className="text-3xl">{studio.icon}</div>
                        <div className="text-left">
                            <h2 className="text-xl font-black text-white">{studio.name}</h2>
                            <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold">{studio.desc}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-[9px] text-white/40 uppercase font-black">Neural Engine Active</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="glass-effect rounded-[40px] p-10 border border-white/10 aspect-video flex flex-col items-center justify-center relative group cursor-crosshair overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent" />
                        <div className="relative z-10 flex flex-col items-center gap-4">
                            <div className="w-20 h-20 rounded-full border-2 border-dashed border-white/20 animate-spin-slow flex items-center justify-center">
                                <span className="text-4xl group-hover:scale-125 transition-transform">{studio.icon}</span>
                            </div>
                            <p className="text-white/40 text-sm italic font-light">Interactive {studio.name} Module Initialization...</p>
                        </div>
                        {/* Simulated UI elements */}
                        <div className="absolute top-6 right-6 flex gap-2">
                            <div className="w-2 h-2 rounded-full bg-white/20" />
                            <div className="w-2 h-2 rounded-full bg-white/20" />
                            <div className="w-20 h-1 bg-white/10 rounded-full" />
                        </div>
                    </div>

                    <div className="space-y-6 text-left">
                        <div className="glass-effect p-8 rounded-[32px] border border-white/5 space-y-4">
                            <h3 className="text-white font-bold tracking-tight text-lg">Control Surface</h3>
                            <div className="space-y-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="space-y-2">
                                        <div className="flex justify-between text-[10px] text-white/30 uppercase font-black">
                                            <span>Parameter 0{i}</span>
                                            <span>{40 + i * 20}%</span>
                                        </div>
                                        <div className="w-full h-1 bg-white/5 rounded-full">
                                            <div className="h-full bg-white/20 rounded-full" style={{ width: `${40 + i * 20}%` }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <button className="btn btn-primary btn-outline rounded-2xl h-16 text-xs uppercase tracking-widest font-black">Reset Flow</button>
                            <button className="btn btn-primary rounded-2xl h-16 shadow-xl shadow-primary/20 text-xs uppercase tracking-widest font-black">Generate</button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full space-y-12 animate-in fade-in zoom-in duration-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {studios.map((s, i) => (
                    <div
                        key={s.id}
                        onClick={() => setActiveStudio(s.id)}
                        className="group relative glass-effect p-8 rounded-[48px] border border-white/5 hover:border-white/20 transition-all duration-500 cursor-pointer overflow-hidden flex flex-col items-start text-left gap-6 h-64"
                    >
                        <div
                            className="absolute -top-12 -right-12 w-40 h-40 blur-[80px] opacity-10 group-hover:opacity-30 transition-opacity duration-700"
                            style={{ backgroundColor: s.color }}
                        />
                        <div className="w-16 h-16 rounded-[24px] bg-white/5 flex items-center justify-center text-4xl shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 border border-white/10">
                            {s.icon}
                        </div>
                        <div className="space-y-2 relative z-10">
                            <h3 className="text-2xl font-black text-white tracking-tight">{s.name}</h3>
                            <p className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-bold">{s.desc}</p>
                            <p className="text-xs text-white/20 mt-4 leading-relaxed line-clamp-2">{s.detail}</p>
                        </div>
                        <div className="mt-auto self-end opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all text-white/40 text-[10px] font-black uppercase tracking-widest">
                            Enter Studio →
                        </div>
                    </div>
                ))}
            </div>

            <div className="glass-effect p-10 rounded-[32px] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 border-dashed">
                <div className="text-left space-y-2">
                    <h3 className="text-white font-black text-xl italic tracking-tighter">Your Imagination is the only Limit.</h3>
                    <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Project Deepmind • Creative Engine v2.0</p>
                </div>
                <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center opacity-50">✨</div>
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center opacity-50">♾️</div>
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center opacity-50">🧠</div>
                </div>
            </div>
        </div>
    );
};

export default ImagineStudio;
