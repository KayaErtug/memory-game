import React, { useState } from 'react';
import DifficultySelector from './components/DifficultySelector';
import MemoryBoard from './components/MemoryBoard';
import { Difficulty } from './types/game';
import { ArrowLeft, Brain } from 'lucide-react';

function App() {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | null>(null);
  const [gameInProgress, setGameInProgress] = useState(false);

  const handleDifficultySelect = (difficulty: Difficulty) => {
    setSelectedDifficulty(difficulty);
    setGameInProgress(true);
  };

  const handleBackToDashboard = () => {
    setSelectedDifficulty(null);
    setGameInProgress(false);
  };

  const handleGameComplete = () => {
    setGameInProgress(false);
  };

  return (
    <div 
      className="min-h-screen p-4 transition-all duration-1000"
      style={{
        background: `linear-gradient(135deg, 
          #00081c 0%, 
          #00071b 25%, 
          #00081b 50%, 
          #00091d 75%, 
          #00061a 100%
        )`
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Brain size={40} className="text-blue-400" />
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Memory Card Game
            </h1>
          </div>
          
          {selectedDifficulty && (
            <>
              <h2 className="text-xl md:text-2xl font-semibold text-white/90 mb-4">
                Game Board
              </h2>
              <button
                onClick={handleBackToDashboard}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 backdrop-blur-sm"
              >
                <ArrowLeft size={20} />
                Back to Dashboard
              </button>
            </>
          )}
        </div>

        {/* Game Content */}
        {!selectedDifficulty ? (
          <div className="text-center">
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-semibold text-white/90 mb-4">
                Choose Your Challenge
              </h2>
              <p className="text-white/70 text-lg max-w-2xl mx-auto">
                Test your memory skills! Flip cards to find matching pairs. 
                The fewer moves you make, the better your score!
              </p>
            </div>
            
            <DifficultySelector
              selectedDifficulty={selectedDifficulty}
              onSelectDifficulty={handleDifficultySelect}
              disabled={false}
            />
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-blue-400 text-2xl mb-2">🧠</div>
                <h3 className="text-white font-semibold mb-2">Memory Training</h3>
                <p className="text-white/70 text-sm">Improve your cognitive abilities and concentration</p>
              </div>
              
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-green-400 text-2xl mb-2">⚡</div>
                <h3 className="text-white font-semibold mb-2">Quick Thinking</h3>
                <p className="text-white/70 text-sm">Challenge yourself to find matches as fast as possible</p>
              </div>
              
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-purple-400 text-2xl mb-2">🏆</div>
                <h3 className="text-white font-semibold mb-2">Achievement</h3>
                <p className="text-white/70 text-sm">Earn rewards and unlock special features</p>
              </div>
            </div>
          </div>
        ) : (
          <MemoryBoard 
            difficulty={selectedDifficulty}
            onGameComplete={handleGameComplete}
          />
        )}
      </div>
    </div>
  );
}

export default App;