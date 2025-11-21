
import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { TaskListItem } from '../components/TaskListItem';
import { AttributeId } from '../types';

export const Quests: React.FC = () => {
  const { levelTasks, attributes, completeLevelTask } = useGameStore();
  const [filter, setFilter] = useState<AttributeId | 'ALL'>('ALL');

  const filteredTasks = levelTasks.filter(task => 
    filter === 'ALL' ? true : task.attributeId === filter
  );

  // Sort: Available (can complete) -> Locked (future) -> Completed
  const sortedTasks = filteredTasks.sort((a, b) => {
    const attrA = attributes[a.attributeId];
    const attrB = attributes[b.attributeId];
    
    // Check if available (required level is current level + 1)
    const aAvailable = !a.isCompleted && attrA.level === a.requiredLevel - 1;
    const bAvailable = !b.isCompleted && attrB.level === b.requiredLevel - 1;

    if (aAvailable && !bAvailable) return -1;
    if (!aAvailable && bAvailable) return 1;
    
    if (a.isCompleted && !b.isCompleted) return 1;
    if (!a.isCompleted && b.isCompleted) return -1;

    return 0;
  });

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold flex items-center">
          <span className="w-1.5 h-8 bg-purple-500 rounded-full mr-3"></span>
          Progression Quests
        </h2>
        
        <div className="flex space-x-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
          {(['ALL', ...Object.values(AttributeId)] as const).map((key) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap
                ${filter === key 
                  ? 'bg-gray-100 text-gray-900' 
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {sortedTasks.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No quests available for this filter.
          </div>
        )}
        {sortedTasks.map((task) => {
          const currentLevel = attributes[task.attributeId].level;
          const isAvailable = currentLevel === task.requiredLevel - 1;
          const isLocked = currentLevel < task.requiredLevel - 1;
          
          return (
            <div key={task.id} className={isLocked ? 'opacity-50 grayscale' : ''}>
              {isLocked && !task.isCompleted && (
                <div className="text-xs text-gray-500 mb-1 uppercase tracking-wide font-bold ml-1">
                  Requires {task.attributeId} Level {task.requiredLevel - 1}
                </div>
              )}
              <TaskListItem
                type="level"
                description={`${task.attributeId} [Lvl ${task.requiredLevel}]: ${task.description}`}
                isCompleted={task.isCompleted}
                disabled={!isAvailable && !task.isCompleted}
                onComplete={() => completeLevelTask(task.id)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
