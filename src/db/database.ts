import * as SQLite from "expo-sqlite";

import { Achievement, Boss, DailyTask, FocusSession, MainQuest, MonthlyPaperTask, Purchase, ShopItem, StudyLog, UserProfile } from "../types";
import { nowIso, todayKey, yesterdayKey } from "../utils/date";
import { getLevelByXp } from "../utils/level";
import { achievementsSeed, bossesSeed, defaultDailyTasks, mainQuestsSeed, shopItemsSeed } from "./seed";
import { schemaSql } from "./schema";

const dbName = "kaoyan_rpg_mvp.db";
let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export type GameEvent =
  | { type: "reward"; title: string; message: string }
  | { type: "level_up"; level: number; title: string }
  | { type: "achievement"; title: string }
  | { type: "boss_defeated"; boss: string; titleReward: string }
  | { type: "ticket"; title: string; message: string };

export type GameSnapshot = {
  profile: UserProfile;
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
};

async function getDb() {
  if (!dbPromise) dbPromise = SQLite.openDatabaseAsync(dbName);
  return dbPromise;
}

export async function initializeDatabase() {
  const db = await getDb();
  await db.execAsync(schemaSql);
  await runMigrations(db);
  await seedStaticData(db);
  await ensureDailyTasks(todayKey());
  await ensureMonthlyPaperTasks();
}

async function runMigrations(db: SQLite.SQLiteDatabase) {
  await addColumnIfMissing(db, "user_profile", "boss_tickets", "INTEGER NOT NULL DEFAULT 0");
  await addColumnIfMissing(db, "main_quests", "total_questions", "INTEGER NOT NULL DEFAULT 100");
  await addColumnIfMissing(db, "main_quests", "completed_questions", "INTEGER NOT NULL DEFAULT 0");
  await db.runAsync("UPDATE main_quests SET completed_questions = ROUND(progress * total_questions / 100) WHERE completed_questions = 0 AND progress > 0");
}

