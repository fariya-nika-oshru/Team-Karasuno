import React from 'react';

const ProfileDashboard = ({ onBack, moodHistory = [], onNavigateFeature }) => {
    // Pie Chart Data based on moodHistory
    const latestMood = moodHistory[moodHistory.length - 1] || 50;
    const pieData = [
        { label: 'Mood', value: latestMood, color: '#ff7eb9' },
        { label: 'Exploration', value: 100 - latestMood - 15, color: '#7afcff' },
        { label: 'Interest', value: 15, color: '#feff9c' },
    ];

    const recommendations = [
        {
            category: 'Gym',
            icon: '💪',
            items: ['Nearby: Iron Peak', 'Pro: Carbon Grips', 'Vibe: Power Lofi'],
            color: '#ff9c9c'
        },
        {
            category: 'City',
            icon: '🌃',
            items: ['Spot: Neon Roof', 'Event: Synth Night', 'Mood: High Energy'],
            color: '#9cafff'
        },
        {
            category: 'Nature',
            icon: '🌲',
            items: ['Trail: Pine Valley', 'Book: Walden', 'Vibe: Forest Rain'],
            color: '#c2ff9c'
        }
    ];

    const similarUsers = [
        { name: 'Alex', match: '98%', icon: '🦊', mood: 'Chill' },
        { name: 'Sarah', match: '92%', icon: '🎨', mood: 'Creative' },
        { name: 'Mike', match: '85%', icon: '🎧', mood: 'Focused' },
        { name: 'Luna', match: '81%', icon: '🌙', mood: 'Dreamy' }
    ];

    return (
        <div className="w-full max-w-5xl mx-auto animate-in fade-in zoom-in duration-700 pt-8 pb-32">
            <div className="glass-effect rounded-[40px] p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden backdrop-blur-3xl">
                {/* Subtle Background Glows */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] -z-10" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 blur-[120px] -z-10" />

                {/* Header (Minimalist) */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
                    <div className="flex items-center gap-6">
                        <div className="w-20 h-20 rounded-[28px] bg-gradient-to-tr from-primary to-accent p-1 shadow-2xl">
                            <div className="w-full h-full rounded-[25px] bg-slate-900 flex items-center justify-center overflow-hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                        <div className="text-left">
                            <h1 className="text-3xl font-black text-white tracking-tight">Explorer Dashboard</h1>
                            <p className="text-white/30 uppercase tracking-[0.2em] text-[10px] font-bold">Zen Level 12 • UID: 9942</p>
                        </div>
                    </div>
                    <button
                        onClick={onBack}
                        className="btn btn-ghost border-white/5 rounded-full px-6 text-white/40 hover:text-white transition-all text-xs tracking-widest uppercase"
                    >
                        ← Exit
                    </button>
                </div>

                {/* Row 1: Daily Activity (Orbital Core Overhaul) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    <div className="glass-effect rounded-[32px] p-8 border border-white/5 flex flex-col md:flex-row items-center gap-10 bg-gradient-to-br from-white/[0.02] to-transparent">
                        {/* Orbital activity Core */}
                        <div className="relative w-48 h-48 group/core">
                            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                {/* Base track rings */}
                                <circle cx="50" cy="50" r="42" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.05" />
                                <circle cx="50" cy="50" r="32" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.05" />
                                <circle cx="50" cy="50" r="22" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.05" />

                                {/* Interactive Arcs (Concentric) */}
                                {/* Outer: Mood */}
                                <circle
                                    cx="50" cy="50" r="42" fill="none"
                                    stroke={pieData[0].color} strokeWidth="6"
                                    strokeDasharray={`${pieData[0].value * 2.64} 264`}
                                    strokeLinecap="round"
                                    className="transition-all duration-1000 shadow-[0_0_15px_rgba(255,126,185,0.4)]"
                                    style={{ filter: `drop-shadow(0 0 8px ${pieData[0].color}66)` }}
                                />

                                {/* Middle: Exploration */}
                                <circle
                                    cx="50" cy="50" r="32" fill="none"
                                    stroke={pieData[1].color} strokeWidth="6"
                                    strokeDasharray={`${pieData[1].value * 2} 201`}
                                    strokeLinecap="round"
                                    className="transition-all duration-1000"
                                    style={{ filter: `drop-shadow(0 0 8px ${pieData[1].color}66)` }}
                                />

                                {/* Inner: Interest */}
                                <circle
                                    cx="50" cy="50" r="22" fill="none"
                                    stroke={pieData[2].color} strokeWidth="6"
                                    strokeDasharray={`${pieData[2].value * 1.38} 138`}
                                    strokeLinecap="round"
                                    className="transition-all duration-1000"
                                    style={{ filter: `drop-shadow(0 0 8px ${pieData[2].color}66)` }}
                                />

                                {/* Central Core Pulse */}
                                <circle cx="50" cy="50" r="12" fill="white" fillOpacity="0.05" className="animate-pulse" />
                            </svg>

                            {/* Center Overlay */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span className="text-white/20 text-[7px] font-black uppercase tracking-[0.3em]">Core</span>
                                <span className="text-white font-black text-2xl tracking-tighter drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">{latestMood}%</span>
                            </div>

                            {/* Floating Markers */}
                            <div className="absolute top-0 right-0 w-6 h-6 rounded-full glass-effect border border-white/20 flex items-center justify-center text-[10px] shadow-2xl animate-float-slow">✨</div>
                            <div className="absolute bottom-4 left-0 w-5 h-5 rounded-full glass-effect border border-white/20 flex items-center justify-center text-[8px] shadow-2xl animate-float-new" style={{ animationDelay: '1s' }}>💖</div>
                        </div>

                        <div className="space-y-5 flex-1 w-full">
                            <h3 className="text-white/40 uppercase tracking-[0.4em] text-[10px] font-bold px-1 flex items-center gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                                Live Pulsate
                            </h3>
                            <div className="space-y-4">
                                {pieData.map((d, i) => (
                                    <div key={i} className="group relative">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-3">
                                                <div className="w-2.5 h-2.5 rounded-[4px] rotate-45" style={{ backgroundColor: d.color }} />
                                                <span className="text-white/60 text-[11px] font-bold uppercase tracking-widest">{d.label}</span>
                                            </div>
                                            <span className="text-white font-mono text-sm">{d.value}%</span>
                                        </div>
                                        <div className="w-full h-[3px] bg-white/5 rounded-full overflow-hidden">
                                            <div
                                                className="h-full transition-all duration-1000 group-hover:brightness-125 shadow-[0_0_10px_rgba(255,255,255,0.1)]"
                                                style={{ width: `${d.value}%`, backgroundColor: d.color }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="glass-effect rounded-[32px] p-8 border border-white/5 flex flex-col justify-center gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-xl">🔥</div>
                            <div>
                                <h4 className="text-white font-bold">12 Day Streak</h4>
                                <p className="text-white/30 text-xs">You're in the top 5% of explorers today.</p>
                            </div>
                        </div>
                        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden mt-4">
                            <div className="h-full bg-primary w-[85%] rounded-full shadow-[0_0_15px_rgba(var(--p),0.5)]" />
                        </div>
                        <div className="flex justify-between text-[9px] text-white/20 font-bold uppercase tracking-widest mt-1">
                            <span>Daily Goal</span>
                            <span>85% Completed</span>
                        </div>
                    </div>
                </div>

                {/* Row 2: Side-by-Side Contextual Grids */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Recommendations Grid */}
                    <div className="glass-effect rounded-[32px] p-8 border border-white/5 space-y-8">
                        <div
                            className="flex items-center justify-between px-2 cursor-pointer group/header"
                            onClick={() => onNavigateFeature('recom')}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                <h3 className="text-white font-black text-xl tracking-tight group-hover/header:text-primary transition-colors">Vibe Picks</h3>
                            </div>
                            <span className="text-[9px] text-white/20 uppercase tracking-[0.2em] font-bold group-hover/header:text-white transition-colors">Open Discovery →</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { t: 'Elite Fitness', d: 'Nearby: Iron Peak', i: '🏋️', c: '#ff9c9c' },
                                { t: 'Night Life', d: 'Spot: Neon Roof', i: '🎆', c: '#9cafff' },
                                { t: 'Wild Trail', d: 'Trail: Pine Valley', i: '🏔️', c: '#c2ff9c' },
                                { t: 'Cozy Reads', d: 'Shop: Midnight Ink', i: '📚', c: '#feff9c' },
                                { t: 'City Beat', d: 'Event: Synth Night', i: '🌃', c: '#7afcff' },
                                { t: 'Hidden Gem', d: 'Vibe: Forest Rain', i: '🌲', c: '#d4af37' }
                            ].map((rec, i) => (
                                <div
                                    key={i}
                                    onClick={() => onNavigateFeature('recom')}
                                    className="glass-effect p-4 rounded-3xl border border-white/5 hover:border-white/20 transition-all flex flex-col items-center text-center gap-3 group cursor-pointer overflow-hidden relative"
                                >
                                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform relative z-10" style={{ backgroundColor: `${rec.c}15`, color: rec.c }}>
                                        {rec.i}
                                    </div>
                                    <div className="relative z-10">
                                        <h4 className="text-white font-bold text-[11px] leading-tight mb-0.5">{rec.t}</h4>
                                        <p className="text-white/30 text-[9px] tracking-tight">{rec.d}</p>
                                    </div>
                                    <div className="absolute top-2 right-2 w-1 h-1 rounded-full bg-white/20 group-hover:bg-primary transition-colors" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Similar Interested Users Grid */}
                    <div className="glass-effect rounded-[32px] p-8 border border-white/5 space-y-8">
                        <div
                            className="flex items-center justify-between px-2 cursor-pointer group/header"
                            onClick={() => onNavigateFeature('users')}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                                <h3 className="text-white font-black text-xl tracking-tight group-hover/header:text-secondary transition-colors">Soul Sync</h3>
                            </div>
                            <span className="text-[9px] text-white/20 uppercase tracking-[0.2em] font-bold group-hover/header:text-white transition-colors">Open Lounge →</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {similarUsers.map((user, i) => (
                                <div
                                    key={i}
                                    onClick={() => onNavigateFeature('users')}
                                    className="glass-effect p-4 rounded-[32px] border border-white/5 hover:bg-white/5 transition-all flex items-center gap-4 group cursor-pointer relative overflow-hidden"
                                >
                                    <div className="relative">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-white/5 to-white/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                            {user.icon}
                                        </div>
                                        <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-slate-900 bg-green-500" />
                                    </div>
                                    <div className="text-left">
                                        <h4 className="text-white font-bold text-xs truncate w-16">{user.name}</h4>
                                        <div className="flex items-center gap-1.5 mt-0.5">
                                            <span className="text-[8px] bg-primary/20 text-primary px-1.5 py-0.5 rounded-full font-black uppercase tracking-tighter">{user.mood}</span>
                                            <span className="text-[8px] text-white/20 font-mono">{user.match}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-4 border-t border-white/5">
                            <button
                                onClick={() => onNavigateFeature('users')}
                                className="w-full glass-effect border border-white/5 text-white/40 hover:text-white hover:border-white/20 py-3 rounded-2xl text-[9px] uppercase tracking-[0.4em] font-black transition-all"
                            >
                                Discover More Souls
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileDashboard;
