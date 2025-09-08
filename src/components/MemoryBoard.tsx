import React, { useState, useEffect, useCallback } from 'react';
import Card from './Card';
import GameStats from './GameStats';
import { Card as CardType, Difficulty, GameConfig, GameStats as GameStatsType } from '../types/game';
import { Sparkles } from 'lucide-react';

interface MemoryBoardProps {
  difficulty: Difficulty;
  onGameComplete: () => void;
}

const MemoryBoard: React.FC<MemoryBoardProps> = ({ difficulty, onGameComplete }) => {
  const [cards, setCards] = useState<CardType[]>([]);
  const [flippedCards, setFlippedCards] = useState<string[]>([]);
  const [gameStats, setGameStats] = useState<GameStatsType>({
    moves: 0,
    time: 0,
    remainingPairs: 0,
    isComplete: false
  });
  const [gameStarted, setGameStarted] = useState(false);
  const [showWinMessage, setShowWinMessage] = useState(false);

  const gameConfigs: Record<Difficulty, GameConfig> = {
    easy: { rows: 4, cols: 4, pairs: 8 },
    medium: { rows: 5, cols: 6, pairs: 15 },
    hard: { rows: 6, cols: 6, pairs: 18 }
  };

  const cardIcons = [
    'Star', 'Heart', 'Diamond', 'Circle', 'Square', 'Triangle', 'Hexagon', 'Octagon',
    'Crown', 'Gem', 'Shield', 'Sword', 'Wand', 'Key', 'Lock', 'Bell',
    'Sun', 'Moon', 'Cloud', 'Lightning', 'Fire', 'Snowflake', 'Leaf', 'Flower'
  ];

  const cardColors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD',
    '#98D8E8', '#F7DC6F', '#BB8FCE', '#85C1E9', '#F8C471', '#82E0AA',
    '#F1948A', '#85C1E9', '#F7DC6F', '#BB8FCE', '#98D8E8', '#96CEB4',
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFEAA7', '#DDA0DD', '#82E0AA'
  ];

  const createCards = useCallback(() => {
    const config = gameConfigs[difficulty];
    const selectedIcons = cardIcons.slice(0, config.pairs);
    const selectedColors = cardColors.slice(0, config.pairs);
    
    const cardPairs: CardType[] = [];
    
    selectedIcons.forEach((icon, index) => {
      cardPairs.push(
        {
          id: `${icon}-1`,
          icon,
          color: selectedColors[index],
          isFlipped: false,
          isMatched: false
        },
        {
          id: `${icon}-2`,
          icon,
          color: selectedColors[index],
          isFlipped: false,
          isMatched: false
        }
      );
    });

    // Shuffle cards
    for (let i = cardPairs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cardPairs[i], cardPairs[j]] = [cardPairs[j], cardPairs[i]];
    }

    return cardPairs;
  }, [difficulty]);

  const initializeGame = useCallback(() => {
    const newCards = createCards();
    setCards(newCards);
    setFlippedCards([]);
    setGameStats({
      moves: 0,
      time: 0,
      remainingPairs: gameConfigs[difficulty].pairs,
      isComplete: false
    });
    setGameStarted(false);
    setShowWinMessage(false);
  }, [createCards, difficulty]);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (gameStarted && !gameStats.isComplete) {
      interval = setInterval(() => {
        setGameStats(prev => ({ ...prev, time: prev.time + 1 }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameStarted, gameStats.isComplete]);

  const handleCardClick = (cardId: string) => {
    if (!gameStarted) {
      setGameStarted(true);
    }

    if (flippedCards.length === 2) return;

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    setCards(prev => prev.map(card => 
      card.id === cardId ? { ...card, isFlipped: true } : card
    ));

    if (newFlippedCards.length === 2) {
      setGameStats(prev => ({ ...prev, moves: prev.moves + 1 }));
      
      const [firstCard, secondCard] = newFlippedCards.map(id => 
        cards.find(card => card.id === id)
      );

      if (firstCard && secondCard && firstCard.icon === secondCard.icon) {
        // Match found
        setTimeout(() => {
          setCards(prev => prev.map(card => 
            newFlippedCards.includes(card.id) 
              ? { ...card, isMatched: true }
              : card
          ));
          setFlippedCards([]);
          
          setGameStats(prev => {
            const newRemainingPairs = prev.remainingPairs - 1;
            const isComplete = newRemainingPairs === 0;
            
            if (isComplete) {
              setShowWinMessage(true);
              onGameComplete();
            }
            
            return {
              ...prev,
              remainingPairs: newRemainingPairs,
              isComplete
            };
          });
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setCards(prev => prev.map(card => 
            newFlippedCards.includes(card.id) 
              ? { ...card, isFlipped: false }
              : card
          ));
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  const config = gameConfigs[difficulty];

  return (
    <div className="w-full max-w-6xl mx-auto">
      <GameStats stats={gameStats} />
      
      <div 
        className={`
          grid gap-2 md:gap-3 lg:gap-4 mx-auto justify-center mb-8
          ${difficulty === 'easy' ? 'grid-cols-4 max-w-md' : ''}
          ${difficulty === 'medium' ? 'grid-cols-5 sm:grid-cols-6 max-w-2xl' : ''}
          ${difficulty === 'hard' ? 'grid-cols-4 sm:grid-cols-6 max-w-3xl' : ''}
        `}
        style={{
          gridTemplateRows: `repeat(${config.rows}, minmax(0, 1fr))`
        }}
      >
        {cards.map(card => (
          <Card
            key={card.id}
            card={card}
            onClick={handleCardClick}
            disabled={flippedCards.length === 2}
          />
        ))}
      </div>

      {showWinMessage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 text-center max-w-md mx-4 transform animate-bounce">
            <div className="mb-4">
              <Sparkles size={48} className="text-yellow-500 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                Congratulations! 🎉
              </h3>
              <p className="text-gray-600 mb-4">
                You completed the game in {gameStats.moves} moves and {Math.floor(gameStats.time / 60)}:{(gameStats.time % 60).toString().padStart(2, '0')}!
              </p>
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 px-4 rounded-lg font-semibold">
                🎰 Spin Wheel Chance Unlocked!
              </div>
            </div>
            <button
              onClick={() => {
                setShowWinMessage(false);
                initializeGame();
              }}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MemoryBoard;