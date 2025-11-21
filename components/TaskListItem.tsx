
import React, { useState } from 'react';
import { CheckCircle2, Circle, Coins } from 'lucide-react';

interface Props {
  description: string;
  isCompleted: boolean;
  goldReward?: number;
  onComplete: () => void;
  disabled?: boolean;
  type: 'daily' | 'level';
}

export const TaskListItem: React.FC<Props> = ({ 
  description, 
  isCompleted, 
  goldReward, 
  onComplete, 
  disabled = false,
  type 
}) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    if (isCompleted || disabled) return;
    setIsAnimating(true);
    onComplete();
    // Animation reset usually handled by re-render or timeout if not removed
    setTimeout(() => setIsAnimating(false), 1000);
  };

  return (
    <div 
      onClick={handleClick}
      className={`
        group relative flex items-center p-4 rounded-xl border transition-all duration-300
        ${isCompleted 
          ? 'bg-gray-900/50 border-gray-800 opacity-60' 
          : disabled 
            ? 'bg-gray-900/30 border-gray-800 opacity-40 cursor-not-allowed' 
            : 'bg-gray-850 border-gray-700 hover:bg-gray-800 hover:border-gray-600 cursor-pointer hover:shadow-md'
        }
      `}
    >
      <div className="flex-shrink-0 mr-4">
        {isCompleted ? (
          <CheckCircle2 className="w-6 h-6 text-green-500" />
        ) : (
          <Circle className={`w-6 h-6 text-gray-500 transition-colors ${!disabled && 'group-hover:text-gray-300'}`} />
        )}
      </div>

      <div className="flex-grow">
        <p className={`font-medium text-sm sm:text-base ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-200'}`}>
          {description}
        </p>
      </div>

      {goldReward && !isCompleted && (
        <div className="flex-shrink-0 flex items-center text-yellow-500 text-sm font-bold bg-yellow-500/10 px-2 py-1 rounded-full ml-3">
          <Coins className="w-3 h-3 mr-1" />
          +{goldReward}
        </div>
      )}

      {/* Animation for completing */}
      {isAnimating && goldReward && (
        <div className="absolute right-4 top-[-20px] text-yellow-400 font-bold animate-bounce">
          +{goldReward} Gold!
        </div>
      )}
    </div>
  );
};
