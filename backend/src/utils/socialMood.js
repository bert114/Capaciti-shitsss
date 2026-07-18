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

export {
  getLast7Dates,
  getShortDayName,
  isDateToday,
  findMoodScoreForDay,
  buildChartDayMetric,
};
