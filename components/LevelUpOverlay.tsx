
import React, { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { AttributeId } from '../types';

export const LevelUpOverlay: React.FC = () => {
  const { levelUpEvent, dismissLevelUp, attributes } = useGameStore();

  // Disable scrolling when modal is open
  useEffect(() => {
    if (levelUpEvent.active) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [levelUpEvent.active]);

  if (!levelUpEvent.active || !levelUpEvent.attributeId) return null;

  const attribute = attributes[levelUpEvent.attributeId];

  const getColor = (id: AttributeId) => {
    switch (id) {
      case AttributeId.STR: return 'text-red-500 shadow-red-500/50';
      case AttributeId.INT: return 'text-blue-500 shadow-blue-500/50';
      case AttributeId.WILL: return 'text-yellow-500 shadow-yellow-500/50';
      case AttributeId.CHARM: return 'text-purple-500 shadow-purple-500/50';
      default: return 'text-white';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="flex flex-col items-center justify-center text-center p-8 max-w-md w-full animate-in zoom-in-50 duration-500 slide-in-from-bottom-10">
        <div className="relative mb-8">
          <div className={`absolute inset-0 blur-3xl opacity-30 ${attribute.color.replace('bg-', 'bg-')}`}></div>
          <h1 className="text-5xl font-extrabold tracking-tighter text-white mb-2 uppercase drop-shadow-2xl">
            Level Up!
          </h1>
        </div>
        
        <div className="mb-8 transform transition-all hover:scale-105 duration-300">
          <span className={`text-6xl font-black ${getColor(attribute.id)} drop-shadow-[0_0_35px_rgba(255,255,255,0.2)]`}>
            {attribute.name}
          </span>
        </div>

        <div className="flex items-center justify-center space-x-4 text-2xl font-bold text-gray-300 mb-12">
          <span className="opacity-50">{levelUpEvent.newLevel - 1}</span>
          <svg className="w-8 h-8 text-white animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
          <span className="text-4xl text-white scale-110">{levelUpEvent.newLevel}</span>
        </div>

        <button 
          onClick={dismissLevelUp}
          className="px-12 py-4 bg-white text-black font-bold text-lg rounded-full hover:scale-105 hover:bg-gray-200 transition-all duration-200 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
        >
          Continue Journey
        </button>
      </div>
    </div>
  );
};
