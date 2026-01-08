import React from 'react';

const MoodSelector = ({ onColorSelect, activeColor }) => {
    const moods = [
        { name: 'Neutral', bg: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#0f172a', label: 'Neutral' },
        { name: 'Calm', bg: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)', color: '#1e3a8a', label: 'Calm' },
        { name: 'Energetic', bg: 'linear-gradient(135deg, #c2410c 0%, #f97316 100%)', color: '#c2410c', label: 'Energetic' },
        { name: 'Happy', bg: 'linear-gradient(135deg, #854d0e 0%, #eab308 100%)', color: '#854d0e', label: 'Happy' },
        { name: 'Focused', bg: 'linear-gradient(135deg, #581c87 0%, #a855f7 100%)', color: '#581c87', label: 'Focused' },
        { name: 'Relaxed', bg: 'linear-gradient(135deg, #166534 0%, #22c55e 100%)', color: '#166534', label: 'Relaxed' },
    ];

    return (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-top duration-1000">
            <div className="glass-effect px-4 py-2.5 rounded-full flex items-center shadow-2xl border border-white/10 backdrop-blur-xl">
                <div className="flex items-center gap-4">
                    {moods.map((mood) => (
                        <button
                            key={mood.name}
                            onClick={() => onColorSelect(mood.color, mood.name)}
                            className={`group relative w-6 h-6 rounded-full transition-all duration-500 hover:scale-125 active:scale-95 shadow-lg ${activeColor === mood.color ? 'scale-125 ring-2 ring-white ring-offset-2 ring-offset-transparent' : 'opacity-80 hover:opacity-100'
                                }`}
                            style={{ background: mood.bg }}
                            title={mood.label}
                        >
                            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap tracking-wider">
                                {mood.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MoodSelector;
