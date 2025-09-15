
import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { HomeIcon, BoltIcon, HistoryIcon, SettingsIcon } from './icons/GeneralIcons';
import GeneratorPanel from './panels/GeneratorPanel';
import AutoGeneratorPanel from './panels/AutoGeneratorPanel';
import HistoryPanel from './panels/HistoryPanel';
import SettingsPanel from './panels/SettingsPanel';
import type { QuestionPaper } from '../types';

type Tab = 'generator' | 'auto-generator' | 'history' | 'settings';

const Layout = () => {
  const [activeTab, setActiveTab] = useState<Tab>('generator');
  const { theme, accentColor } = useTheme();
  const [history, setHistory] = useState<QuestionPaper[]>([]);
  
  const addToHistory = (paper: QuestionPaper) => {
    setHistory(prev => [paper, ...prev]);
  };

  const deleteFromHistory = (paperId: string) => {
    setHistory(prev => prev.filter(p => p.id !== paperId));
  };
  
  const clearHistory = () => {
    setHistory([]);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'generator':
        return <GeneratorPanel onPaperGenerated={addToHistory} />;
      case 'auto-generator':
        return <AutoGeneratorPanel />;
      case 'history':
        return <HistoryPanel history={history} onDelete={deleteFromHistory} />;
      case 'settings':
        return <SettingsPanel onClearHistory={clearHistory} />;
      default:
        return null;
    }
  };
  
  const getTabClass = (tabName: Tab) => {
    const baseClass = "flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200";
    if (activeTab === tabName) {
        if (theme === 'neon') return `${baseClass} text-neon-${accentColor} drop-shadow-[0_0_5px_var(--tw-shadow-color)] shadow-neon-${accentColor}`;
        return `${baseClass} text-accent`;
    }
    return `${baseClass} text-gray-400 hover:text-accent dark:hover:text-gray-300`;
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <main className="flex-1 overflow-y-auto pb-20">
        {renderContent()}
      </main>
      <footer className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg">
        <nav className="flex justify-around max-w-lg mx-auto">
          <button className={getTabClass('generator')} onClick={() => setActiveTab('generator')}>
            <HomeIcon className="w-6 h-6" />
            <span className="text-xs font-medium">Generator</span>
          </button>
          <button className={getTabClass('auto-generator')} onClick={() => setActiveTab('auto-generator')}>
            <BoltIcon className="w-6 h-6" />
            <span className="text-xs font-medium">Auto</span>
          </button>
          <button className={getTabClass('history')} onClick={() => setActiveTab('history')}>
            <HistoryIcon className="w-6 h-6" />
            <span className="text-xs font-medium">History</span>
          </button>
          <button className={getTabClass('settings')} onClick={() => setActiveTab('settings')}>
            <SettingsIcon className="w-6 h-6" />
            <span className="text-xs font-medium">Settings</span>
          </button>
        </nav>
      </footer>
    </div>
  );
};

export default Layout;
