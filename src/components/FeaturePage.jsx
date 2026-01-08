import React from 'react';
import GalleryTour from '../features/GalleryTour';
import BrainPuzzles from '../features/BrainPuzzles';
import GamePanel from '../features/GamePanel';
import FunWebsites from '../features/FunWebsites';
import DiscoveryHub from '../features/DiscoveryHub';
import SocialLounge from '../features/SocialLounge';
import ImagineStudio from '../features/ImagineStudio';

const FeaturePage = ({ featureId, onBack }) => {
    const features = {
        fun: {
            title: 'Visual Playground',
            icon: '✨',
            color: '#ff7eb9',
            render: () => <FunWebsites />
        },
        gallery: {
            title: 'Global Art Gallery',
            icon: '🏛️',
            color: '#7afcff',
            render: () => <GalleryTour />
        },
        brain: {
            title: 'Puzzle Training Hub',
            icon: '🧩',
            color: '#feff9c',
            render: () => <BrainPuzzles />
        },
        games: {
            title: 'Lofi Arcade',
            icon: '🕹️',
            color: '#ff9c9c',
            render: () => <GamePanel />
        },
        recom: {
            title: 'Discovery Hub',
            icon: '💖',
            color: '#c2ff9c',
            render: () => <DiscoveryHub />
        },
        users: {
            title: 'Social Lounge',
            icon: '👥',
            color: '#9cafff',
            render: () => <SocialLounge />
        },
    };

    const feature = features[featureId] || features.fun;

    return (
        <div className="w-full max-w-5xl mx-auto animate-in fade-in zoom-in duration-700 pt-12 pb-20">
            <div className="glass-effect rounded-[32px] p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden min-h-[600px]">
                {/* Background glow */}
                <div
                    className="absolute -top-24 -right-24 w-96 h-96 blur-[150px] opacity-20 transition-all duration-1000"
                    style={{ backgroundColor: feature.color }}
                />

                <button
                    onClick={onBack}
                    className="mb-8 flex items-center gap-2 text-white/50 hover:text-white transition-colors group relative z-10"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    <span className="text-sm font-medium tracking-widest uppercase">Return to Vibe House</span>
                </button>

                <div className="relative z-10 flex flex-col items-center text-center space-y-8">
                    <div
                        className="w-24 h-24 rounded-[32px] flex items-center justify-center text-5xl shadow-2xl border border-white/20 bg-white/5 animate-float-slow"
                    >
                        {feature.icon}
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter drop-shadow-2xl">
                            {feature.title}
                        </h1>
                        <div className="flex items-center justify-center gap-4">
                            <div className="h-[1px] w-12 bg-white/20" />
                            <p className="text-white/40 uppercase tracking-[0.4em] text-[10px] font-bold">Deepmind Module 0{['fun', 'gallery', 'brain', 'games', 'recom', 'users'].indexOf(featureId) + 1}</p>
                            <div className="h-[1px] w-12 bg-white/20" />
                        </div>
                    </div>

                    <div className="w-full pt-4">
                        {feature.render()}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FeaturePage;
