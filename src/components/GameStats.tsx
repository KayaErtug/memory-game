import React from 'react';
import { GameStats as GameStatsType } from '../types/game';
import { Clock, Target, Trophy } from 'lucide-react';

interface GameStatsProps {
  stats: GameStatsType;
}

const GameStats: React.FC<GameStatsProps> = ({ stats }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-6">
      <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3 flex items-center gap-2 text-white">
        <Target size={20} className="text-blue-400" />
        <span className="text-sm font-medium">Moves: {stats.moves}</span>
      </div>
      
      <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3 flex items-center gap-2 text-white">
        <Clock size={20} className="text-green-400" />
        <span className="text-sm font-medium">Time: {formatTime(stats.time)}</span>
      </div>
      
      <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3 flex items-center gap-2 text-white">
        <Trophy size={20} className="text-yellow-400" />
        <span className="text-sm font-medium">Pairs: {stats.remainingPairs}</span>
      </div>
    </div>
  );
};

export default GameStats;