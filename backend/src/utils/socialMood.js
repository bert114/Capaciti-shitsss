const getLast7Dates = () => {
  const today = new Date();
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(today.getDate() - (6 - index));
    return date;
  });
};

const getShortDayName = (date) => {
  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  return daysOfWeek[date.getDay()];
};

const isDateToday = (date) => {
  const today = new Date();
  return date.toDateString() === today.toDateString();
};

const findMoodScoreForDay = (interactionRecords, shortDayName) => {
  const match = interactionRecords.find(
    (row) => row.day_name.trim().toUpperCase() === shortDayName,
  );
  // Default to 0 (no bar) if they had no social interactions that day
  return match ? Math.round(Number(match.normalized_score)) : 0;
};

const buildChartDayMetric = (date, interactionRecords) => {
  const shortDayName = getShortDayName(date);
  const isToday = isDateToday(date);

  return {
    day: isToday ? "TODAY" : shortDayName,
    moodScore: findMoodScoreForDay(interactionRecords, shortDayName),
    isToday,
  };
};

export const formatWeeklyMood = (backendData = []) => {
  const DAYS_OF_WEEK = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  // Helper function to extract a clean YYYY-MM-DD string using LOCAL time
  const toLocalKey = (dateInput) => {
    const d = new Date(dateInput);
    // If item.date comes as a pure string like '2026-07-17', some browsers
    // parse it as UTC, others as local. We adjust it to look at local components.
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // 1. Normalize backend logs into a key-value lookup map by local YYYY-MM-DD
  const dataMap = new Map();
  backendData.forEach((item) => {
    if (!item.date) return;
    const dateKey = toLocalKey(item.date);
    dataMap.set(dateKey, Number(item.mood_score));
  });

  const timeline = [];
  const todayObj = new Date();
  const todayKey = toLocalKey(todayObj);

  // 2. Generate the trailing 7 days (ending with today)
  for (let i = 6; i >= 0; i--) {
    const targetDate = new Date();
    targetDate.setDate(todayObj.getDate() - i);

    const targetKey = toLocalKey(targetDate);
    const isToday = targetKey === todayKey;

    // Determine the label: "TODAY" or the abbreviated day name
    const dayLabel = isToday ? "TODAY" : DAYS_OF_WEEK[targetDate.getDay()];

    // Look up the mood score from our map, defaulting to 0 if it wasn't logged
    const moodScore = dataMap.has(targetKey) ? dataMap.get(targetKey) : 0;

    timeline.push({
      day: dayLabel,
      moodScore,
      isToday,
    });
  }

  return timeline;
};

export const getLocalYYYYMMDD = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export {
  getLast7Dates,
  getShortDayName,
  isDateToday,
  findMoodScoreForDay,
  buildChartDayMetric,
};
