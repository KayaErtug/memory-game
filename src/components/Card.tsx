import React from 'react';
import * as Icons from 'lucide-react';
import { Card as CardType } from '../types/game';

interface CardProps {
  card: CardType;
  onClick: (id: string) => void;
  disabled: boolean;
}

const Card: React.FC<CardProps> = ({ card, onClick, disabled }) => {
  const IconComponent = (Icons as any)[card.icon] || Icons.Star;

  return (
    <div 
      className={`
        relative w-full aspect-square cursor-pointer transform transition-all duration-300 perspective-1000
        ${!disabled && !card.isFlipped && !card.isMatched ? 'hover:scale-105' : ''}
        ${!disabled && !card.isFlipped && !card.isMatched ? 'active:scale-95' : ''}
        ${disabled ? 'cursor-not-allowed' : ''}
      `}
      onClick={() => !disabled && !card.isFlipped && !card.isMatched && onClick(card.id)}
    >
      <div 
        className={`
          relative w-full h-full transition-transform duration-500 transform-style-preserve-3d
          ${card.isFlipped || card.isMatched ? 'rotate-y-180' : ''}
        `}
      >
        {/* Card Back */}
        <div className="absolute inset-0 w-full h-full backface-hidden rounded-xl shadow-lg bg-gradient-to-br from-slate-700 to-slate-800 border-2 border-slate-600">
          <div className="flex items-center justify-center h-full">
            <span className="text-2xl md:text-3xl lg:text-4xl font-bold text-white opacity-80">
              MC
            </span>
          </div>
        </div>
        
        {/* Card Front */}
        <div 
          className={`
            absolute inset-0 w-full h-full backface-hidden rounded-xl shadow-lg rotate-y-180 border-2 border-white/20
            ${card.isMatched ? 'opacity-60' : 'opacity-100'}
          `}
          style={{ backgroundColor: card.color }}
        >
          <div className="flex items-center justify-center h-full">
            <IconComponent 
              size={window.innerWidth < 768 ? 24 : window.innerWidth < 1024 ? 32 : 40} 
              className="text-white drop-shadow-lg" 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;