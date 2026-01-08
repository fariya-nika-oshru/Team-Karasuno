import React from 'react';

const MusicRecommendation = ({ vibe, onSongSelect }) => {
    const musicData = {
        "Chill": [
            { title: "Sunday Morning", artist: "Maroon 5", duration: "4:04" },
            { title: "Put Your Records On", artist: "Corinne Bailey Rae", duration: "3:35" },
            { title: "Banana Pancakes", artist: "Jack Johnson", duration: "3:12" },
            { title: "Weightless", artist: "Marconi Union", duration: "8:00" },
            { title: "River Flows In You", artist: "Yiruma", duration: "3:08" },
            { title: "Holocene", artist: "Bon Iver", duration: "5:37" },
            { title: "Introduction", artist: "Panic! At The Disco", duration: "3:07" },
            { title: "Slow Dancing in a Burning Room", artist: "John Mayer", duration: "4:02" },
            { title: "Thinking Out Loud", artist: "Ed Sheeran", duration: "4:41" },
            { title: "Budapest", artist: "George Ezra", duration: "3:20" },
            { title: "Ho Hey", artist: "The Lumineers", duration: "2:41" },
            { title: "Better Together", artist: "Jack Johnson", duration: "3:27" },
            { title: "I'm Yours", artist: "Jason Mraz", duration: "4:02" },
            { title: "Riptide", artist: "Vance Joy", duration: "3:24" },
            { title: "Stay with Me", artist: "Sam Smith", duration: "2:52" },
            { title: "Let Her Go", artist: "Passenger", duration: "4:12" }
        ],
        "City Vibe": [
            { title: "Midnight City", artist: "M83", duration: "4:03" },
            { title: "Blinding Lights", artist: "The Weeknd", duration: "3:20" },
            { title: "Safe And Sound", artist: "Capital Cities", duration: "3:13" },
            { title: "Empire State of Mind", artist: "Jay-Z ft. Alicia Keys", duration: "4:36" },
            { title: "Style", artist: "Taylor Swift", duration: "3:51" },
            { title: "Shut Up and Dance", artist: "WALK THE MOON", duration: "3:19" },
            { title: "Electric Feel", artist: "MGMT", duration: "3:49" },
            { title: "Tongue Tied", artist: "Grouplove", duration: "3:38" },
            { title: "Everybody Wants to Rule the World", artist: "Tears for Fears", duration: "4:11" },
            { title: "Are You Mine?", artist: "Arctic Monkeys", duration: "3:21" },
            { title: "Mr. Brightside", artist: "The Killers", duration: "3:42" },
            { title: "Pumped Up Kicks", artist: "Foster The People", duration: "4:00" },
            { title: "Wake Me Up", artist: "Avicii", duration: "4:07" },
            { title: "Counting Stars", artist: "OneRepublic", duration: "4:17" },
            { title: "Demons", artist: "Imagine Dragons", duration: "2:57" },
            { title: "Radioactive", artist: "Imagine Dragons", duration: "3:06" }
        ],
        "Motivating": [
            { title: "Eye of the Tiger", artist: "Survivor", duration: "4:04" },
            { title: "Stronger", artist: "Kanye West", duration: "5:12" },
            { title: "Can't Hold Us", artist: "Macklemore & Ryan Lewis", duration: "4:18" },
            { title: "Lose Yourself", artist: "Eminem", duration: "5:26" },
            { title: "Hall of Fame", artist: "The Script ft. will.i.am", duration: "3:22" },
            { title: "Titanium", artist: "David Guetta ft. Sia", duration: "4:05" },
            { title: "Happy", artist: "Pharrell Williams", duration: "3:53" },
            { title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", duration: "4:30" },
            { title: "Can't Stop the Feeling!", artist: "Justin Timberlake", duration: "3:56" },
            { title: "Shake It Off", artist: "Taylor Swift", duration: "3:39" },
            { title: "Roar", artist: "Katy Perry", duration: "3:43" },
            { title: "Firework", artist: "Katy Perry", duration: "3:47" },
            { title: "Brave", artist: "Sara Bareilles", duration: "3:41" },
            { title: "Fight Song", artist: "Rachel Platten", duration: "3:24" },
            { title: "Believer", artist: "Imagine Dragons", duration: "3:24" },
            { title: "High Hopes", artist: "Panic! At The Disco", duration: "3:10" }
        ],
        "Cozy and Calm": [
            { title: "Sweater Weather", artist: "The Neighbourhood", duration: "4:00" },
            { title: "Cardigan", artist: "Taylor Swift", duration: "3:59" },
            { title: "Coffee", artist: "beabadoobee", duration: "2:06" },
            { title: "Skinny Love", artist: "Bon Iver", duration: "3:59" },
            { title: "The A Team", artist: "Ed Sheeran", duration: "4:18" },
            { title: "Bloom", artist: "The Paper Kites", duration: "3:30" },
            { title: "To Build A Home", artist: "The Cinematic Orchestra", duration: "6:11" },
            { title: "Exile", artist: "Taylor Swift ft. Bon Iver", duration: "4:45" },
            { title: "Video Games", artist: "Lana Del Rey", duration: "4:42" },
            { title: "Cherry Wine", artist: "Hozier", duration: "4:00" },
            { title: "Like Real People Do", artist: "Hozier", duration: "3:17" },
            { title: "Landslide", artist: "Fleetwood Mac", duration: "3:19" },
            { title: "Fast Car", artist: "Tracy Chapman", duration: "4:56" },
            { title: "Yellow", artist: "Coldplay", duration: "4:29" },
            { title: "Fix You", artist: "Coldplay", duration: "4:55" },
            { title: "Flightless Bird, American Mouth", artist: "Iron & Wine", duration: "4:02" }
        ],
        "Wondering": [
            { title: "Space Oddity", artist: "David Bowie", duration: "5:15" },
            { title: "Cornfield Chase", artist: "Hans Zimmer", duration: "2:06" },
            { title: "Time", artist: "Pink Floyd", duration: "6:53" },
            { title: "Clair de Lune", artist: "Claude Debussy", duration: "5:00" },
            { title: "Gymnopedie No.1", artist: "Erik Satie", duration: "3:09" },
            { title: "Experience", artist: "Ludovico Einaudi", duration: "5:15" },
            { title: "Arrival of the Birds", artist: "The Cinematic Orchestra", duration: "2:52" },
            { title: "Day One", artist: "Hans Zimmer", duration: "3:19" },
            { title: "Intro", artist: "The xx", duration: "2:07" },
            { title: "Midnight", artist: "Coldplay", duration: "4:54" },
            { title: "Wait", artist: "M83", duration: "5:43" },
            { title: "Saturn", artist: "Sleeping At Last", duration: "4:49" },
            { title: "Mars", artist: "Sleeping At Last", duration: "4:06" },
            { title: "On The Nature Of Daylight", artist: "Max Richter", duration: "6:11" },
            { title: "Spiegel im Spiegel", artist: "Arvo Pärt", duration: "8:12" },
            { title: "Concerning Hobbits", artist: "Howard Shore", duration: "2:55" }
        ],
    };

    // State to track which song is playing
    const [playingTrack, setPlayingTrack] = React.useState(null);
    const audioRef = React.useRef(new Audio());

    // Demo audio play function
    const handlePlay = (track) => {
        // If clicking the same track that is already playing
        if (playingTrack === track.title) {
            if (!audioRef.current.paused) {
                audioRef.current.pause();
                setPlayingTrack(null);
            } else {
                audioRef.current.play();
                setPlayingTrack(track.title);
            }
            return;
        }

        // Stop current audio
        audioRef.current.pause();

        // Set new source based on vibe (using demo tracks as placeholders)
        let demoUrl = "";
        switch (vibe) {
            case "Chill": demoUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"; break;
            case "City Vibe": demoUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"; break;
            case "Motivating": demoUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"; break;
            case "Cozy and Calm": demoUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"; break;
            case "Wondering": demoUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3"; break;
            default: demoUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
        }

        audioRef.current.src = demoUrl;
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
        setPlayingTrack(track.title);

        // Trigger navigation after a slight delay or immediately
        if (onSongSelect) {
            setTimeout(() => {
                onSongSelect({ ...track, demoUrl }, vibe);
            }, 500);
        }
    };

    // Cleanup on unmount
    React.useEffect(() => {
        return () => {
            audioRef.current.pause();
        };
    }, []);

    const tracks = musicData[vibe] || [];

    if (tracks.length === 0) return null;

    return (
        <div className="card glass-effect w-full max-w-md mx-auto animate-in fade-in slide-in-from-right duration-700 h-[600px] flex flex-col">
            <div className="card-body p-6 overflow-hidden flex flex-col h-full">
                <h3 className="card-title text-3xl font-bold text-white mb-6 sticky top-0 z-10 drop-shadow-md">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">{vibe}</span>
                    <span className="text-sm font-normal text-white/50 ml-2 self-end mb-1">Playlist</span>
                </h3>

                <div className="overflow-y-auto pr-2 custom-scrollbar flex-1 space-y-2">
                    {tracks.map((track, index) => {
                        const isPlaying = playingTrack === track.title;
                        return (
                            <li
                                key={index}
                                onClick={() => handlePlay(track)}
                                className={`flex justify-between items-center p-3 rounded-xl transition-all duration-300 cursor-pointer group border border-transparent
                  ${isPlaying
                                        ? 'bg-white/20 border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.2)]'
                                        : 'hover:bg-white/10 hover:border-white/10'
                                    }
                `}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 relative overflow-hidden
                    ${isPlaying ? 'bg-primary text-white scale-110' : 'bg-white/10 text-white group-hover:bg-white/20'}
                  `}>
                                        {isPlaying ? (
                                            <div className="flex gap-[2px] h-4 items-end">
                                                <span className="w-1 bg-white animate-[music-bar_0.5s_ease-in-out_infinite]"></span>
                                                <span className="w-1 bg-white animate-[music-bar_0.7s_ease-in-out_infinite_0.1s]"></span>
                                                <span className="w-1 bg-white animate-[music-bar_0.6s_ease-in-out_infinite_0.2s]"></span>
                                            </div>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-0.5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                                            </svg>
                                        )}
                                    </div>
                                    <div>
                                        <div className={`font-bold transition-colors ${isPlaying ? 'text-white' : 'text-white/90'}`}>{track.title}</div>
                                        <div className="text-xs text-white/60">{track.artist}</div>
                                    </div>
                                </div>
                                <span className="text-xs text-white/40 font-mono font-medium">{track.duration}</span>
                            </li>
                        );
                    })}
                </div>
            </div>
            <style jsx>{`
        @keyframes music-bar {
          0%, 100% { height: 20%; }
          50% { height: 100%; }
        }
      `}</style>
        </div>
    );
};

export default MusicRecommendation;
