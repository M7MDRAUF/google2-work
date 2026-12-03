export interface ParsedCron {
  minute: number[];
  hour: number[];
  dayOfMonth: number[];
  month: number[];
  dayOfWeek: number[];
}

function parseField(field: string, min: number, max: number): number[] {
  const values = new Set<number>();
  const segments = field.split(',');
  for (const seg of segments) {
    if (seg === '*') {
      for (let i = min; i <= max; i++) values.add(i);
      continue;
    }
    const stepMatch = /^(\*|\d+-\d+)\/(\d+)$/.exec(seg);
    if (stepMatch) {
      const step = Number(stepMatch[2]);
      if (!Number.isInteger(step) || step <= 0) {
        throw new Error(`Invalid cron step: ${seg}`);
      }
      let start = min;
      let end = max;
      if (stepMatch[1] !== '*') {
        const [a, b] = stepMatch[1].split('-').map(Number);
        start = a;
        end = b;
      }
      if (start < min || end > max || start > end) {
        throw new Error(`Cron range out of bounds: ${seg}`);
      }
      for (let i = start; i <= end; i += step) values.add(i);
      continue;
    }
    if (/^\d+-\d+$/.test(seg)) {
      const [a, b] = seg.split('-').map(Number);
      if (a < min || b > max || a > b) {
        throw new Error(`Cron range out of bounds: ${seg}`);
      }
      for (let i = a; i <= b; i++) values.add(i);
      continue;
    }
    if (/^\d+$/.test(seg)) {
      const n = Number(seg);
      if (n < min || n > max) {
        throw new Error(`Cron value out of bounds: ${seg}`);
      }
      values.add(n);
      continue;
    }
    throw new Error(`Unsupported cron segment: ${seg}`);
  }
  return Array.from(values).sort((a, b) => a - b);
}

/**
 * Validates standard 5-field cron syntax (minute hour dom month dow).
 * Specifically validates `0 *\/2 * * *` (every two hours at minute 0).
 */
export function parseCronExpression(expr: string): ParsedCron {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5) {
    throw new Error(`Expected 5-field cron expression, got ${parts.length}: "${expr}"`);
  }
  return {
    minute: parseField(parts[0], 0, 59),
    hour: parseField(parts[1], 0, 23),
    dayOfMonth: parseField(parts[2], 1, 31),
    month: parseField(parts[3], 1, 12),
    dayOfWeek: parseField(parts[4], 0, 6),
  };
}

function getZonedParts(
  date: Date,
  timeZone: string,
): {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  dayOfWeek: number;
} {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    weekday: 'short',
    hourCycle: 'h23',
  }).formatToParts(date);

  const map: Record<string, string> = {};
  for (const p of parts) {
    map[p.type] = p.value;
  }

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    hour: Number(map.hour) % 24,
    minute: Number(map.minute),
    dayOfWeek: weekdayMap[map.weekday] ?? 0,
  };
}

export function getNextCronRun(
  expr: string,
  fromUtc: Date,
  timeZone = 'America/Los_Angeles',
): Date {
  const parsed = parseCronExpression(expr);
  const minuteSet = new Set(parsed.minute);
  const hourSet = new Set(parsed.hour);
  const domSet = new Set(parsed.dayOfMonth);
  const monthSet = new Set(parsed.month);
  const dowSet = new Set(parsed.dayOfWeek);

  // Start at the next whole minute strictly after fromUtc
  const cursor = new Date(Math.floor(fromUtc.getTime() / 60_000) * 60_000 + 60_000);
  const maxSteps = 60 * 24 * 14; // up to 14 days search window
  for (let i = 0; i < maxSteps; i++) {
    const z = getZonedParts(cursor, timeZone);
    if (
      minuteSet.has(z.minute) &&
      hourSet.has(z.hour) &&
      domSet.has(z.day) &&
      monthSet.has(z.month) &&
      dowSet.has(z.dayOfWeek)
    ) {
      return new Date(cursor.getTime());
    }
    cursor.setTime(cursor.getTime() + 60_000);
  }
  throw new Error(`No matching cron run found within 14 days for "${expr}"`);
}
