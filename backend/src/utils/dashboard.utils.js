export function formatMoodTrend(logs) {
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const scoreMap = {};

  logs.forEach((log) => {
    const date = new Date(log.log_date);
    date.setHours(0, 0, 0, 0);

    scoreMap[date.toDateString()] = log.mood_score;
  });

  const result = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    const isToday = i === 0;

    result.push({
      day: isToday ? "TODAY" : days[date.getDay()],
      moodScore: scoreMap[date.toDateString()] ?? 0,
      isToday,
    });
  }

  return result;
}
