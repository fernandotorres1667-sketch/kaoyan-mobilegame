import { DailyTask, MainQuest, Boss, Achievement, ShopItem } from "../types";

export const defaultDailyTasks: Array<Omit<DailyTask, "id" | "date" | "completed" | "completed_at">> = [
  { title: "学习 15 分钟", subject: "综合", xp_reward: 10, coin_reward: 10, task_type: "study_15", boss_key: null, boss_damage: 0 },
  { title: "学习 60 分钟", subject: "综合", xp_reward: 30, coin_reward: 30, task_type: "study_60", boss_key: null, boss_damage: 0 },
  { title: "完成数学题 5 道", subject: "数学二", xp_reward: 25, coin_reward: 25, task_type: "math_problem", boss_key: "limit", boss_damage: 10 },
  { title: "整理错题 1 道", subject: "数学二", xp_reward: 15, coin_reward: 20, task_type: "wrong_note", boss_key: "limit", boss_damage: 20 },
  { title: "背单词 50 个", subject: "英语", xp_reward: 20, coin_reward: 15, task_type: "words", boss_key: null, boss_damage: 0 },
  { title: "学习 875 一个知识点", subject: "875", xp_reward: 25, coin_reward: 25, task_type: "signal_topic", boss_key: "fourier", boss_damage: 10 },
  { title: "护肤后开始学习", subject: "综合", xp_reward: 10, coin_reward: 10, task_type: "ritual", boss_key: null, boss_damage: 0 }
];

export const mainQuestsSeed: Array<Omit<MainQuest, "id" | "progress" | "completed" | "completed_at">> = [
  { title: "第一章 函数、极限与连续", subject: "数学二", description: "建立极限、连续、间断点的基本作战地图。", total_questions: 120, completed_questions: 0, xp_reward: 160, coin_reward: 120 },
  { title: "第二章 一元函数微分学", subject: "数学二", description: "掌握导数、微分、中值定理与导数应用。", total_questions: 140, completed_questions: 0, xp_reward: 180, coin_reward: 140 },
  { title: "第三章 一元函数积分学", subject: "数学二", description: "完成不定积分、定积分和应用的第一轮。", total_questions: 150, completed_questions: 0, xp_reward: 200, coin_reward: 160 },
  { title: "第四章 微分方程", subject: "数学二", description: "吃透一阶方程、可降阶方程与应用题。", total_questions: 90, completed_questions: 0, xp_reward: 150, coin_reward: 110 },
  { title: "第五章 多元函数微分学", subject: "数学二", description: "推进偏导、全微分、极值和条件极值。", total_questions: 110, completed_questions: 0, xp_reward: 170, coin_reward: 130 },
  { title: "第六章 二重积分", subject: "数学二", description: "练熟直角坐标、极坐标与积分区域。", total_questions: 100, completed_questions: 0, xp_reward: 170, coin_reward: 130 },
  { title: "线性代数第一轮", subject: "数学二", description: "矩阵、向量组、特征值与二次型完整通关。", total_questions: 160, completed_questions: 0, xp_reward: 220, coin_reward: 180 },
  { title: "真题第一轮", subject: "数学二", description: "按年份完成真题首轮，建立题型雷达。", total_questions: 220, completed_questions: 0, xp_reward: 260, coin_reward: 220 },
  { title: "第一章 绪论", subject: "875", description: "理解信号、系统、模型与基本分类。", total_questions: 60, completed_questions: 0, xp_reward: 120, coin_reward: 90 },
  { title: "第二章 连续时间系统时域分析", subject: "875", description: "掌握冲激响应、卷积与系统响应。", total_questions: 120, completed_questions: 0, xp_reward: 180, coin_reward: 140 },
  { title: "第三章 傅里叶级数", subject: "875", description: "攻克周期信号频域表示。", total_questions: 100, completed_questions: 0, xp_reward: 160, coin_reward: 120 },
  { title: "第四章 傅里叶变换", subject: "875", description: "熟悉变换性质、频谱分析与典型题。", total_questions: 130, completed_questions: 0, xp_reward: 200, coin_reward: 160 },
  { title: "第五章 拉普拉斯变换", subject: "875", description: "把系统函数、零极点和响应串起来。", total_questions: 120, completed_questions: 0, xp_reward: 190, coin_reward: 150 },
  { title: "第六章 离散时间系统", subject: "875", description: "推进差分方程、序列卷积和系统分析。", total_questions: 110, completed_questions: 0, xp_reward: 170, coin_reward: 130 },
  { title: "第七章 Z变换", subject: "875", description: "掌握 Z 域分析、收敛域与反变换。", total_questions: 110, completed_questions: 0, xp_reward: 190, coin_reward: 150 },
  { title: "真题专题训练", subject: "875", description: "按专题拆解近年真题，形成稳定输出。", total_questions: 200, completed_questions: 0, xp_reward: 260, coin_reward: 220 }
];