async function addColumnIfMissing(db: SQLite.SQLiteDatabase, table: string, column: string, definition: string) {
  const columns = await db.getAllAsync<{ name: string }>(`PRAGMA table_info(${table})`);
  if (!columns.some((item) => item.name === column)) {
    await db.execAsync(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  }
}

async function seedStaticData(db: SQLite.SQLiteDatabase) {
  const now = nowIso();
  const profile = await db.getFirstAsync<UserProfile>("SELECT * FROM user_profile WHERE id = 1");
  if (!profile) {
    await db.runAsync(
      `INSERT INTO user_profile
       (id, target_school, target_major, stage, level, xp, coins, boss_tickets, current_streak, total_study_days, created_at, updated_at)
       VALUES (1, ?, ?, ?, 1, 0, 0, 0, 0, 0, ?, ?)`,
      ["复旦大学", "085400 电子信息", "在职考研", now, now]
    );
  }

  const questCount = await db.getFirstAsync<{ count: number }>("SELECT COUNT(*) AS count FROM main_quests");
  if (!questCount?.count) {
    for (const quest of mainQuestsSeed) {
      await db.runAsync(
        "INSERT INTO main_quests (title, subject, description, total_questions, completed_questions, xp_reward, coin_reward) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [quest.title, quest.subject, quest.description, quest.total_questions, quest.completed_questions, quest.xp_reward, quest.coin_reward]
      );
    }
  }

  const bossCount = await db.getFirstAsync<{ count: number }>("SELECT COUNT(*) AS count FROM bosses");
  if (!bossCount?.count) {
    for (const boss of bossesSeed) {
      await db.runAsync(
        `INSERT INTO bosses
         (boss_key, name, subject, hp, current_hp, damage_hint, xp_reward, coin_reward, title_reward)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [boss.boss_key, boss.name, boss.subject, boss.hp, boss.hp, boss.damage_hint, boss.xp_reward, boss.coin_reward, boss.title_reward]
      );
    }
  }

  const achievementCount = await db.getFirstAsync<{ count: number }>("SELECT COUNT(*) AS count FROM achievements");
  if (!achievementCount?.count) {
    for (const achievement of achievementsSeed) {
      await db.runAsync("INSERT INTO achievements (code, title, description) VALUES (?, ?, ?)", [
        achievement.code,
        achievement.title,
        achievement.description
      ]);
    }
  }

  for (const item of shopItemsSeed) {
    await db.runAsync(
      "INSERT OR IGNORE INTO shop_items (item_key, title, description, cost, icon, stock) VALUES (?, ?, ?, ?, ?, ?)",
      [item.item_key, item.title, item.description, item.cost, item.icon, item.stock]
    );
  }
}

export async function ensureDailyTasks(date: string) {
  const db = await getDb();
  const existing = await db.getFirstAsync<{ count: number }>("SELECT COUNT(*) AS count FROM daily_tasks WHERE date = ?", [date]);
  if (existing?.count) return;

  for (const task of defaultDailyTasks) {
    await db.runAsync(
      `INSERT INTO daily_tasks
       (date, title, subject, xp_reward, coin_reward, task_type, boss_key, boss_damage)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [date, task.title, task.subject, task.xp_reward, task.coin_reward, task.task_type, task.boss_key ?? null, task.boss_damage]
    );
  }
  await ensureStudyLog(date);
}

export async function getSnapshot(): Promise<GameSnapshot> {
  await initializeDatabase();
  const db = await getDb();
  const date = todayKey();
  const profile = await getProfile();
  const [todayTasks, mainQuests, bosses, achievements, reports, shopItems, purchases, monthlyPaperTasks, focusSessions, checkin] = await Promise.all([
    db.getAllAsync<DailyTask>("SELECT * FROM daily_tasks WHERE date = ? ORDER BY id ASC", [date]),
    db.getAllAsync<MainQuest>("SELECT * FROM main_quests ORDER BY subject, id ASC"),
    db.getAllAsync<Boss>("SELECT * FROM bosses ORDER BY defeated ASC, subject, id ASC"),
    db.getAllAsync<Achievement>("SELECT * FROM achievements ORDER BY unlocked DESC, id ASC"),
    db.getAllAsync<StudyLog>("SELECT * FROM study_logs ORDER BY date DESC LIMIT 30"),
    db.getAllAsync<ShopItem>("SELECT * FROM shop_items ORDER BY cost ASC"),
    db.getAllAsync<Purchase>("SELECT * FROM purchases ORDER BY created_at DESC LIMIT 30"),
    db.getAllAsync<MonthlyPaperTask>("SELECT * FROM monthly_paper_tasks WHERE month = ? ORDER BY id ASC", [monthKey()]),
    db.getAllAsync<FocusSession>("SELECT * FROM focus_sessions ORDER BY ended_at DESC LIMIT 20"),
    db.getFirstAsync<{ id: number }>("SELECT id FROM daily_checkins WHERE date = ?", [date])
  ]);

  return { profile, todayTasks, mainQuests, bosses, achievements, reports, shopItems, purchases, monthlyPaperTasks, focusSessions, checkedInToday: !!checkin };
}

export async function checkInToday(): Promise<GameEvent[]> {
  const db = await getDb();
  const date = todayKey();
  const existing = await db.getFirstAsync("SELECT id FROM daily_checkins WHERE date = ?", [date]);
  if (existing) return [{ type: "reward", title: "今日已签到", message: "奖励已经领取，明天继续上线。" }];

  const profile = await getProfile();
  const yesterday = await db.getFirstAsync("SELECT id FROM daily_checkins WHERE date = ?", [yesterdayKey()]);
  const nextStreak = yesterday ? profile.current_streak + 1 : 1;
  const streakBonusXp = Math.min(nextStreak * 2, 30);
  const streakBonusCoins = Math.min(nextStreak * 3, 45);
  const weeklyBonusXp = nextStreak % 7 === 0 ? 70 : 0;
  const weeklyBonusCoins = nextStreak % 7 === 0 ? 120 : 0;
  const xp = 10 + streakBonusXp + weeklyBonusXp;
  const coins = 20 + streakBonusCoins + weeklyBonusCoins;
  const now = nowIso();

  await db.runAsync("INSERT INTO daily_checkins (date, xp_reward, coin_reward, streak_day, created_at) VALUES (?, ?, ?, ?, ?)", [
    date,
    xp,
    coins,
    nextStreak,
    now
  ]);
  await db.runAsync("UPDATE user_profile SET current_streak = ?, total_study_days = MAX(total_study_days, ?), updated_at = ? WHERE id = 1", [
    nextStreak,
    nextStreak,
    now
  ]);

  const events = await applyReward("签到", null, xp, coins, nextStreak % 7 === 0 ? "七日礼包到账" : "签到奖励到账");
  await updateDailyLog({ xp, coins, streak: nextStreak });
  events.push(...(await unlockEligibleAchievements()));
  return events;
}

export async function completeDailyTask(taskId: number): Promise<GameEvent[]> {
  const db = await getDb();
  const task = await db.getFirstAsync<DailyTask>("SELECT * FROM daily_tasks WHERE id = ?", [taskId]);
  if (!task || task.completed) return [];

  const now = nowIso();
  await db.runAsync("UPDATE daily_tasks SET completed = 1, completed_at = ? WHERE id = ?", [now, taskId]);
  const events = await applyReward("每日任务", taskId, task.xp_reward, task.coin_reward, task.title);

  await updateTodayTaskLog();
  events.push(...(await grantWeeklyTicketIfReady()));
  events.push(...(await unlockEligibleAchievements()));
  return events;
}

export async function damageBoss(bossKey: string, damage: number): Promise<GameEvent[]> {
  const db = await getDb();
  const boss = await db.getFirstAsync<Boss>("SELECT * FROM bosses WHERE boss_key = ?", [bossKey]);
  if (!boss || boss.defeated) return [];
  const profile = await getProfile();
  if (profile.boss_tickets <= 0) {
    return [{ type: "reward", title: "挑战券不足", message: "完成本周日常全清或月度真题可获得 Boss 挑战券。" }];
  }

  const nextHp = Math.max(0, boss.current_hp - damage);
  await db.runAsync("UPDATE user_profile SET boss_tickets = boss_tickets - 1, updated_at = ? WHERE id = 1", [nowIso()]);
  await db.runAsync("UPDATE bosses SET current_hp = ? WHERE boss_key = ?", [nextHp, bossKey]);
  const events: GameEvent[] = [{ type: "reward", title: "挑战券已消耗", message: `${boss.name} -${damage} HP` }];

  if (nextHp === 0) {
    const now = nowIso();
    await db.runAsync("UPDATE bosses SET defeated = 1, defeated_at = ? WHERE boss_key = ?", [now, bossKey]);
    events.push(...(await applyReward("击败 Boss", boss.id, boss.xp_reward, boss.coin_reward, boss.name)));
    events.push({ type: "boss_defeated", boss: boss.name, titleReward: boss.title_reward });
    await appendBossToLog(boss.name);
    events.push(...(await unlockEligibleAchievements()));
  }
  return events;
}

export async function updateMainQuestProgress(questId: number, delta: number): Promise<GameEvent[]> {
  const db = await getDb();
  const quest = await db.getFirstAsync<MainQuest>("SELECT * FROM main_quests WHERE id = ?", [questId]);
  if (!quest || quest.completed) return [];

  const actualQuestions = Math.min(delta, Math.max(0, quest.total_questions - quest.completed_questions));
  if (actualQuestions <= 0) return [];
  const nextQuestions = quest.completed_questions + actualQuestions;
  const nextProgress = Math.min(100, Math.round((nextQuestions / quest.total_questions) * 100));
  const completed = nextQuestions >= quest.total_questions ? 1 : 0;
  const now = nowIso();
  await db.runAsync("UPDATE main_quests SET progress = ?, completed_questions = ?, completed = ?, completed_at = ? WHERE id = ?", [
    nextProgress,
    nextQuestions,
    completed,
    completed ? now : null,
    questId
  ]);

  if (quest.subject === "数学二") await updateDailyLog({ mathProgressDelta: Math.max(0, nextProgress - quest.progress) });

  const events = await applyReward("主线刷题", questId, actualQuestions, actualQuestions, `${quest.title} 完成 ${actualQuestions} 题`);
  if (completed) {
    events.push(...(await applyReward("完成主线", questId, quest.xp_reward, quest.coin_reward, quest.title)));
    events.push(...(await unlockEligibleAchievements()));
  }
  return events;
}

export async function buyShopItem(itemKey: string): Promise<GameEvent[]> {
  const db = await getDb();
  const [profile, item] = await Promise.all([
    getProfile(),
    db.getFirstAsync<ShopItem>("SELECT * FROM shop_items WHERE item_key = ?", [itemKey])
  ]);
  if (!item) return [];
  if (profile.coins < item.cost) return [{ type: "reward", title: "金币不足", message: `${item.title} 需要 ${item.cost} 金币。` }];
  const now = nowIso();
  await db.runAsync("UPDATE user_profile SET coins = coins - ?, updated_at = ? WHERE id = 1", [item.cost, now]);
  await db.runAsync("INSERT INTO purchases (item_key, title, cost, created_at) VALUES (?, ?, ?, ?)", [item.item_key, item.title, item.cost, now]);
  return [{ type: "reward", title: "兑换成功", message: `${item.title} 已加入现实奖励清单，记得真奖励自己。` }];
}

export async function completeMonthlyPaperTask(taskId: number): Promise<GameEvent[]> {
  const db = await getDb();
  const task = await db.getFirstAsync<MonthlyPaperTask>("SELECT * FROM monthly_paper_tasks WHERE id = ?", [taskId]);
  if (!task || task.completed) return [];
  await db.runAsync("UPDATE monthly_paper_tasks SET completed = 1, completed_at = ? WHERE id = ?", [nowIso(), taskId]);
  await addBossTickets(1);
  return [{ type: "ticket", title: "月度真题通关", message: `${task.title} 完成，获得 Boss 挑战券 x1。` }];
}

export async function completeFocusSession(subject: string, minutes: number): Promise<GameEvent[]> {
  const db = await getDb();
  const safeMinutes = Math.max(1, Math.floor(minutes));
  const now = nowIso();
  const started = new Date(Date.now() - safeMinutes * 60 * 1000).toISOString();
  await db.runAsync(
    "INSERT INTO focus_sessions (subject, started_at, ended_at, minutes, xp_reward, coin_reward) VALUES (?, ?, ?, ?, ?, ?)",
    [subject, started, now, safeMinutes, safeMinutes, safeMinutes]
  );
  return applyReward("番茄钟挂机", null, safeMinutes, safeMinutes, `${subject} 挂机 ${safeMinutes} 分钟`);
}

async function addBossTickets(count: number) {
  const db = await getDb();
  await db.runAsync("UPDATE user_profile SET boss_tickets = boss_tickets + ?, updated_at = ? WHERE id = 1", [count, nowIso()]);
}

async function grantWeeklyTicketIfReady(): Promise<GameEvent[]> {
  const db = await getDb();
  const date = todayKey();
  const stats = await db.getFirstAsync<{ done: number; total: number }>(
    "SELECT SUM(completed) AS done, COUNT(*) AS total FROM daily_tasks WHERE date = ?",
    [date]
  );
  if (!stats?.total || stats.done < stats.total) return [];
  const key = `weekly_ticket_${weekKey()}`;
  const claimed = await db.getFirstAsync("SELECT value FROM app_settings WHERE key = ?", [key]);
  if (claimed) return [];
  await db.runAsync("INSERT INTO app_settings (key, value) VALUES (?, ?)", [key, "1"]);
  await addBossTickets(1);
  return [{ type: "ticket", title: "周任务全清", message: "本周日常全清，获得 Boss 挑战券 x1。" }];
}

async function applyReward(source: string, sourceId: number | null, xp: number, coins: number, description: string): Promise<GameEvent[]> {
  const db = await getDb();
  const before = await getProfile();
  const afterXp = before.xp + xp;
  const afterLevel = getLevelByXp(afterXp);
  const now = nowIso();

  await db.runAsync("UPDATE user_profile SET xp = ?, coins = coins + ?, level = ?, updated_at = ? WHERE id = 1", [
    afterXp,
    coins,
    afterLevel,
    now
  ]);
  await db.runAsync("INSERT INTO rewards (date, source, source_id, xp, coins, description, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)", [
    todayKey(),
    source,
    sourceId,
    xp,
    coins,
    description,
    now
  ]);
  await updateDailyLog({ xp, coins });

  const events: GameEvent[] = [{ type: "reward", title: description, message: `获得 ${xp} XP / ${coins} 金币` }];
  if (afterLevel > before.level) events.push({ type: "level_up", level: afterLevel, title: "" });
  return events;
}

async function getProfile() {
  const db = await getDb();
  const profile = await db.getFirstAsync<UserProfile>("SELECT * FROM user_profile WHERE id = 1");
  if (!profile) throw new Error("User profile has not been initialized.");
  return profile;
}

async function ensureStudyLog(date: string) {
  const db = await getDb();
  const taskCount = await db.getFirstAsync<{ count: number }>("SELECT COUNT(*) AS count FROM daily_tasks WHERE date = ?", [date]);
  await db.runAsync(
    `INSERT OR IGNORE INTO study_logs
     (date, total_tasks, streak, created_at)
     VALUES (?, ?, (SELECT current_streak FROM user_profile WHERE id = 1), ?)`,
    [date, taskCount?.count ?? defaultDailyTasks.length, nowIso()]
  );
}

async function ensureMonthlyPaperTasks() {
  const db = await getDb();
  const month = monthKey();
  const subjects = ["数学二", "875", "英语", "政治"] as const;
  for (const subject of subjects) {
    await db.runAsync(
      "INSERT OR IGNORE INTO monthly_paper_tasks (month, subject, title) VALUES (?, ?, ?)",
      [month, subject, `${month} ${subject}整套真题`]
    );
  }
}

function monthKey() {
  return todayKey().slice(0, 7);
}

function weekKey() {
  const date = new Date();
  const firstDay = new Date(date.getFullYear(), 0, 1);
  const dayMs = 24 * 60 * 60 * 1000;
  const week = Math.ceil(((date.getTime() - firstDay.getTime()) / dayMs + firstDay.getDay() + 1) / 7);
  return `${date.getFullYear()}-${String(week).padStart(2, "0")}`;
}

async function updateDailyLog(input: Partial<{ xp: number; coins: number; streak: number; mathProgressDelta: number }>) {
  const db = await getDb();
  const date = todayKey();
  await ensureStudyLog(date);
  await db.runAsync(
    `UPDATE study_logs
     SET xp_gained = xp_gained + ?,
         coins_gained = coins_gained + ?,
         streak = MAX(streak, ?),
         math_progress_delta = math_progress_delta + ?
     WHERE date = ?`,
    [input.xp ?? 0, input.coins ?? 0, input.streak ?? 0, input.mathProgressDelta ?? 0, date]
  );
  await refreshLogRating();
}

async function updateTodayTaskLog() {
  const db = await getDb();
  const date = todayKey();
  const stats = await db.getFirstAsync<{ done: number; total: number }>(
    "SELECT SUM(completed) AS done, COUNT(*) AS total FROM daily_tasks WHERE date = ?",
    [date]
  );
  await ensureStudyLog(date);
  await db.runAsync("UPDATE study_logs SET tasks_completed = ?, total_tasks = ? WHERE date = ?", [stats?.done ?? 0, stats?.total ?? 0, date]);
  await refreshLogRating();
}

async function appendBossToLog(name: string) {
  const db = await getDb();
  const date = todayKey();
  await ensureStudyLog(date);
  const log = await db.getFirstAsync<StudyLog>("SELECT * FROM study_logs WHERE date = ?", [date]);
  const next = log?.boss_defeated ? `${log.boss_defeated}、${name}` : name;
  await db.runAsync("UPDATE study_logs SET boss_defeated = ? WHERE date = ?", [next, date]);
}

async function refreshLogRating() {
  const db = await getDb();
  const date = todayKey();
  const log = await db.getFirstAsync<StudyLog>("SELECT * FROM study_logs WHERE date = ?", [date]);
  if (!log) return;
  const rate = log.total_tasks ? log.tasks_completed / log.total_tasks : 0;
  const rating = rate >= 1 ? "今日满勤，状态爆表" : rate >= 0.6 ? "稳定修炼中" : log.xp_gained >= 50 ? "节奏已启动" : "轻量上线，保持手感";
  await db.runAsync("UPDATE study_logs SET rating = ? WHERE date = ?", [rating, date]);
}

async function unlockEligibleAchievements(): Promise<GameEvent[]> {
  const db = await getDb();
  const profile = await getProfile();
  const rows = await Promise.all([
    db.getFirstAsync<{ count: number }>("SELECT COUNT(*) AS count FROM daily_checkins"),
    db.getFirstAsync<{ count: number }>("SELECT COUNT(*) AS count FROM daily_tasks WHERE completed = 1"),
    db.getFirstAsync<{ count: number }>("SELECT COUNT(*) AS count FROM bosses WHERE defeated = 1"),
    db.getFirstAsync<{ count: number }>("SELECT COUNT(*) AS count FROM daily_tasks WHERE completed = 1 AND subject = '数学二'"),
    db.getFirstAsync<{ count: number }>("SELECT COUNT(*) AS count FROM daily_tasks WHERE completed = 1 AND task_type = 'signal_topic'"),
    db.getFirstAsync<{ count: number }>("SELECT COUNT(*) AS count FROM study_logs WHERE tasks_completed > 0"),
    db.getFirstAsync<{ progress: number }>("SELECT progress FROM main_quests WHERE title = '第一章 函数、极限与连续'")
  ]);
  const shouldUnlock: Record<string, boolean> = {
    first_checkin: (rows[0]?.count ?? 0) > 0,
    streak_7: profile.current_streak >= 7,
    first_daily_task: (rows[1]?.count ?? 0) > 0,
    first_boss: (rows[2]?.count ?? 0) > 0,
    math_10h: (rows[3]?.count ?? 0) >= 10,
    signal_10h: (rows[4]?.count ?? 0) >= 10,
    study_7_days: (rows[5]?.count ?? 0) >= 7,
    finish_limit_chapter: (rows[6]?.progress ?? 0) >= 100
  };

  const events: GameEvent[] = [];
  for (const [code, unlocked] of Object.entries(shouldUnlock)) {
    if (!unlocked) continue;
    const achievement = await db.getFirstAsync<Achievement>("SELECT * FROM achievements WHERE code = ? AND unlocked = 0", [code]);
    if (achievement) {
      await db.runAsync("UPDATE achievements SET unlocked = 1, unlocked_at = ? WHERE code = ?", [nowIso(), code]);
      events.push({ type: "achievement", title: achievement.title });
    }
  }
  return events;
}
