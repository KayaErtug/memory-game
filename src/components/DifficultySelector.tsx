import React from 'react';
import { Difficulty } from '../types/game';

interface DifficultySelectorProps {
  selectedDifficulty: Difficulty | null;
  onSelectDifficulty: (difficulty: Difficulty) => void;
  disabled: boolean;
}

const DifficultySelector: React.FC<DifficultySelectorProps> = ({
  selectedDifficulty,
  onSelectDifficulty,
  disabled
}) => {
  const difficulties = [
    { key: 'easy' as Difficulty, label: 'Easy', description: '4×4 Grid' },
    { key: 'medium' as Difficulty, label: 'Medium', description: '5×6 Grid' },
    { key: 'hard' as Difficulty, label: 'Hard', description: '6×6 Grid' }
  ];

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-8">
      {difficulties.map((diff) => (
        <button
          key={diff.key}
          onClick={() => onSelectDifficulty(diff.key)}
          disabled={disabled}
          className={`
            px-6 py-4 rounded-xl font-semibold transition-all duration-300 transform
            ${selectedDifficulty === diff.key 
              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-2xl scale-105 ring-4 ring-blue-400/30' 
              : 'bg-white/10 text-white hover:bg-white/20 hover:scale-105'
            }
            ${disabled && selectedDifficulty !== diff.key ? 'opacity-50 cursor-not-allowed' : ''}
            ${!disabled ? 'hover:shadow-xl active:scale-95' : ''}
          `}
        >
          <div className="text-center">
            <div className="text-lg">{diff.label}</div>
            <div className="text-sm opacity-80">{diff.description}</div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default DifficultySelector;