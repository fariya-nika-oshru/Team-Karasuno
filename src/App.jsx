import React, { useState, useEffect } from 'react';
import VibeSelector from './components/VibeSelector';
import PinterestBoard from './components/PinterestBoard';
import StickyPlayer from './components/StickyPlayer';
import MoodSelector from './components/MoodSelector';
import UserMenu from './components/UserMenu';
import RadialMenu from './components/RadialMenu';

import ProfileDashboard from './components/ProfileDashboard';
import FeaturePage from './components/FeaturePage';
import LoginPage from './components/LoginPage';

const App = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const [selectedVibe, setSelectedVibe] = useState(null);
    const [currentSong, setCurrentSong] = useState(null);
    const [moodColor, setMoodColor] = useState('#0f172a'); // Default Neutral
    const [activeFeature, setActiveFeature] = useState(null);
    const [showProfile, setShowProfile] = useState(false);
    const [moodHistory, setMoodHistory] = useState([70, 45, 90, 65, 80, 55]); // Initial dummy history
    const [moodName, setMoodName] = useState('Neutral'); // Added moodName state

    const handleLogin = (userData) => {
        setIsAuthenticated(true);
        setUser(userData);

        const thresholdColors = {
            'PEACE': '#7afcff',
            'HOPE': '#ff7eb9',
            'FEAR': '#feff9c',
            'CONNECTION': '#9cafff'
        };

        if (userData.threshold && thresholdColors[userData.threshold]) {
            setMoodColor(thresholdColors[userData.threshold]);
            setMoodName(userData.threshold);
        }

        if (userData.intensity !== undefined) {
            const baseValue = userData.intensity;
            const newHistory = [
                baseValue,
                Math.max(0, baseValue - 20),
                Math.min(100, baseValue + 30),
                Math.max(0, baseValue - 10),
                Math.min(100, baseValue + 20),
                baseValue
            ];
            setMoodHistory(newHistory);
        }
    };

    const handleSongSelect = (song, vibe) => {
        setCurrentSong(song);
        setSelectedVibe(vibe);
        setActiveFeature(null);
        setShowProfile(false);
    };

    const handleBackToVibes = () => {
        setCurrentSong(null);
        setShowProfile(false);
    };

    const handleFullReset = () => {
        setCurrentSong(null);
        setSelectedVibe(null);
        setActiveFeature(null);
        setShowProfile(false);
    };

    const handleMoodSelect = (color, name) => {
        setMoodColor(color);
        setMoodName(name);
        // Simulate adding to history
        setMoodHistory(prev => [...prev.slice(1), Math.floor(Math.random() * 40) + 60]);
    };

    const handleFeatureSelect = (featureId) => {
        setActiveFeature(featureId);
        setCurrentSong(null);
        setShowProfile(false);
    };

    const handleProfileOpen = () => {
        setShowProfile(true);
        setActiveFeature(null);
        setCurrentSong(null);
    };

    if (!isAuthenticated) {
        return <LoginPage onLogin={handleLogin} />;
    }

    return (
        <div
            className="min-h-screen relative overflow-x-hidden transition-colors duration-1000 ease-in-out"
            style={{ backgroundColor: moodColor }}
        >
            {/* Dynamic Background Gradient overlay */}
            <div
                className="fixed inset-0 pointer-events-none opacity-50 transition-opacity duration-1000"
                style={{
                    background: `radial-gradient(circle at 50% 50%, ${moodColor}4d 0%, transparent 70%)`
                }}
            />

            <MoodSelector onColorSelect={handleMoodSelect} activeColor={moodColor} />
            <UserMenu onProfileOpen={handleProfileOpen} />
            <RadialMenu onPageSelect={handleFeatureSelect} />

            {currentSong && (
                <StickyPlayer
                    song={currentSong}
                    onBack={handleBackToVibes}
                    onReset={handleFullReset}
                />
            )}

            <main className={`container mx-auto p-4 transition-all duration-700 ${currentSong || activeFeature || showProfile ? 'pt-12' : 'min-h-screen pt-24 flex flex-col items-center justify-center'}`}>
                {showProfile ? (
                    <ProfileDashboard
                        onBack={() => setShowProfile(false)}
                        moodHistory={moodHistory}
                        onNavigateFeature={handleFeatureSelect}
                    />
                ) : activeFeature ? (
                    <FeaturePage featureId={activeFeature} onBack={() => setActiveFeature(null)} />
                ) : !currentSong ? (
                    <VibeSelector
                        onSongSelect={handleSongSelect}
                        initialVibe={selectedVibe}
                    />
                ) : (
                    <PinterestBoard vibe={selectedVibe} />
                )}
            </main>
        </div>
    );
}

export default App;
