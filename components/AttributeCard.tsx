import React from 'react';
import { Attribute } from '../types';
import { MAX_LEVEL } from '../constants';
import { Card } from './ui/Card';
import { Dumbbell, Brain, Flame, Sparkles } from 'lucide-react';

interface Props {
  attribute: Attribute;
  isHighest: boolean;
}

export const AttributeCard: React.FC<Props> = ({ attribute, isHighest }) => {
  const percentage = (attribute.level / MAX_LEVEL) * 100;

  const Icon = () => {
    switch (attribute.id) {
      case 'STR': return <Dumbbell className="w-6 h-6 text-white" />;
      case 'INT': return <Brain className="w-6 h-6 text-white" />;
      case 'WILL': return <Flame className="w-6 h-6 text-white" />;
      case 'CHARM': return <Sparkles className="w-6 h-6 text-white" />;
    }
  };

  const getRingColor = () => {
    switch (attribute.id) {
      case 'STR': return 'ring-red-500/50';
      case 'INT': return 'ring-blue-500/50';
      case 'WILL': return 'ring-yellow-500/50';
      case 'CHARM': return 'ring-purple-500/50';
    }
  };

  return (
    <Card className={`relative overflow-hidden ${isHighest ? `ring-2 ${getRingColor()} shadow-lg shadow-black/40` : 'border-gray-800'}`}>
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-lg ${attribute.color}`}>
          <Icon />
        </div>
        <div className="text-right">
          <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Level</span>
          <div className="text-2xl font-bold leading-none">{attribute.level} <span className="text-sm text-gray-600">/ {MAX_LEVEL}</span></div>
        </div>
      </div>
      
      <h3 className="text-xl font-bold mb-1">{attribute.name}</h3>
      <p className="text-sm text-gray-400 mb-4 h-10 line-clamp-2">{attribute.description}</p>

      {/* Progress Bar */}
      <div className="w-full bg-gray-900 rounded-full h-2.5 mb-1 overflow-hidden">
        <div 
          className={`h-2.5 rounded-full transition-all duration-1000 ease-out ${attribute.color}`} 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <div className="text-right text-xs text-gray-500 font-mono">
        {percentage.toFixed(0)}% Max Potential
      </div>
    </Card>
  );
};