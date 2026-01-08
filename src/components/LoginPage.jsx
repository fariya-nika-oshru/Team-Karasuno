import React, { useState, useEffect, useRef } from 'react';

const EnergyCanvas = ({ intensity }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', resize);
        resize();

        // Particle system
        const particles = [];
        const particleCount = 60;

        class Particle {
            constructor() {
                this.init();
            }

            init() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * (1 + intensity / 20);
                this.vy = (Math.random() - 0.5) * (1 + intensity / 20);
                this.history = [];
                this.maxLength = Math.floor(Math.random() * 50) + 20;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Flow logic - subtle curve
                this.vx += Math.sin(this.y * 0.01) * 0.05 * (intensity / 50);
                this.vy += Math.cos(this.x * 0.01) * 0.05 * (intensity / 50);

                // Bound checking
                if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                    this.init();
                }

                this.history.push({ x: this.x, y: this.y });
                if (this.history.length > this.maxLength) {
                    this.history.shift();
                }
            }

            draw() {
                ctx.beginPath();
                ctx.moveTo(this.history[0].x, this.history[0].y);
                for (let i = 1; i < this.history.length; i++) {
                    ctx.lineTo(this.history[i].x, this.history[i].y);
                }
                const opacity = (intensity / 100) * 0.4 + 0.1;
                ctx.strokeStyle = `rgba(122, 252, 255, ${opacity})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        const render = () => {
            ctx.fillStyle = 'rgba(15, 23, 42, 0.2)'; // Trail effect
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resize);
        };
    }, [intensity]);

    return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" />;
};

const LoginPage = ({ onLogin }) => {
    const [showLogin, setShowLogin] = useState(false);
    const [intensity, setIntensity] = useState(49);
    const [threshold, setThreshold] = useState('PEACE');
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');

    const thresholds = [
        { id: 'PEACE', label: 'PEACE', icon: '⚓', color: '#7afcff' },
        { id: 'HOPE', label: 'HOPE', icon: '✨', color: '#ff7eb9' },
        { id: 'FEAR', label: 'FEAR', icon: '⚡', color: '#feff9c' },
        { id: 'CONNECTION', label: 'CONNECTION', icon: '❤️', color: '#9cafff' }
    ];

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        onLogin({ intensity, threshold, name, password });
    };

    return (
        <div className="fixed inset-0 z-[200] bg-[#0f172a] flex items-center justify-center overflow-hidden">
            <EnergyCanvas intensity={intensity} />

            {/* Cinematic Landing Content */}
            <div className={`flex flex-col items-center gap-12 transition-all duration-1000 ${showLogin ? 'scale-90 opacity-20 blur-sm pointer-events-none' : 'opacity-100'}`}>
                <h1 className="text-4xl md:text-6xl font-normal text-white tracking-[0.2em] uppercase text-center drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] animate-in fade-in duration-1000">
                    Echoes Without Words
                </h1>
                <button
                    onClick={() => setShowLogin(true)}
                    className="bg-white text-[#0f172a] px-12 py-3 text-xs font-black uppercase tracking-[0.3em] hover:scale-110 active:scale-95 transition-all shadow-[0_0_40px_rgba(255,255,255,0.2)]"
                >
                    ENTER
                </button>
            </div>

            {/* Profile Icon - Triggers Login */}
            <button
                onClick={() => setShowLogin(true)}
                className={`fixed top-8 right-8 text-white/40 hover:text-white transition-all duration-500 p-2 glass-effect rounded-full shadow-xl z-[220] ${showLogin ? 'rotate-90 opacity-0 pointer-events-none' : 'opacity-100'}`}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
            </button>

            {/* Variable Selection Panel - Bottom Center */}
            <div className={`fixed bottom-12 left-1/2 -translate-x-1/2 w-full max-w-lg px-4 transition-all duration-700 ${showLogin ? 'translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}>
                <div className="glass-effect rounded-[32px] p-6 md:p-8 border border-white/5 shadow-2xl space-y-8 backdrop-blur-xl">
                    {/* Intensity Slider Section */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center text-[10px] uppercase font-black tracking-[0.2em] text-white/40">
                            <span>FLOW</span>
                            <span className="text-white tracking-normal font-sans text-xs">INTENSITY: {intensity}</span>
                            <span>CHAOS</span>
                        </div>
                        <div className="relative pt-2">
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={intensity}
                                onChange={(e) => setIntensity(parseInt(e.target.value))}
                                className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-white"
                            />
                        </div>
                    </div>

                    <div className="w-full h-px bg-white/5" />

                    {/* Threshold Icons Section */}
                    <div className="grid grid-cols-4 gap-2">
                        {thresholds.map((t) => (
                            <button
                                key={t.id}
                                onClick={() => setThreshold(t.id)}
                                className={`flex flex-col items-center gap-2 transition-all duration-300 ${threshold === t.id ? 'scale-110' : 'opacity-30 grayscale hover:opacity-100 hover:grayscale-0'}`}
                            >
                                <div
                                    className="w-10 h-10 rounded-full flex items-center justify-center text-xl transition-all shadow-lg"
                                    style={{
                                        backgroundColor: threshold === t.id ? `${t.color}22` : 'transparent',
                                        color: t.color,
                                        border: `1px solid ${threshold === t.id ? t.color : 'rgba(255,255,255,0.1)'}`
                                    }}
                                >
                                    {t.icon}
                                </div>
                                <span className="text-[6px] font-black uppercase tracking-[0.1em] text-white/50">{t.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Login Identity Panel - Phase 2 View */}
            {showLogin && (
                <div className="absolute inset-0 z-[230] flex items-center justify-center p-4 animate-in fade-in duration-500 bg-black/40 backdrop-blur-sm">
                    <form
                        onSubmit={handleSubmit}
                        className="w-full max-w-md glass-effect rounded-[40px] p-10 md:p-14 border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,0.8)] space-y-10 relative animate-in zoom-in slide-in-from-bottom-12 duration-700"
                    >
                        <button
                            type="button"
                            onClick={() => setShowLogin(false)}
                            className="absolute top-8 right-8 text-white/20 hover:text-white transition-colors"
                        >
                            ✕
                        </button>

                        <div className="space-y-2 text-center">
                            <h2 className="text-2xl font-black text-white tracking-tighter italic">Establish Identity</h2>
                            <p className="text-[10px] text-white/30 uppercase tracking-[0.4em] font-bold">Secure Neural Link Required</p>
                        </div>

                        <div className="space-y-4">
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Explorer Name"
                                className="w-full bg-white/5 border border-white/5 rounded-2xl h-14 px-6 text-white placeholder:text-white/20 focus:outline-none focus:border-white/20 focus:bg-white/10 transition-all font-medium"
                            />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Neural Key"
                                className="w-full bg-white/5 border border-white/5 rounded-2xl h-14 px-6 text-white placeholder:text-white/20 focus:outline-none focus:border-white/20 focus:bg-white/10 transition-all font-medium"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full h-14 rounded-2xl bg-white text-[#0f172a] font-black uppercase tracking-[0.3em] text-[10px] shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
                        >
                            ESTABLISH LINK →
                        </button>
                    </form>
                </div>
            )}

            {/* Branding Logo - Bottom Left */}
            <div className="fixed bottom-8 left-8 w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[10px] font-bold text-white/40 z-[240]">
                N
            </div>
        </div>
    );
};

export default LoginPage;
