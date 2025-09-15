
import React, { useState } from 'react';
import { SUBJECTS } from '../../constants';
import type { Question } from '../../types';
import { generateRandomQuestions } from '../../services/geminiService';
import { LoaderIcon } from '../icons/GeneralIcons';

const AutoGeneratorPanel = () => {
    const [selectedSubject, setSelectedSubject] = useState<string>(SUBJECTS[0].name);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [questions, setQuestions] = useState<Question[]>([]);

    const handleGenerate = async () => {
        setIsLoading(true);
        setError(null);
        setQuestions([]);
        try {
            const result = await generateRandomQuestions(selectedSubject);
            setQuestions(result);
        } catch (err: any) {
            setError(err.message || 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="p-4">
            <header className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Automatic Generator</h1>
                <p className="text-gray-500 dark:text-gray-400">Generate 15 random questions from any subject.</p>
            </header>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="flex-grow bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-accent focus:border-accent"
                >
                    {SUBJECTS.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                </select>
                <button
                    onClick={handleGenerate}
                    disabled={isLoading}
                    className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold py-2 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? 'Generating...' : 'Generate Questions'}
                </button>
            </div>
            
            {isLoading && (
                <div className="flex flex-col items-center justify-center text-center p-8">
                    <LoaderIcon className="w-10 h-10 text-accent" />
                    <p className="mt-3 font-semibold">Generating questions...</p>
                </div>
            )}
            
            {error && (
                <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md" role="alert">
                    <p className="font-bold">Error</p>
                    <p>{error}</p>
                </div>
            )}
            
            {questions.length > 0 && (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                    <h2 className="text-xl font-semibold mb-4">Generated Questions for {selectedSubject}</h2>
                    <ol className="list-decimal list-inside space-y-3">
                        {questions.map(q => (
                            <li key={q.id} className="text-gray-800 dark:text-gray-200">{q.text}</li>
                        ))}
                    </ol>
                </div>
            )}
        </div>
    );
};

export default AutoGeneratorPanel;
