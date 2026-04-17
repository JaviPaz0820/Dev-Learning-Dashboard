// src/store/studyStore.js
const PREFIX = "dld:study:";

function getMonthKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function getTodayKey(date = new Date()) {
  return date.toISOString().split("T")[0]; // "2026-04-16"
}

export function getMonthData(year, month) {
  const key = `${PREFIX}${year}-${String(month).padStart(2, "0")}`;
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : {};
}

export function recordStudySession(modulesCompleted = 0) {
  const monthKey = getMonthKey();
  const dayKey   = getTodayKey();
  const storeKey = `${PREFIX}${monthKey}`;

  const month = getMonthData(...monthKey.split("-"));
  const today = month[dayKey] ?? { minutesStudied: 0, modulesCompleted: 0 };

  month[dayKey] = {
    minutesStudied:   today.minutesStudied + 1,
    modulesCompleted: today.modulesCompleted + modulesCompleted,
  };

  localStorage.setItem(storeKey, JSON.stringify(month));
}

export function getLast12Weeks() {
  const weeks = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dayOfWeek = today.getDay(); // 0=Dom ... 6=Sáb

  // Domingo de la semana actual
  const startOfThisWeek = new Date(today);
  startOfThisWeek.setDate(today.getDate() - dayOfWeek);

  for (let w = 11; w >= 0; w--) {
    const week = [];
    for (let d = 0; d <= 6; d++) {
      const date = new Date(startOfThisWeek);
      date.setDate(startOfThisWeek.getDate() - (w * 7) + d);

      const isFuture = date > today;
      if (isFuture) {
        week.push({ date: null, count: 0, future: true });
        continue;
      }

      const year    = date.getFullYear();
      const month   = date.getMonth() + 1;
      const dayKey  = date.toISOString().split("T")[0];
      const monthData = getMonthData(year, month);

      week.push({
        date: dayKey,
        count: monthData[dayKey]?.modulesCompleted ?? 0,
        future: false,
      });
    }
    weeks.push(week);
  }

  return weeks;
}