export const bossesSeed: Array<Omit<Boss, "id" | "current_hp" | "defeated" | "defeated_at">> = [
  { boss_key: "limit", name: "极限 Boss", subject: "数学二", hp: 120, damage_hint: "消耗 1 张挑战券可造成 10 点伤害", xp_reward: 120, coin_reward: 100, title_reward: "极限破壁者" },
  { boss_key: "discontinuity", name: "间断点 Boss", subject: "数学二", hp: 100, damage_hint: "消耗 1 张挑战券可造成 10 点伤害", xp_reward: 100, coin_reward: 90, title_reward: "间断点猎手" },
  { boss_key: "derivative", name: "导数应用 Boss", subject: "数学二", hp: 140, damage_hint: "消耗 1 张挑战券可造成 10 点伤害", xp_reward: 140, coin_reward: 120, title_reward: "导数修炼者" },
  { boss_key: "integral", name: "积分计算 Boss", subject: "数学二", hp: 160, damage_hint: "消耗 1 张挑战券可造成 10 点伤害", xp_reward: 160, coin_reward: 140, title_reward: "积分破阵师" },
  { boss_key: "convolution", name: "卷积 Boss", subject: "875", hp: 130, damage_hint: "消耗 1 张挑战券可造成 10 点伤害", xp_reward: 140, coin_reward: 120, title_reward: "卷积掌控者" },
  { boss_key: "fourier", name: "傅里叶变换 Boss", subject: "875", hp: 160, damage_hint: "消耗 1 张挑战券可造成 10 点伤害", xp_reward: 170, coin_reward: 150, title_reward: "频域穿梭者" },
  { boss_key: "laplace", name: "拉普拉斯变换 Boss", subject: "875", hp: 150, damage_hint: "消耗 1 张挑战券可造成 10 点伤害", xp_reward: 160, coin_reward: 140, title_reward: "复频域行者" },
  { boss_key: "ztransform", name: "Z 变换 Boss", subject: "875", hp: 150, damage_hint: "消耗 1 张挑战券可造成 10 点伤害", xp_reward: 160, coin_reward: 140, title_reward: "Z 域破译者" }
];

export const achievementsSeed: Array<Omit<Achievement, "id" | "unlocked" | "unlocked_at">> = [
  { code: "first_checkin", title: "第一次签到", description: "完成第一次上线签到。" },
  { code: "streak_7", title: "连续签到 7 天", description: "连续七天保持上线节奏。" },
  { code: "first_daily_task", title: "第一次完成每日任务", description: "领取第一份日常修炼奖励。" },
  { code: "first_boss", title: "第一次击败 Boss", description: "攻克第一个难点专题。" },
  { code: "math_10h", title: "数学学习累计 10 小时", description: "累计完成 10 次数学 60 分钟修炼。" },
  { code: "signal_10h", title: "875学习累计 10 小时", description: "累计完成 10 次 875 知识点修炼。" },
  { code: "study_7_days", title: "连续学习 7 天", description: "连续七天都有学习记录。" },
  { code: "finish_limit_chapter", title: "完成第一章极限", description: "数学二第一章进度达到 100%。" }
];

export const shopItemsSeed: Array<Omit<ShopItem, "id">> = [
  { item_key: "milk_tea", title: "奶茶卷", description: "奖励自己一杯奶茶，补充今日心情值。", cost: 120, icon: "茶", stock: -1 },
  { item_key: "movie", title: "电影卷", description: "奖励自己看一场电影，恢复精神力。", cost: 260, icon: "影", stock: -1 },
  { item_key: "rest_day", title: "请假条", description: "奖励自己休息一天，不内耗，不补偿性焦虑。", cost: 520, icon: "休", stock: -1 },
  { item_key: "snack", title: "小零食补给", description: "兑换一次学习小补给。", cost: 80, icon: "食", stock: -1 },
  { item_key: "skin_care", title: "护肤时间", description: "完成晚间护肤仪式，优雅开局下一轮。", cost: 150, icon: "护", stock: -1 }
];
