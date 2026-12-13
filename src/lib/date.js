export const WEEKDAYS = [
  "Yakshanba",
  "Dushanba",
  "Seshanba",
  "Chorshanba",
  "Payshanba",
  "Juma",
  "Shanba",
];

export const WEEKDAYS_SHORT = ["Ya", "Du", "Se", "Ch", "Pa", "Ju", "Sh"];

export const CALENDAR_WEEKDAYS = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];

export const MONTHS = [
  "Yanvar",
  "Fevral",
  "Mart",
  "Aprel",
  "May",
  "Iyun",
  "Iyul",
  "Avgust",
  "Sentabr",
  "Oktabr",
  "Noyabr",
  "Dekabr",
];

const TASHKENT_OFFSET_HOURS = 5;
const pad = (value) => String(value).padStart(2, "0");

export function getEventMoment(dateStr, timeStr = "18:00") {
  const [year, month, day] = String(dateStr).split("-").map(Number);
  const [hours, minutes] = String(timeStr).split(":").map(Number);
  const safeYear = year || 2027;
  const safeMonth = (month || 6) - 1;
  const safeDay = day || 12;
  const safeHours = Number.isFinite(hours) ? hours : 18;
  const safeMinutes = Number.isFinite(minutes) ? minutes : 0;

  const startUTC = new Date(
    Date.UTC(
      safeYear,
      safeMonth,
      safeDay,
      safeHours - TASHKENT_OFFSET_HOURS,
      safeMinutes
    )
  );
  const weekdayIndex = new Date(
    Date.UTC(safeYear, safeMonth, safeDay)
  ).getUTCDay();
  const monthName = MONTHS[safeMonth];

  return {
    year: safeYear,
    month: safeMonth,
    day: safeDay,
    hours: safeHours,
    minutes: safeMinutes,
    startUTC,
    weekdayIndex,
    weekday: WEEKDAYS[weekdayIndex],
    weekdayUpper: WEEKDAYS[weekdayIndex].toUpperCase(),
    monthName,
    monthNameLower: monthName.toLowerCase(),
    time: `${pad(safeHours)}:${pad(safeMinutes)}`,
    dayPadded: pad(safeDay),
    dots: `${pad(safeDay)} · ${pad(safeMonth + 1)} · ${safeYear}`,
    dotted: `${pad(safeDay)}.${pad(safeMonth + 1)}.${safeYear}`,
    monthYear: `${monthName} ${safeYear}`,
  };
}

export function getCountdown(target) {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
    finished: diff === 0,
  };
}

export function buildMonthGrid(year, month) {
  const firstDay = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cells = Array(firstDay).fill(null);
  for (let day = 1; day <= daysInMonth; day += 1) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function googleCalendarUrl({ title, startUTC, endUTC, location }) {
  const fmt = (date) =>
    `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(
      date.getUTCDate()
    )}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}00Z`;

  return (
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(title)}` +
    `&dates=${fmt(startUTC)}/${fmt(endUTC)}` +
    `&location=${encodeURIComponent(location)}`
  );
}

