import React, { useState } from 'react';

const BrainPuzzles = () => {
    const [selectedGame, setSelectedGame] = useState(null);

    const puzzles = [
        {
            id: 'chess',
            title: 'Grandmaster Chess',
            icon: '♟️',
            desc: 'Master the strategies of the kings.',
            render: () => (
                <div className="grid grid-cols-8 gap-0.5 w-64 h-64 border-2 border-white/20 p-1 bg-white/5 rounded-xl">
                    {[...Array(64)].map((_, i) => (
                        <div
                            key={i}
                            className={`w-full h-full flex items-center justify-center text-xs ${((Math.floor(i / 8) + i % 8) % 2 === 0) ? 'bg-white/10' : 'bg-transparent'
                                } hover:bg-primary/40 transition-colors cursor-pointer`}
                        >
                            {i === 60 && '♔'}
                            {i === 4 && '♚'}
                            {i === 52 && '♙'}
                            {i === 12 && '♟'}
                        </div>
                    ))}
                </div>
            )
        },
        {
            id: 'sudoku',
            title: 'Zen Sudoku',
            icon: '🔢',
            desc: 'Find order in the numeric chaos.',
            render: () => (
                <div className="grid grid-cols-9 border-2 border-white/20 w-64 h-64 p-1 bg-white/5 rounded-xl">
                    {[...Array(81)].map((_, i) => (
                        <div
                            key={i}
                            className="w-full h-full border-[0.5px] border-white/5 flex items-center justify-center text-[10px] text-white/50 hover:bg-accent/40 hover:text-white transition-all cursor-pointer"
                        >
                            {[11, 25, 33, 47, 52, 68, 79].includes(i) ? Math.floor(Math.random() * 9) + 1 : ''}
                        </div>
                    ))}
                </div>
            )
        },
        {
            id: 'rubik',
            title: 'Algorithm Cube',
            icon: '🧊',
            desc: 'A 3D logic transformation challenge.',
            render: () => (
                <div className="relative w-48 h-48 group">
                    <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-1 transform rotate-x-12 rotate-y-12 rotate-z-12 transition-transform duration-1000 group-hover:rotate-x-45 group-hover:rotate-z-45">
                        {[...Array(9)].map((_, i) => (
                            <div key={i} className="w-full h-full rounded-sm glass-effect" style={{ backgroundColor: ['#ff0000', '#00ff00', '#0000ff', '#ffffff', '#ffff00', '#ff8800'][Math.floor(Math.random() * 6)] + '44' }} />
                        ))}
                    </div>
                </div>
            )
        },
        {
            id: 'backgammon',
            title: 'Ancient Gammon',
            icon: '🎲',
            desc: 'The classic race against probability.',
            render: () => (
                <div className="w-64 h-40 border-2 border-white/20 bg-white/5 rounded-xl p-2 flex gap-4 overflow-hidden relative">
                    <div className="flex-1 flex flex-col justify-between">
                        <div className="flex justify-between h-12">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="w-2 h-full bg-white/10 rounded-b-full" />
                            ))}
                        </div>
                        <div className="flex justify-between h-12">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="w-2 h-full bg-white/10 rounded-t-full" />
                            ))}
                        </div>
                    </div>
                    <div className="w-1 bg-white/20 h-full" />
                    <div className="flex-1 flex flex-col justify-between">
                        <div className="flex justify-between h-12">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="w-2 h-full bg-white/10 rounded-b-full" />
                            ))}
                        </div>
                        <div className="flex justify-between h-12">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="w-2 h-full bg-white/10 rounded-t-full" />
                            ))}
                        </div>
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-1 animate-bounce">
                        <div className="w-6 h-6 rounded bg-white text-black flex items-center justify-center font-bold text-xs ring-4 ring-black/50">4</div>
                        <div className="w-6 h-6 rounded bg-white text-black flex items-center justify-center font-bold text-xs ring-4 ring-black/50">2</div>
                    </div>
                </div>
            )
        }
    ];

    if (selectedGame) {
        const game = puzzles.find(p => p.id === selectedGame);
        return (
            <div className="w-full flex flex-col items-center space-y-8 animate-in fade-in zoom-in duration-500">
                <button onClick={() => setSelectedGame(null)} className="btn btn-sm btn-ghost self-start">← Back to Puzzles</button>
                <div className="flex flex-col items-center text-center space-y-4">
                    <div className="text-6xl">{game.icon}</div>
                    <h2 className="text-3xl font-black text-white">{game.title}</h2>
                    <p className="text-white/50">{game.desc}</p>
                </div>
                <div className="glass-effect p-8 rounded-[40px] border border-white/10 shadow-2xl">
                    {game.render()}
                </div>
                <button className="btn btn-primary rounded-full px-12">Play Simulation</button>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom duration-1000">
            {puzzles.map((puzzle) => (
                <div
                    key={puzzle.id}
                    onClick={() => setSelectedGame(puzzle.id)}
                    className="glass-effect p-6 rounded-[32px] border border-white/10 hover:border-primary/40 hover:scale-105 transition-all cursor-pointer group flex items-center gap-6"
                >
                    <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
                        {puzzle.icon}
                    </div>
                    <div className="text-left">
                        <h3 className="text-white font-bold text-lg">{puzzle.title}</h3>
                        <p className="text-white/40 text-xs leading-relaxed">{puzzle.desc}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default BrainPuzzles;
