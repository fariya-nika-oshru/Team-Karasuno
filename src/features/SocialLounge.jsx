import React, { useState } from 'react';

const SocialLounge = () => {
    const [messages, setMessages] = useState([
        { u: 'Alex', m: 'Did anyone catch the new lofi drop today?', t: '2m ago' },
        { u: 'Sarah', m: 'The rain sounds in the Study vibe are so soothing.', t: 'Just now' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;
        setMessages(prev => [...prev, { u: 'Me', m: input, t: 'Just now' }]);
        setInput('');
    };

    const users = [
        { n: 'Alex', v: 'Chill', a: 'https://i.pravatar.cc/150?u=1' },
        { n: 'Sarah', v: 'Reading', a: 'https://i.pravatar.cc/150?u=2' },
        { n: 'Mike', v: 'Coding', a: 'https://i.pravatar.cc/150?u=3' },
        { n: 'Luna', v: 'Gaming', a: 'https://i.pravatar.cc/150?u=4' }
    ];

    return (
        <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom duration-1000">
            {/* User List */}
            <div className="lg:col-span-1 space-y-4">
                <h3 className="text-white font-bold opacity-30 uppercase tracking-[0.2em] text-[10px] px-2">Online Now (4)</h3>
                <div className="space-y-3">
                    {users.map((user, i) => (
                        <div key={i} className="glass-effect p-3 rounded-2xl border border-white/5 flex items-center gap-4 hover:border-primary/40 transition-all cursor-pointer group">
                            <div className="relative">
                                <img src={user.a} alt={user.n} className="w-10 h-10 rounded-full border border-white/20" />
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900" />
                            </div>
                            <div className="flex-1 text-left">
                                <h4 className="text-white font-bold text-sm tracking-tight">{user.n}</h4>
                                <span className="text-[10px] text-white/30 uppercase font-black">{user.v}</span>
                            </div>
                            <div className="w-2 h-2 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Simulation */}
            <div className="lg:col-span-2 flex flex-col h-[500px] glass-effect rounded-[40px] border border-white/10 overflow-hidden">
                <div className="bg-white/5 px-6 py-4 border-b border-white/5 flex items-center justify-between">
                    <div>
                        <h3 className="text-white font-black text-sm uppercase tracking-widest">Global Lounge</h3>
                        <p className="text-[9px] text-white/30">SHARED VIBE • DEEP LOFI</p>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {messages.map((msg, i) => (
                        <div key={i} className={`flex flex-col ${msg.u === 'Me' ? 'items-end' : 'items-start'}`}>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-[10px] text-white/40 font-bold uppercase">{msg.u}</span>
                                <span className="text-[9px] text-white/20">{msg.t}</span>
                            </div>
                            <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${msg.u === 'Me'
                                    ? 'bg-primary/20 text-white rounded-tr-none'
                                    : 'bg-white/5 text-white/80 rounded-tl-none'
                                }`}>
                                {msg.m}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-4 bg-black/20 border-t border-white/5">
                    <div className="relative flex items-center">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            type="text"
                            placeholder="Share a vibe..."
                            className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-primary/50 transition-all pr-12"
                        />
                        <button
                            onClick={handleSend}
                            className="absolute right-2 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg shadow-primary/20"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SocialLounge;
