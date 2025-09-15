import React, { useState } from 'react';
import type { QuestionPaper, Section, Question } from '../../types';
// FIX: Import `HistoryIcon` to resolve reference error.
import { DownloadIcon, TrashIcon, HistoryIcon } from '../icons/GeneralIcons';

interface QuestionPaperViewProps {
    paper: QuestionPaper;
}

const QuestionPaperView: React.FC<QuestionPaperViewProps> = ({ paper }) => (
    <div className="p-4 md:p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
        <div className="text-center border-b-2 border-gray-300 dark:border-gray-600 pb-4 mb-4">
            <h2 className="text-2xl font-bold text-accent">{paper.subject}</h2>
            <div className="flex justify-around text-sm text-gray-600 dark:text-gray-400 mt-2">
                <span>Maximum Marks: {paper.maxMarks}</span>
                <span>Time: {paper.time}</span>
                 <span>Difficulty: {paper.difficulty}</span>
            </div>
        </div>
        {paper.sections.map((section, idx) => (
            <div key={idx} className="mb-6">
                <h3 className="text-xl font-semibold mb-2">{section.title}</h3>
                <p className="italic text-gray-500 dark:text-gray-400 text-sm mb-3">
                    {section.instructions} {section.marks}
                </p>
                <ol className="list-decimal list-inside space-y-3">
                    {section.questions.map(q => (
                        <li key={q.id} className="text-gray-800 dark:text-gray-200 ml-4">{q.text}</li>
                    ))}
                </ol>
            </div>
        ))}
    </div>
);


interface HistoryPanelProps {
    history: QuestionPaper[];
    onDelete: (paperId: string) => void;
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onDelete }) => {
    const [viewingPaper, setViewingPaper] = useState<QuestionPaper | null>(null);
    
    if (viewingPaper) {
        return (
            <div className="p-4">
                <button onClick={() => setViewingPaper(null)} className="mb-4 text-accent font-semibold">&larr; Back to History</button>
                <QuestionPaperView paper={viewingPaper} />
            </div>
        );
    }
    
    return (
        <div className="p-4">
            <header className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">History</h1>
                <p className="text-gray-500 dark:text-gray-400">View your previously generated question papers.</p>
            </header>
            
            {history.length === 0 ? (
                <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow">
                    <HistoryIcon className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto" />
                    <p className="mt-4 text-gray-500 dark:text-gray-400">No question papers generated yet.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {history.map(paper => (
                        <div key={paper.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md flex items-center justify-between">
                            <div>
                                <h2 className="font-semibold text-lg">{paper.subject}</h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {paper.difficulty} &middot; Generated on {new Date(paper.generatedAt).toLocaleDateString()}
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={() => setViewingPaper(paper)} className="text-sm text-accent font-semibold">View</button>
                                <button className="p-2 text-gray-500 hover:text-green-500 dark:hover:text-green-400 transition">
                                    <DownloadIcon className="w-5 h-5"/>
                                </button>
                                <button onClick={() => onDelete(paper.id)} className="p-2 text-gray-500 hover:text-red-500 dark:hover:text-red-400 transition">
                                    <TrashIcon className="w-5 h-5"/>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default HistoryPanel;