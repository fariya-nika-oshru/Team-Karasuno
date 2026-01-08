import React from 'react';

const funSites = [
    {
        name: 'Silk - Generative Art',
        url: 'http://weavesilk.com/',
        image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853',
        color: '#ff7eb9'
    },
    {
        name: 'Fluid Simulation',
        url: 'https://paveldogreat.github.io/WebGL-Fluid-Simulation/',
        image: 'https://images.unsplash.com/photo-1563089145-599997674d42',
        color: '#7afcff'
    },
    {
        name: 'WindowSwap',
        url: 'https://www.window-swap.com/',
        image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353',
        color: '#feff9c'
    },
    {
        name: 'Sand Spiel',
        url: 'https://sandspiel.club/',
        image: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65',
        color: '#ff9c9c'
    },
    {
        name: 'Plink',
        url: 'http://dinahmoelabs.com/plink',
        image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17',
        color: '#c2ff9c'
    },
    {
        name: 'Koalas to the Max',
        url: 'http://www.koalastothemax.com/',
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f',
        color: '#9cafff'
    }
];

const FunWebsites = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom duration-1000">
            {funSites.map((site, i) => (
                <a
                    key={i}
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative h-48 rounded-[38px] overflow-hidden glass-effect border border-white/10 hover:border-white/30 transition-all duration-500 shadow-2xl"
                >
                    <img
                        src={site.image}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover opacity-50 transition-all duration-1000 group-hover:scale-110 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

                    {/* Visual accents instead of text focus */}
                    <div className="absolute bottom-6 left-6 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center glass-effect border border-white/20 shadow-xl group-hover:scale-110 transition-transform">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </div>
                        <div className="h-1 w-12 bg-white/20 rounded-full overflow-hidden">
                            <div className="h-full bg-white w-0 group-hover:w-full transition-all duration-700" />
                        </div>
                    </div>

                    <div
                        className="absolute -top-12 -right-12 w-24 h-24 blur-3xl opacity-0 group-hover:opacity-40 transition-opacity"
                        style={{ backgroundColor: site.color }}
                    />
                </a>
            ))}
        </div>
    );
};

export default FunWebsites;
