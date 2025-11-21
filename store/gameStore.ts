
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GameStore, AttributeId } from '../types';
import { INITIAL_ATTRIBUTES, generateDailyTasks, generateInitialLevelTasks, MAX_LEVEL } from '../constants';

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      uid: 'local-user',
      gold: 0,
      lastDailyReset: new Date().toISOString(),
      attributes: INITIAL_ATTRIBUTES,
      levelTasks: generateInitialLevelTasks(),
      dailyTasks: generateDailyTasks(),
      
      levelUpEvent: {
        active: false,
        attributeId: null,
        newLevel: 0,
      },

      checkDailyReset: () => {
        const lastReset = new Date(get().lastDailyReset);
        const now = new Date();
        
        // Check if it's a different day
        const isSameDay = 
          lastReset.getFullYear() === now.getFullYear() &&
          lastReset.getMonth() === now.getMonth() &&
          lastReset.getDate() === now.getDate();

        if (!isSameDay) {
          set({
            dailyTasks: generateDailyTasks(),
            lastDailyReset: now.toISOString(),
          });
        }
      },

      completeDailyTask: (taskId: string) => {
        const { dailyTasks, gold } = get();
        const taskIndex = dailyTasks.findIndex((t) => t.id === taskId);
        
        if (taskIndex === -1 || dailyTasks[taskIndex].isCompleted) return;

        const updatedTasks = [...dailyTasks];
        updatedTasks[taskIndex] = {
          ...updatedTasks[taskIndex],
          isCompleted: true,
          completedAt: new Date().toISOString(),
        };

        set({
          dailyTasks: updatedTasks,
          gold: gold + updatedTasks[taskIndex].goldReward,
        });
      },

      completeLevelTask: (taskId: string) => {
        const { levelTasks, attributes } = get();
        const taskIndex = levelTasks.findIndex((t) => t.id === taskId);

        if (taskIndex === -1 || levelTasks[taskIndex].isCompleted) return;

        const task = levelTasks[taskIndex];
        const attribute = attributes[task.attributeId];

        // Logic: Can only complete if current level matches required level - 1
        // (e.g. Must be level 1 to complete level 2 task)
        if (attribute.level !== task.requiredLevel - 1) return; 
        if (attribute.level >= MAX_LEVEL) return;

        const updatedTasks = [...levelTasks];
        updatedTasks[taskIndex] = {
          ...updatedTasks[taskIndex],
          isCompleted: true,
          completedAt: new Date().toISOString(),
        };

        const newLevel = attribute.level + 1;
        const updatedAttributes = {
          ...attributes,
          [task.attributeId]: {
            ...attribute,
            level: newLevel,
            xpHistory: [...attribute.xpHistory, new Date().toISOString()],
          },
        };

        set({
          levelTasks: updatedTasks,
          attributes: updatedAttributes,
          levelUpEvent: {
            active: true,
            attributeId: task.attributeId,
            newLevel: newLevel,
          },
        });
      },

      dismissLevelUp: () => {
        set({
          levelUpEvent: {
            active: false,
            attributeId: null,
            newLevel: 0,
          },
        });
      },
    }),
    {
      name: 'level-up-life-storage',
    }
  )
);
