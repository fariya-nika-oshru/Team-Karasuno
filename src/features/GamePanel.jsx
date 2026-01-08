import React, { useState } from 'react';

const GamePanel = () => {
    const [clickCount, setClickCount] = useState(0);

    const arcadeGames = [
        {
            title: 'Lofi Clicker',
            icon: '☕',
            desc: 'The classic grind for digital coffee beans.',
            accent: '#ff9c9c'
        },
        {
            title: 'Zen Rhythm',
            icon: '🎵',
            desc: 'Tap to the beat of lofi hip hop.',
            accent: '#c2ff9c'
        },
        {
            title: 'Neon Drift',
            icon: '🏎️',
            desc: 'Race through a synthwave dreamscape.',
            accent: '#9cafff'
        },
        {
            title: 'Stack Master',
            icon: '🧱',
            desc: 'Build the tallest tower in the city.',
            accent: '#feff9c'
        }
    ];

    return (
        <div className="w-full space-y-12 animate-in fade-in slide-in-from-bottom duration-1000">
            {/* Main Featured Game (Clicker) */}
            <div className="glass-effect rounded-[40px] p-8 md:p-12 border border-white/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] group-hover:bg-primary/40 transition-all duration-1000" />

                <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
                    <div className="flex flex-col items-center gap-6">
                        <div className="text-8xl animate-bounce-slow">☕</div>
                        <div className="bg-black/40 px-6 py-2 rounded-full border border-white/10">
                            <span className="text-white font-black text-2xl font-mono">{clickCount.toLocaleString()}</span>
                            <span className="text-white/40 text-xs ml-2 uppercase font-bold tracking-tighter">Beans</span>
                        </div>
                    </div>

                    <div className="flex-1 text-center md:text-left space-y-4">
                        <h2 className="text-4xl font-black text-white">Lofi Clicker <span className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full align-middle">PRO</span></h2>
                        <p className="text-white/40 max-w-sm">Every click provides a tiny molecule of dopamine. Perfect for long listening sessions.</p>
                        <button
                            onMouseDown={() => setClickCount(c => c + 1)}
                            className="btn btn-primary btn-lg rounded-2xl w-full md:w-auto shadow-2xl shadow-primary/30 active:scale-95 transition-all"
                        >
                            Brew Coffee (Click!)
                        </button>
                    </div>
                </div>
            </div>

            {/* Other Games Grid */}
            <div className="space-y-6 text-left">
                <h3 className="text-white font-bold opacity-30 uppercase tracking-[0.3em] text-xs px-4">Available in Arcade</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {arcadeGames.map((game, idx) => (
                        <div
                            key={idx}
                            className="glass-effect p-6 rounded-3xl border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all cursor-pointer group flex items-center gap-6"
                        >
                            <div className="text-4xl group-hover:scale-125 transition-transform duration-500">{game.icon}</div>
                            <div>
                                <h4 className="text-white font-bold">{game.title}</h4>
                                <p className="text-white/30 text-xs leading-relaxed">{game.desc}</p>
                            </div>
                            <button className="btn btn-xs btn-ghost btn-circle ml-auto opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all">→</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GamePanel;
