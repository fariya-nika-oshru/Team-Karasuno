import React from 'react';

const DiscoveryHub = () => {
    const categories = [
        {
            title: 'Vinyl Selection',
            items: [
                { n: 'Midnight City', a: 'Urban Dreams', i: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17' },
                { n: 'Neon Horizon', a: 'Synthwave Collect', i: 'https://images.unsplash.com/photo-1557683316-973673baf926' }
            ]
        },
        {
            title: 'Modern Literature',
            items: [
                { n: 'The Glass Hotel', a: 'Emily St. John', i: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f' },
                { n: 'After Dark', a: 'Haruki Murakami', i: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353' }
            ]
        }
    ];

    return (
        <div className="w-full space-y-12 animate-in fade-in slide-in-from-bottom duration-1000 text-left">
            {categories.map((cat, idx) => (
                <div key={idx} className="space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <h3 className="text-white font-bold text-xl tracking-tight">{cat.title}</h3>
                        <button className="text-[10px] text-primary font-black uppercase tracking-widest hover:underline">View All</button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {cat.items.map((item, i) => (
                            <div key={i} className="glass-effect group rounded-[32px] p-2 border border-white/5 hover:border-white/20 transition-all flex items-center gap-6 cursor-pointer">
                                <div className="w-24 h-24 rounded-[24px] overflow-hidden shadow-2xl">
                                    <img src={item.i} alt={item.n} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div className="flex-1 pr-4">
                                    <h4 className="text-white font-bold text-lg leading-tight mb-1">{item.n}</h4>
                                    <p className="text-white/40 text-sm">{item.a}</p>
                                    <div className="mt-3 flex gap-2">
                                        <span className="text-[9px] bg-white/5 text-white/60 px-2 py-0.5 rounded-full">RECOMMENDED</span>
                                        <span className="text-[9px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">TOP VIBE</span>
                                    </div>
                                </div>
                                <button className="mr-4 btn btn-circle btn-sm btn-primary shadow-lg shadow-primary/20 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all">
                                    +
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            ))}

            <div className="glass-effect rounded-[40px] p-8 border border-white/10 bg-gradient-to-br from-primary/5 to-transparent">
                <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-4xl shadow-inner">💡</div>
                    <div className="flex-1 text-center md:text-left">
                        <h3 className="text-white font-bold text-xl mb-1">Vibe Intelligence</h3>
                        <p className="text-white/40 text-sm">Based on your recent listening habits, we suggest shifting to "Minimalist Focus" for the next hour to maximize productivity.</p>
                    </div>
                    <button className="btn btn-primary rounded-full px-8">Accept Suggestion</button>
                </div>
            </div>
        </div>
    );
};

export default DiscoveryHub;
