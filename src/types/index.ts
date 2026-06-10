export type Subject = "数学二" | "875" | "英语" | "政治" | "综合";

export type UserProfile = {
  id: number;
  target_school: string;
  target_major: string;
  stage: string;
  level: number;
  xp: number;
  coins: number;
  boss_tickets: number;
  current_streak: number;
  total_study_days: number;
  created_at: string;
  updated_at: string;
};

export type DailyTask = {
  id: number;
  date: string;
  title: string;
  subject: Subject;
  xp_reward: number;
  coin_reward: number;
  task_type: string;
  boss_key?: string | null;
  boss_damage: number;
  completed: number;
  completed_at?: string | null;
};

export type MainQuest = {
  id: number;
  title: string;
  subject: Subject;
  description: string;
  progress: number;
  total_questions: number;
  completed_questions: number;
  xp_reward: number;
  coin_reward: number;
  completed: number;
  completed_at?: string | null;
};

export type Boss = {
  id: number;
  boss_key: string;
  name: string;
  subject: Subject;
  hp: number;
  current_hp: number;
  damage_hint: string;
  xp_reward: number;
  coin_reward: number;
  title_reward: string;
  defeated: number;
  defeated_at?: string | null;
};

export type Achievement = {
  id: number;
  code: string;
  title: string;
  description: string;
  unlocked: number;
  unlocked_at?: string | null;
};

export type StudyLog = {
  id: number;
  date: string;
  xp_gained: number;
  coins_gained: number;
  tasks_completed: number;
  total_tasks: number;
  math_progress_delta: number;
  boss_defeated: string;
  streak: number;
  rating: string;
  created_at: string;
};

export type ShopItem = {
  id: number;
  item_key: string;
  title: string;
  description: string;
  cost: number;
  icon: string;
  stock: number;
};

export type Purchase = {
  id: number;
  item_key: string;
  title: string;
  cost: number;
  created_at: string;
};

export type MonthlyPaperTask = {
  id: number;
  month: string;
  subject: Subject;
  title: string;
  completed: number;
  completed_at?: string | null;
};

export type FocusSession = {
  id: number;
  subject: Subject;
  started_at: string;
  ended_at: string;
  minutes: number;
  xp_reward: number;
  coin_reward: number;
};
