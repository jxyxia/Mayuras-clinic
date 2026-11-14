export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export type ClinicHoursTuple = [string, string];
export type ClinicHoursMap = Record<DayKey, ClinicHoursTuple | null>;

export interface ClinicDayMetadata {
  key: DayKey;
  fullLabel: string;
  shortLabel: string;
}

export const ORDERED_WEEKDAYS: ClinicDayMetadata[] = [
  { key: 'mon', fullLabel: 'Monday', shortLabel: 'Mon' },
  { key: 'tue', fullLabel: 'Tuesday', shortLabel: 'Tue' },
  { key: 'wed', fullLabel: 'Wednesday', shortLabel: 'Wed' },
  { key: 'thu', fullLabel: 'Thursday', shortLabel: 'Thu' },
  { key: 'fri', fullLabel: 'Friday', shortLabel: 'Fri' },
  { key: 'sat', fullLabel: 'Saturday', shortLabel: 'Sat' },
  { key: 'sun', fullLabel: 'Sunday', shortLabel: 'Sun' },
];

const JS_DAY_TO_KEY: DayKey[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

export function parseHHMMToMinutes(hhmm: string): number {
  const [hStr, mStr] = hhmm.split(':');
  const h = parseInt(hStr, 10) || 0;
  const m = parseInt(mStr, 10) || 0;
  return h * 60 + m;
}

export function formatMinutesTo12Hour(totalMinutes: number, alwaysShowMinutes = false): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const h24 = Math.floor(normalized / 60);
  const m = normalized % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;

  if (alwaysShowMinutes || m !== 0) {
    return `${h12}:${String(m).padStart(2, '0')} ${period}`;
  }
  return `${h12} ${period}`;
}

export function formatTimeRange(tuple: ClinicHoursTuple): string {
  const start = formatMinutesTo12Hour(parseHHMMToMinutes(tuple[0]), false);
  const end = formatMinutesTo12Hour(parseHHMMToMinutes(tuple[1]), false);
  return `${start} to ${end}`;
}

/**
 * Groups consecutive days (Mon..Sun) sharing identical hours into concise display lines,
 * e.g. ["Mon to Sat: 5 PM to 8 PM", "Sunday: 12 PM to 8 PM"].
 */
export function getClinicHoursSummaryLines(hours: ClinicHoursMap): string[] {
  const groups: { days: ClinicDayMetadata[]; rangeStr: string }[] = [];

  for (const dayMeta of ORDERED_WEEKDAYS) {
    const tuple = hours[dayMeta.key];
    if (!tuple) continue;
    const rangeStr = formatTimeRange(tuple);
    const lastGroup = groups[groups.length - 1];
    if (lastGroup && lastGroup.rangeStr === rangeStr) {
      lastGroup.days.push(dayMeta);
    } else {
      groups.push({ days: [dayMeta], rangeStr });
    }
  }

  return groups.map((group) => {
    if (group.days.length === 1) {
      return `${group.days[0].fullLabel}: ${group.rangeStr}`;
    }
    const first = group.days[0];
    const last = group.days[group.days.length - 1];
    return `${first.shortLabel} to ${last.shortLabel}: ${group.rangeStr}`;
  });
}

export interface ScheduleRow {
  key: DayKey;
  day: string;
  hours: string;
  isOpen: boolean;
}

export function getWeeklyScheduleRows(hours: ClinicHoursMap): ScheduleRow[] {
  return ORDERED_WEEKDAYS.map((dayMeta) => {
    const tuple = hours[dayMeta.key];
    return {
      key: dayMeta.key,
      day: dayMeta.fullLabel,
      hours: tuple ? formatTimeRange(tuple) : 'Closed',
      isOpen: Boolean(tuple),
    };
  });
}

export interface KolkataNowParts {
  dateStr: string;
  dayKey: DayKey;
  minutesSinceMidnight: number;
}

export function getKolkataNowParts(now: Date = new Date()): KolkataNowParts {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value || '';

  const year = get('year');
  const month = get('month');
  const day = get('day');
  const rawHour = parseInt(get('hour'), 10);
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = parseInt(get('minute'), 10);
  const weekdayShort = get('weekday').toLowerCase().slice(0, 3) as DayKey;

  return {
    dateStr: `${year}-${month}-${day}`,
    dayKey: weekdayShort,
    minutesSinceMidnight: hour * 60 + minute,
  };
}

