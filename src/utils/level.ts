const fixedThresholds = [0, 100, 250, 500, 900];

export function xpRequiredForLevel(level: number) {
  if (level <= fixedThresholds.length) return fixedThresholds[level - 1];
  let xp = fixedThresholds[fixedThresholds.length - 1];
  for (let current = fixedThresholds.length + 1; current <= level; current += 1) {
    xp += 500 + (current - 6) * 180;
  }
  return xp;
}

export function getLevelByXp(xp: number) {
  let level = 1;
  while (xp >= xpRequiredForLevel(level + 1)) level += 1;
  return level;
}

export function getNextLevelXp(level: number) {
  return xpRequiredForLevel(level + 1);
}

export function getLevelTitle(level: number) {
  if (level >= 10) return "真题征服者";
  if (level >= 7) return "信号破阵师";
  if (level >= 5) return "积分修炼者";
  if (level >= 4) return "导数修炼者";
  if (level >= 3) return "极限入门者";
  return "在职备考新兵";
}
