
import React, { useState } from 'react';
import { SUBJECTS, DIFFICULTIES } from '../../constants';
import type { Subject, Difficulty, QuestionPaper } from '../../types';
import { generateQuestionPaper } from '../../services/geminiService';
import { LoaderIcon, MenuIcon } from '../icons/GeneralIcons';
import { useTheme } from '../../context/ThemeContext';

interface SubjectCardProps {
  subject: Subject;
  onClick: () => void;
}

const SubjectCard: React.FC<SubjectCardProps> = ({ subject, onClick }) => {
    const { theme } = useTheme();
    
    const neonEffect = theme === 'neon' 
        ? 'border-accent/50 hover:border-accent hover:shadow-[0_0_15px_var(--colors-accent-DEFAULT)]'
        : '';
        
    return (
        <button
            onClick={onClick}
            className={`bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md hover:shadow-lg dark:hover:bg-gray-700 border dark:border-gray-700 transition-all duration-300 flex items-center space-x-4 transform hover:-translate-y-1 ${neonEffect}`}
        >
            <subject.icon />
            <span className="font-semibold text-gray-800 dark:text-gray-200">{subject.name}</span>
        </button>
    );
};

interface QuestionPaperViewProps {
    paper: QuestionPaper;
    onSave: () => void;
}

const QuestionPaperView: React.FC<QuestionPaperViewProps> = ({ paper, onSave }) => (
    <div className="p-4 md:p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg animate-fade-in">
        <div className="text-center border-b-2 border-gray-300 dark:border-gray-600 pb-4 mb-4">
            <h2 className="text-2xl font-bold text-accent">{paper.subject}</h2>
            <div className="flex justify-around text-sm text-gray-600 dark:text-gray-400 mt-2">
                <span>Maximum Marks: {paper.maxMarks}</span>
                <span>Time: {paper.time}</span>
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
        <button 
            onClick={onSave}
            className="w-full mt-4 bg-accent hover:bg-accent/90 text-accent-foreground font-bold py-2 px-4 rounded-lg transition"
        >
            Save to History
        </button>
    </div>
);


interface GeneratorPanelProps {
    onPaperGenerated: (paper: QuestionPaper) => void;
}

const GeneratorPanel: React.FC<GeneratorPanelProps> = ({ onPaperGenerated }) => {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedPaper, setGeneratedPaper] = useState<QuestionPaper | null>(null);

  const handleGenerate = async (subjectName: string) => {
    setIsLoading(true);
    setError(null);
    setGeneratedPaper(null);
    setSelectedSubject(subjectName);

    try {
      const paper = await generateQuestionPaper(subjectName, difficulty);
      setGeneratedPaper(paper);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveToHistory = () => {
    if (generatedPaper) {
        onPaperGenerated(generatedPaper);
        setGeneratedPaper(null);
        setSelectedSubject(null);
        alert('Question paper saved to history!');
    }
  }

  if (generatedPaper) {
    return (
        <div className="p-4">
            <button onClick={() => setGeneratedPaper(null)} className="mb-4 text-accent font-semibold">&larr; Back to Subjects</button>
            <QuestionPaperView paper={generatedPaper} onSave={handleSaveToHistory} />
        </div>
    );
  }

  return (
    <div className="p-4">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Centralized Question Bank</h1>
        <button className="text-gray-500 dark:text-gray-400 hover:text-accent"><MenuIcon /></button>
      </header>

      <div className="mb-6">
        <label htmlFor="difficulty" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select Difficulty</label>
        <select
          id="difficulty"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value as Difficulty)}
          className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-accent focus:border-accent"
        >
          {DIFFICULTIES.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center text-center p-8">
            <LoaderIcon className="w-12 h-12 text-accent" />
            <p className="mt-4 text-lg font-semibold">Generating paper for {selectedSubject}...</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">This may take a moment.</p>
        </div>
      ) : error ? (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md" role="alert">
            <p className="font-bold">Error</p>
            <p>{error}</p>
            <button onClick={() => setError(null)} className="mt-2 text-sm font-semibold">Try again</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SUBJECTS.map((subject) => (
            <SubjectCard key={subject.name} subject={subject} onClick={() => handleGenerate(subject.name)} />
          ))}
        </div>
      )}
    </div>
  );
};

export default GeneratorPanel;