export function getDayKeyFromDateStr(dateStr: string): DayKey | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const utcMidday = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  return JS_DAY_TO_KEY[utcMidday.getUTCDay()];
}

export function getDayLabelFromDateStr(dateStr: string): string | null {
  const key = getDayKeyFromDateStr(dateStr);
  if (!key) return null;
  return ORDERED_WEEKDAYS.find((d) => d.key === key)?.fullLabel || null;
}

export function getAvailableSlotsForDate(
  dateStr: string,
  hours: ClinicHoursMap,
  slotMinutes: number,
  now: Date = new Date()
): string[] {
  if (!dateStr) return [];
  const dayKey = getDayKeyFromDateStr(dateStr);
  if (!dayKey) return [];
  const tuple = hours[dayKey];
  if (!tuple) return [];

  const openMinutes = parseHHMMToMinutes(tuple[0]);
  const closeMinutes = parseHHMMToMinutes(tuple[1]);
  const lastSlotStart = closeMinutes - slotMinutes;

  const kolkataNow = getKolkataNowParts(now);
  const isToday = dateStr === kolkataNow.dateStr;
  const cutoffMinutes = kolkataNow.minutesSinceMidnight + 30;

  const slots: string[] = [];
  for (let m = openMinutes; m <= lastSlotStart; m += slotMinutes) {
    if (isToday && m < cutoffMinutes) {
      continue;
    }
    slots.push(formatMinutesTo12Hour(m, true));
  }
  return slots;
}

export function getClinicStatusText(hours: ClinicHoursMap, now: Date = new Date()): string {
  const kolkata = getKolkataNowParts(now);
  const todayTuple = hours[kolkata.dayKey];

  if (todayTuple) {
    const openMinutes = parseHHMMToMinutes(todayTuple[0]);
    const closeMinutes = parseHHMMToMinutes(todayTuple[1]);

    if (kolkata.minutesSinceMidnight >= openMinutes && kolkata.minutesSinceMidnight < closeMinutes) {
      return 'Open now';
    }

    if (kolkata.minutesSinceMidnight < openMinutes) {
      const openFormatted = formatMinutesTo12Hour(openMinutes, false);
      return `Closed, opens at ${openFormatted}`;
    }
  }

  const startIndex = JS_DAY_TO_KEY.indexOf(kolkata.dayKey);
  for (let offset = 1; offset <= 7; offset++) {
    const nextKey = JS_DAY_TO_KEY[(startIndex + offset) % 7];
    const nextTuple = hours[nextKey];
    if (nextTuple) {
      const nextOpenFormatted = formatMinutesTo12Hour(parseHHMMToMinutes(nextTuple[0]), false);
      if (offset === 1) {
        return `Closed, opens at ${nextOpenFormatted} tomorrow`;
      }
      const nextDayMeta = ORDERED_WEEKDAYS.find((d) => d.key === nextKey);
      return `Closed, opens at ${nextOpenFormatted} ${nextDayMeta?.shortLabel || ''}`.trim();
    }
  }

  return 'Closed';
}

export interface OpeningHoursSpecificationItem {
  '@type': 'OpeningHoursSpecification';
  dayOfWeek: string[];
  opens: string;
  closes: string;
}

export function getOpeningHoursSpecification(hours: ClinicHoursMap): OpeningHoursSpecificationItem[] {
  const specs: { days: string[]; opens: string; closes: string }[] = [];

  for (const dayMeta of ORDERED_WEEKDAYS) {
    const tuple = hours[dayMeta.key];
    if (!tuple) continue;
    const [opens, closes] = tuple;
    const last = specs[specs.length - 1];
    if (last && last.opens === opens && last.closes === closes) {
      last.days.push(dayMeta.fullLabel);
    } else {
      specs.push({ days: [dayMeta.fullLabel], opens, closes });
    }
  }

  return specs.map((s) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: s.days,
    opens: s.opens,
    closes: s.closes,
  }));
}
