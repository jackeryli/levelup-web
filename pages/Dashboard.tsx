import React, { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { AttributeCard } from '../components/AttributeCard';
import { TaskListItem } from '../components/TaskListItem';
import { AttributeId, Attribute } from '../types';
import { RefreshCw } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { attributes, dailyTasks, completeDailyTask, checkDailyReset } = useGameStore();

  useEffect(() => {
    checkDailyReset();
    // Set up an interval to check for midnight reset while the app is open
    const interval = setInterval(checkDailyReset, 60000);
    return () => clearInterval(interval);
  }, [checkDailyReset]);

  // Determine highest level attribute for highlighting
  const attributeValues = Object.values(attributes) as Attribute[];
  const maxLevel = Math.max(...attributeValues.map(a => a.level));
  const highestAttrId = attributeValues.find(a => a.level === maxLevel)?.id;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      <section>
        <h2 className="text-2xl font-bold mb-6 flex items-center">
          <span className="w-1.5 h-8 bg-blue-500 rounded-full mr-3"></span>
          Character Stats
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {attributeValues.map((attr) => (
            <AttributeCard 
              key={attr.id} 
              attribute={attr} 
              isHighest={attr.id === highestAttrId && maxLevel > 1}
            />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center">
            <span className="w-1.5 h-8 bg-green-500 rounded-full mr-3"></span>
            Daily Tasks
          </h2>
          <div className="text-xs text-gray-500 flex items-center">
            <RefreshCw className="w-3 h-3 mr-1" /> Resets at Midnight
          </div>
        </div>
        
        <div className="space-y-3">
          {dailyTasks.map((task) => (
            <TaskListItem
              key={task.id}
              type="daily"
              description={task.description}
              isCompleted={task.isCompleted}
              goldReward={task.goldReward}
              onComplete={() => completeDailyTask(task.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};