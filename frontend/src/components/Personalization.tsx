import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Zap, Brain, Battery } from 'lucide-react';

interface PersonalizationProps {
    toggleDarkMode: () => void;
    isDarkMode: boolean;
}

export const Personalization: React.FC<PersonalizationProps> = ({ toggleDarkMode, isDarkMode }) => {
    const [focusSensitivity, setFocusSensitivity] = useState(50);
    const [anxietyOffset, setAnxietyOffset] = useState(30);
    const [sleepMode, setSleepMode] = useState(false);

    useEffect(() => {
        // Load from local storage on mount
        const savedFocus = localStorage.getItem('pddp_focus');
        if (savedFocus) setFocusSensitivity(Number(savedFocus));

        const savedAnxiety = localStorage.getItem('pddp_anxiety');
        if (savedAnxiety) setAnxietyOffset(Number(savedAnxiety));

        const savedSleep = localStorage.getItem('pddp_sleep');
        if (savedSleep) setSleepMode(savedSleep === 'true');
    }, []);

    const handleSave = () => {
        localStorage.setItem('pddp_focus', String(focusSensitivity));
        localStorage.setItem('pddp_anxiety', String(anxietyOffset));
        localStorage.setItem('pddp_sleep', String(sleepMode));
        alert("Settings Saved!");
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl mx-auto space-y-8 pb-24"
        >
            <div className="bg-card/50 backdrop-blur-md rounded-2xl p-8 border border-white/5 shadow-xl">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <SettingsIcon className="w-6 h-6 text-primary" />
                    Personalization
                </h2>

                <div className="space-y-8">
                    {/* Focus Sensitivity */}
                    <div className="space-y-4">
                        <div className="flex justify-between">
                            <label className="flex items-center gap-2 font-medium">
                                <Zap className="w-4 h-4 text-yellow-500" />
                                Focus Sensitivity
                            </label>
                            <span className="text-sm font-mono opacity-70">{focusSensitivity}%</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={focusSensitivity}
                            onChange={(e) => setFocusSensitivity(Number(e.target.value))}
                            className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                        />
                        <p className="text-xs text-muted-foreground">Adjusts how aggressively the app suggests "BLOCK" periods.</p>
                    </div>

                    {/* Anxiety Offset */}
                    <div className="space-y-4">
                        <div className="flex justify-between">
                            <label className="flex items-center gap-2 font-medium">
                                <Brain className="w-4 h-4 text-purple-500" />
                                Anxiety Offset
                            </label>
                            <span className="text-sm font-mono opacity-70">{anxietyOffset}%</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={anxietyOffset}
                            onChange={(e) => setAnxietyOffset(Number(e.target.value))}
                            className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-purple-500"
                        />
                        <p className="text-xs text-muted-foreground">Increases buffer time before high-stress events.</p>
                    </div>

                    {/* Sleep Mode */}
                    <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-xl border border-white/5">
                        <div className="flex items-center gap-3">
                            <Battery className="w-5 h-5 text-green-500" />
                            <div>
                                <h3 className="font-medium">Sleep Mode</h3>
                                <p className="text-xs text-muted-foreground">Optimization for rest (2 AM - 6 AM)</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setSleepMode(!sleepMode)}
                            className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${sleepMode ? 'bg-green-500' : 'bg-gray-600'}`}
                        >
                            <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-300 ${sleepMode ? 'translate-x-6' : 'translate-x-0'}`} />
                        </button>
                    </div>

                    {/* Dark Mode */}
                    <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-xl border border-white/5">
                        <div className="flex items-center gap-3">
                            {isDarkMode ? <Moon className="w-5 h-5 text-blue-400" /> : <Sun className="w-5 h-5 text-orange-400" />}
                            <div>
                                <h3 className="font-medium">Theme</h3>
                                <p className="text-xs text-muted-foreground">Toggle Dark/Light Mode</p>
                            </div>
                        </div>
                        <button
                            onClick={toggleDarkMode}
                            className="px-4 py-2 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg text-sm font-medium transition-colors"
                        >
                            {isDarkMode ? 'Switch to Light' : 'Switch to Dark'}
                        </button>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
                    <button
                        onClick={handleSave}
                        className="px-8 py-3 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all active:scale-95"
                    >
                        Save Preferences
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

const SettingsIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>
)
