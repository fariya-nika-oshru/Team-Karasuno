import React, { useState } from 'react';

const RadialMenu = ({ onPageSelect }) => {
    const [isOpen, setIsOpen] = useState(false);

    const menuItems = [
        {
            id: 'fun', label: 'Fun Activity', color: '#ff7eb9', icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
            )
        },
        {
            id: 'imagine',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.675.337a4 4 0 01-2.58.345l-3.141-.628a2 2 0 01-1.628-1.428l-1.112-4.45a2 2 0 011.022-2.162l2.387-1.194a6 6 0 013.86-.517l.675.337a4 4 0 002.58.345l3.141.628a2 2 0 001.628 1.428l1.112 4.45a2 2 0 00-1.022 2.162z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 3h6m-3-3v6m-9 12h.01M7 18h.01" />
                </svg>
            ),
            label: "Imagination",
            color: "#c084fc"
        },
        {
            id: 'gallery', label: 'Art Gallery', color: '#7afcff', icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            )
        },
        {
            id: 'brain', label: 'Brain Activity', color: '#feff9c', icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
            )
        },
        {
            id: 'games', label: 'Games', color: '#ff9c9c', icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 011-1h1a2 2 0 100-4H7a1 1 0 01-1-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                </svg>
            )
        },
    ];

    return (
        <div className="fixed top-6 left-6 z-[110]">
            <div className="relative">
                {/* Supporting Icons (Radial) */}
                {menuItems.map((item, index) => {
                    // Angle from 0 to 90 degrees (quarter circle) for top-left
                    const angle = (index * (90 / (menuItems.length - 1))) * (Math.PI / 180);
                    const radius = isOpen ? 120 : 0; // Increased radius for labels
                    const x = Math.sin(angle) * radius;
                    const y = Math.cos(angle) * radius;

                    return (
                        <div
                            key={item.id}
                            className={`absolute top-0 left-0 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-0 pointer-events-none'
                                } z-10 hover:z-[50]`}
                            style={{
                                transform: `translate(${x}px, ${y}px)`,
                                transitionDelay: `${index * 50}ms`,
                                perspective: '1000px'
                            }}
                        >
                            <div className="flex items-center gap-3 group/sub">
                                <button
                                    onClick={() => onPageSelect && onPageSelect(item.id)}
                                    className="w-11 h-11 rounded-full glass-effect flex items-center justify-center shadow-[0_10px_25px_rgba(0,0,0,0.3)] border border-white/20 transition-all duration-300 relative preserve-3d group-hover/sub:scale-125 group-hover/sub:rotate-12 group-hover/sub:shadow-primary/40 group-hover/sub:shadow-[0_15px_30px_rgba(0,0,0,0.5)] active:scale-95"
                                    style={{ backgroundColor: `${item.color}33`, transform: 'rotateX(10deg)' }}
                                >
                                    <div className="text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] transition-transform group-hover/sub:scale-110" style={{ color: item.color }}>
                                        {item.icon}
                                    </div>
                                </button>

                                {/* Labels - Visible only on individual sub-icon hover */}
                                <span className={`text-[11px] font-bold text-white whitespace-nowrap tracking-widest pointer-events-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] select-none transition-all duration-300 translate-x-4 opacity-0 group-hover/sub:opacity-100 group-hover/sub:translate-x-0`}>
                                    {item.label}
                                </span>
                            </div>
                        </div>
                    );
                })}

                {/* Central Master Icon */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`relative z-10 w-14 h-14 rounded-[20px] glass-effect flex items-center justify-center shadow-[0_12px_40px_rgba(0,0,0,0.4)] border border-white/10 transition-all duration-500 overflow-hidden active:scale-90 ${isOpen ? 'rotate-[135deg] scale-110 shadow-primary/30 bg-primary/20' : 'bg-white/5'
                        }`}
                >
                    <div className={`transition-transform duration-500 ${isOpen ? '-rotate-[135deg]' : ''}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-primary drop-shadow-[0_2px_5px_rgba(0,0,0,0.3)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                        </svg>
                    </div>

                    {/* Animated glow */}
                    <div className={`absolute inset-0 bg-primary/30 blur-2xl transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`} />
                </button>
            </div>
        </div>
    );
};

export default RadialMenu;
