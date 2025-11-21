export enum AttributeId {
  STR = 'STR',
  INT = 'INT',
  WILL = 'WILL',
  CHARM = 'CHARM',
}

export interface Attribute {
  id: AttributeId;
  name: string;
  level: number;
  xpHistory: string[]; // ISO Date strings
  description: string;
  color: string;
}

export interface Task {
  id: string;
  description: string;
  isCompleted: boolean;
  completedAt?: string; // ISO Date string
}

export interface LevelTask extends Task {
  attributeId: AttributeId;
  requiredLevel: number; // The level this task helps you reach (e.g., to get to Lvl 2)
}

export interface DailyTask extends Task {
  goldReward: number;
  day: string; // ISO Date string (YYYY-MM-DD)
}

export interface UserState {
  uid: string;
  gold: number;
  lastDailyReset: string; // ISO Date string
  attributes: Record<AttributeId, Attribute>;
  levelTasks: LevelTask[];
  dailyTasks: DailyTask[];
}

export interface GameStore extends UserState {
  // Actions
  completeDailyTask: (taskId: string) => void;
  completeLevelTask: (taskId: string) => void;
  checkDailyReset: () => void;
  
  // UI State for celebrations
  levelUpEvent: {
    active: boolean;
    attributeId: AttributeId | null;
    newLevel: number;
  };
  dismissLevelUp: () => void;
}
