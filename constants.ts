import { AttributeId, Attribute, LevelTask, DailyTask } from './types';
import { v4 as uuidv4 } from 'uuid'; // Assuming uuid availability, or we mock it

export const MAX_LEVEL = 10;

export const INITIAL_ATTRIBUTES: Record<AttributeId, Attribute> = {
  [AttributeId.STR]: {
    id: AttributeId.STR,
    name: 'Strength',
    level: 1,
    xpHistory: [],
    description: 'Physical fitness, endurance, and health.',
    color: 'bg-red-500',
  },
  [AttributeId.INT]: {
    id: AttributeId.INT,
    name: 'Intellect',
    level: 1,
    xpHistory: [],
    description: 'Knowledge, logic, and skill acquisition.',
    color: 'bg-blue-500',
  },
  [AttributeId.WILL]: {
    id: AttributeId.WILL,
    name: 'Willpower',
    level: 1,
    xpHistory: [],
    description: 'Discipline, mental fortitude, and focus.',
    color: 'bg-yellow-500',
  },
  [AttributeId.CHARM]: {
    id: AttributeId.CHARM,
    name: 'Charisma',
    level: 1,
    xpHistory: [],
    description: 'Social skills, empathy, and confidence.',
    color: 'bg-purple-500',
  },
};

export const LEVEL_TASKS_POOL: Omit<LevelTask, 'id' | 'isCompleted'>[] = [
  // STR
  { attributeId: AttributeId.STR, requiredLevel: 2, description: 'Do 10 pushups in a row.' },
  { attributeId: AttributeId.STR, requiredLevel: 3, description: 'Go for a 20-minute jog.' },
  { attributeId: AttributeId.STR, requiredLevel: 4, description: 'Hold a plank for 60 seconds.' },
  // INT
  { attributeId: AttributeId.INT, requiredLevel: 2, description: 'Read 10 pages of a non-fiction book.' },
  { attributeId: AttributeId.INT, requiredLevel: 3, description: 'Learn 5 phrases in a new language.' },
  { attributeId: AttributeId.INT, requiredLevel: 4, description: 'Watch an educational documentary.' },
  // WILL
  { attributeId: AttributeId.WILL, requiredLevel: 2, description: 'Make your bed immediately after waking up.' },
  { attributeId: AttributeId.WILL, requiredLevel: 3, description: 'Take a cold shower.' },
  { attributeId: AttributeId.WILL, requiredLevel: 4, description: 'Meditate for 10 minutes.' },
  // CHARM
  { attributeId: AttributeId.CHARM, requiredLevel: 2, description: 'Compliment a stranger or colleague.' },
  { attributeId: AttributeId.CHARM, requiredLevel: 3, description: 'Call a family member just to say hi.' },
  { attributeId: AttributeId.CHARM, requiredLevel: 4, description: 'Speak up in a meeting or group setting.' },
];

export const DAILY_TASKS_POOL: string[] = [
  "Drink 2 liters of water",
  "No sugar today",
  "Sleep 8 hours",
  "Walk 5,000 steps",
  "Journal for 5 minutes",
  "Clear email inbox",
  "Plan tomorrow's schedule",
  "Stretch for 5 minutes"
];

export const generateDailyTasks = (): DailyTask[] => {
  // Randomly select 3 unique tasks
  const shuffled = [...DAILY_TASKS_POOL].sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, 3);
  const today = new Date().toISOString().split('T')[0];

  return selected.map((desc) => ({
    id: `daily-${Math.random().toString(36).substr(2, 9)}`,
    description: desc,
    goldReward: 10,
    isCompleted: false,
    day: today,
  }));
};

export const generateInitialLevelTasks = (): LevelTask[] => {
  return LEVEL_TASKS_POOL.map((task) => ({
    ...task,
    id: `lvl-${task.attributeId}-${task.requiredLevel}`,
    isCompleted: false,
  }));
};
