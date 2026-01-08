import React, { useState } from 'react';
import MusicRecommendation from './MusicRecommendation';

const VibeSelector = ({ onSongSelect, initialVibe }) => {
    const [selectedVibe, setSelectedVibe] = useState(initialVibe);

    const vibes = [
        { title: "Chill", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop", delay: "0s" },
        { title: "City Vibe", image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=2679&auto=format&fit=crop", delay: "0.2s" },
        { title: "Motivating", image: "/images/motivation.jpg", delay: "0.4s" },
        { title: "Cozy and Calm", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2670&auto=format&fit=crop", delay: "0.6s" },
        { title: "Wondering", image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2894&auto=format&fit=crop", delay: "0.8s" },
    ];

    return (
        <div className="w-full max-w-7xl mx-auto min-h-[700px] flex flex-col items-center justify-center relative">

            {/* Back Button */}
            {selectedVibe && (
                <button
                    onClick={() => setSelectedVibe(null)}
                    className="absolute top-0 left-4 z-50 btn btn-circle btn-ghost text-white bg-white/10 hover:bg-white/20 backdrop-blur-md animate-in fade-in zoom-in duration-300"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7 7-7" /></svg>
                </button>
            )}

            <div className={`
        transition-all duration-700 ease-in-out w-full
        ${selectedVibe ? 'flex flex-col md:flex-row items-center justify-center gap-12' : 'flex flex-wrap justify-center gap-8 perspective-container'}
      `}>
                {vibes.map((vibe, index) => {
                    const isSelected = selectedVibe === vibe.title;
                    const isHidden = selectedVibe && !isSelected;

                    if (isHidden) return null;

                    return (
                        <div
                            key={index}
                            onClick={() => !selectedVibe && setSelectedVibe(vibe.title)}
                            className={`
                relative cursor-pointer group preserve-3d transition-all duration-700 ease-in-out
                ${selectedVibe
                                    ? 'w-64 h-96 cursor-default rotate-y-0 scale-100'
                                    : 'w-48 h-80 hover:scale-105 hover:-translate-y-4'
                                }
                ${isSelected ? 'z-40 order-1 md:order-none' : ''}
              `}
                            style={{ animationDelay: selectedVibe ? '0s' : vibe.delay }}
                        >
                            {/* Card Content */}
                            <div className={`
                absolute inset-0 rounded-[40px] overflow-hidden glass-effect
                flex flex-col items-center justify-end
                transform transition-all duration-700
                shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10
                ${selectedVibe ? 'shadow-[0_30px_60px_rgba(0,0,0,0.6)]' : 'group-hover:shadow-[0_30px_60px_rgba(255,255,255,0.1)]'}
                ${selectedVibe ? 'animate-float-slow' : 'animate-float-new'}
                ${!selectedVibe && 'group-hover:rotate-x-6 group-hover:rotate-y-6'}
              `}>
                                <div className="absolute inset-0 bg-black/40 z-10" />
                                <img src={vibe.image} alt={vibe.title} className="absolute inset-0 w-full h-full object-cover" />

                                <div className="relative z-20 pb-8 w-full bg-gradient-to-t from-black/80 to-transparent pt-20">
                                    <h3 className="text-xl font-bold text-white text-center drop-shadow-lg tracking-wider">
                                        {vibe.title}
                                    </h3>
                                </div>
                            </div>
                        </div>
                    );
                })}

                {/* Music List Section - Appears in Center */}
                {selectedVibe && (
                    <div className="w-full max-w-md animate-in slide-in-from-right fade-in duration-700 flex-1 order-2 md:order-none z-30">
                        <MusicRecommendation vibe={selectedVibe} onSongSelect={onSongSelect} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default VibeSelector;
