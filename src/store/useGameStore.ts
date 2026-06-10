import { create } from "zustand";

import {
  buyShopItem,
  checkInToday,
  completeFocusSession,
  completeDailyTask,
  completeMonthlyPaperTask,
  damageBoss,
  GameEvent,
  getSnapshot,
  updateMainQuestProgress
} from "../db/database";
import { Achievement, Boss, DailyTask, FocusSession, MainQuest, MonthlyPaperTask, Purchase, ShopItem, StudyLog, UserProfile } from "../types";

type GameState = {
  isReady: boolean;
  profile: UserProfile | null;
  todayTasks: DailyTask[];
  mainQuests: MainQuest[];
  bosses: Boss[];
  achievements: Achievement[];
  reports: StudyLog[];
  shopItems: ShopItem[];
  purchases: Purchase[];
  monthlyPaperTasks: MonthlyPaperTask[];
  focusSessions: FocusSession[];
  checkedInToday: boolean;
  events: GameEvent[];
  loadGame: () => Promise<void>;
  signIn: () => Promise<void>;
  completeTask: (taskId: number) => Promise<void>;
  pushQuest: (questId: number, delta?: number) => Promise<void>;
  attackBoss: (bossKey: string, damage?: number) => Promise<void>;
  buyItem: (itemKey: string) => Promise<void>;
  completePaper: (taskId: number) => Promise<void>;
  finishFocus: (subject: string, minutes: number) => Promise<void>;
  dismissEvent: () => void;
};

export const useGameStore = create<GameState>((set, get) => ({
  isReady: false,
  profile: null,
  todayTasks: [],
  mainQuests: [],
  bosses: [],
  achievements: [],
  reports: [],
  shopItems: [],
  purchases: [],
  monthlyPaperTasks: [],
  focusSessions: [],
  checkedInToday: false,
  events: [],
  loadGame: async () => {
    const snapshot = await getSnapshot();
    set({ ...snapshot, isReady: true });
  },
  signIn: async () => {
    const events = await checkInToday();
    await get().loadGame();
    enqueueEvents(events);
  },
  completeTask: async (taskId: number) => {
    const events = await completeDailyTask(taskId);
    await get().loadGame();
    enqueueEvents(events);
  },
  pushQuest: async (questId: number, delta = 10) => {
    const events = await updateMainQuestProgress(questId, delta);
    await get().loadGame();
    enqueueEvents(events);
  },
  attackBoss: async (bossKey: string, damage = 10) => {
    const events = await damageBoss(bossKey, damage);
    await get().loadGame();
    enqueueEvents(events);
  },
  buyItem: async (itemKey: string) => {
    const events = await buyShopItem(itemKey);
    await get().loadGame();
    enqueueEvents(events);
  },
  completePaper: async (taskId: number) => {
    const events = await completeMonthlyPaperTask(taskId);
    await get().loadGame();
    enqueueEvents(events);
  },
  finishFocus: async (subject: string, minutes: number) => {
    const events = await completeFocusSession(subject, minutes);
    await get().loadGame();
    enqueueEvents(events);
  },
  dismissEvent: () => {
    set((state) => ({ events: state.events.slice(1) }));
  }
}));

function enqueueEvents(events: GameEvent[]) {
  if (!events.length) return;
  useGameStore.setState((state) => ({ events: [...state.events, ...events] }));
}
