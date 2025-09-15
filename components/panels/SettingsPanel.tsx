
import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import type { Theme, AccentColor } from '../../types';

interface SettingsPanelProps {
    onClearHistory: () => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ onClearHistory }) => {
    const { theme, setTheme, accentColor, setAccentColor } = useTheme();

    const themes: { name: string, value: Theme }[] = [
        { name: 'Light', value: 'light' },
        { name: 'Dark', value: 'dark' },
        { name: 'Neon', value: 'neon' },
    ];
    
    const colors: { name: string, value: AccentColor, className: string }[] = [
        { name: 'Blue', value: 'blue', className: 'bg-blue-500' },
        { name: 'Pink', value: 'pink', className: 'bg-pink-500' },
        { name: 'Green', value: 'green', className: 'bg-green-500' },
        { name: 'Gold', value: 'gold', className: 'bg-yellow-500' },
    ];
    
    const handleClearHistory = () => {
        if (window.confirm("Are you sure you want to delete all generated question papers? This action cannot be undone.")) {
            onClearHistory();
            alert("History cleared.");
        }
    };

    return (
        <div className="p-4">
            <header className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Settings</h1>
            </header>
            
            <div className="space-y-6">
                {/* Theme Mode */}
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                    <h2 className="font-semibold mb-3">Theme Mode</h2>
                    <div className="flex gap-2">
                        {themes.map(t => (
                            <button 
                                key={t.value}
                                onClick={() => setTheme(t.value)}
                                className={`px-4 py-2 rounded-md text-sm font-medium transition ${theme === t.value ? 'bg-accent text-accent-foreground' : 'bg-gray-200 dark:bg-gray-700'}`}
                            >
                                {t.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Accent Color */}
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                    <h2 className="font-semibold mb-3">Accent Color</h2>
                    <div className="flex gap-4">
                        {colors.map(c => (
                            <button
                                key={c.value}
                                onClick={() => setAccentColor(c.value)}
                                className={`w-8 h-8 rounded-full ${c.className} transition-transform transform hover:scale-110 ${accentColor === c.value ? 'ring-2 ring-offset-2 ring-accent dark:ring-offset-gray-800' : ''}`}
                                aria-label={`Set accent color to ${c.name}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Profile Update */}
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                    <h2 className="font-semibold mb-3">Profile</h2>
                    <div className="space-y-3">
                        <input type="text" placeholder="Name" className="w-full bg-gray-100 dark:bg-gray-700 p-2 rounded-md border-transparent focus:ring-accent focus:border-accent" defaultValue="Chidhamparam R" />
                        <input type="text" placeholder="Contact" className="w-full bg-gray-100 dark:bg-gray-700 p-2 rounded-md border-transparent focus:ring-accent focus:border-accent" defaultValue="chidhamparamr@email.com" />
                         <input type="file" className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent/20 file:text-accent hover:file:bg-accent/30"/>
                        <button className="w-full bg-accent text-accent-foreground py-2 rounded-md font-semibold">Update Profile</button>
                    </div>
                </div>
                
                {/* Data Management */}
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                    <h2 className="font-semibold mb-3">Data Management</h2>
                    <button 
                        onClick={handleClearHistory}
                        className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition"
                    >
                        Reset & Clear All Sets
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SettingsPanel;
