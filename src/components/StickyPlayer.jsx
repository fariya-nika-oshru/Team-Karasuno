import React, { useState, useEffect } from 'react';

const StickyPlayer = ({ song, onBack, onReset }) => {
    const [isPlaying, setIsPlaying] = useState(true);
    const audioRef = React.useRef(new Audio(song.demoUrl));

    useEffect(() => {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
        return () => {
            audioRef.current.pause();
        };
    }, [song.demoUrl]);

    const togglePlay = () => {
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] w-[95%] max-w-2xl px-4 animate-in slide-in-from-top duration-700">
            <div className="glass-effect rounded-2xl p-3 flex items-center justify-between shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] border border-white/20 backdrop-blur-xl">

                {/* Left: Mini Info */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={onBack}
                        className="btn btn-circle btn-xs btn-ghost text-white/70 hover:text-white"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                    </button>

                    <div className="w-10 h-10 rounded-lg overflow-hidden relative shadow-inner">
                        <div className="absolute inset-0 bg-primary/20 animate-pulse" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white/50" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3V7.803l8-1.6v3.911A4.369 4.369 0 0015 10c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3V3z" />
                            </svg>
                        </div>
                    </div>

                    <div className="hidden sm:block">
                        <div className="text-white text-sm font-bold truncate max-w-[150px]">{song.title}</div>
                        <div className="text-white/50 text-[10px] uppercase tracking-wider">{song.artist}</div>
                    </div>
                </div>

                {/* Center: Controls */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={togglePlay}
                        className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all"
                    >
                        {isPlaying ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-0.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                        )}
                    </button>

                    <div className="flex gap-1 h-3 items-center">
                        {[...Array(5)].map((_, i) => (
                            <span
                                key={i}
                                className={`w-1 bg-primary/60 rounded-full transition-all duration-300 ${isPlaying ? 'animate-[music-bar_0.6s_ease-in-out_infinite]' : 'h-1'}`}
                                style={{ animationDelay: `${i * 0.1}s`, height: isPlaying ? '100%' : '20%' }}
                            />
                        ))}
                    </div>
                </div>

                {/* Right: Close/Home */}
                <button
                    onClick={onReset}
                    className="btn btn-circle btn-sm btn-ghost text-white/40 hover:text-white hover:bg-red-500/20"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </div>
        </div>
    );
};

export default StickyPlayer;
