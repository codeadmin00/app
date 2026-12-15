// Deterministic placeholder data generator.
// Nothing here is a real market result — it exists only so the UI has
// something to render for this demo/college project.

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  let a = seed;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function digit(rand: () => number): number {
  return Math.floor(rand() * 10);
}

export type PannaJodi = {
  panna: string; // 3 digits, shown stacked in the table
  jodi: string; // 2 digit jodi derived from the panna's digit sum
};

function pannaFromRandom(rand: () => number): PannaJodi {
  const d1 = digit(rand);
  const d2 = digit(rand);
  const d3 = digit(rand);
  const jodiDigit = (d1 + d2 + d3) % 10;
  return { panna: `${d1}${d2}${d3}`, jodi: `${jodiDigit}${digit(rand)}` };
}

// A day's panel result: open panna, a jodi combining both panna sums,
// and the close panna. "pending" marks a not-yet-declared result,
// rendered as "***".
export type DayResult = {
  openPanna: string;
  jodi: string;
  closePanna: string;
  pending?: boolean;
};

export type WeekRow = {
  rangeLabel: string;
  days: DayResult[]; // Mon..Sun, length 7
};

function formatDate(d: Date): string {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function dayResultFromRandom(rand: () => number): DayResult {
  if (rand() < 0.04) {
    return { openPanna: "***", jodi: "**", closePanna: "***", pending: true };
  }
  const open = pannaDigits(rand);
  const close = pannaDigits(rand);
  return {
    openPanna: open.str,
    jodi: `${open.sumDigit}${close.sumDigit}`,
    closePanna: close.str,
  };
}

export function generateWeeklyPanelChart(
  marketSlug: string,
  weekCount = 12,
  endDate: Date = new Date("2026-09-21")
): WeekRow[] {
  const rand = mulberry32(hashSeed(marketSlug));
  const weeks: WeekRow[] = [];

  const lastMonday = new Date(endDate);
  const day = lastMonday.getDay();
  const diffToMonday = (day + 6) % 7;
  lastMonday.setDate(lastMonday.getDate() - diffToMonday);

  for (let w = weekCount - 1; w >= 0; w--) {
    const weekStart = new Date(lastMonday);
    weekStart.setDate(weekStart.getDate() - w * 7);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);

    const days: DayResult[] = Array.from({ length: 7 }, () =>
      dayResultFromRandom(rand)
    );

    weeks.push({
      rangeLabel: `${formatDate(weekStart)} to ${formatDate(weekEnd)}`,
      days,
    });
  }

  return weeks;
}

export function generateLiveResult(marketSlug: string, salt = ""): PannaJodi {
  const rand = mulberry32(hashSeed(marketSlug + salt + new Date().toDateString()));
  return pannaFromRandom(rand);
}

// A jodi is "special" when its two digits belong to the same matka
// "family" — the same digit (a double, e.g. 55) or digits 5 apart
// (e.g. 27, 83). This mirrors the highlighting rule used by the
// original site's jodi charts.
export function isSpecialJodi(jodi: string): boolean {
  const d1 = Number(jodi[0]);
  const d2 = Number(jodi[1]);
  if (Number.isNaN(d1) || Number.isNaN(d2)) return false;
  return d1 === d2 || Math.abs(d1 - d2) === 5;
}

export type WeekJodiRow = {
  days: string[]; // Mon..Sun, length 7, 2-digit jodi strings
};

export function generateWeeklyJodiChart(
  marketSlug: string,
  weekCount = 20
): WeekJodiRow[] {
  const rand = mulberry32(hashSeed(`jodi-${marketSlug}`));
  const weeks: WeekJodiRow[] = [];

  for (let w = 0; w < weekCount; w++) {
    const days = Array.from({ length: 7 }, () => {
      if (rand() < 0.03) return "**";
      const d1 = digit(rand);
      const d2 = digit(rand);
      return `${d1}${d2}`;
    });
    weeks.push({ days });
  }

  return weeks;
}

// Full "open panna - jodi - close panna" result, e.g. "678-12-480",
// used by the homepage-style result rows and tickers.
export type FullResult = {
  openPanna: string;
  jodi: string;
  closePanna: string;
};

function pannaDigits(rand: () => number): { str: string; sumDigit: number } {
  const d1 = digit(rand);
  const d2 = digit(rand);
  const d3 = digit(rand);
  return { str: `${d1}${d2}${d3}`, sumDigit: (d1 + d2 + d3) % 10 };
}

export function generateFullResult(marketSlug: string, salt = ""): FullResult {
  const rand = mulberry32(
    hashSeed(`full-${marketSlug}-${salt}-${new Date().toDateString()}`)
  );
  const open = pannaDigits(rand);
  const close = pannaDigits(rand);
  return {
    openPanna: open.str,
    jodi: `${open.sumDigit}${close.sumDigit}`,
    closePanna: close.str,
  };
}

export function formatFullResult(r: FullResult): string {
  return `${r.openPanna}-${r.jodi}-${r.closePanna}`;
}

// A "live" list entry that's either declared (a FullResult) or still
// pending, mimicking a market whose result hasn't been drawn yet.
export type LiveEntry =
  | { pending: false; result: FullResult }
  | { pending: true };

export function generateLiveEntry(marketSlug: string, salt = ""): LiveEntry {
  const rand = mulberry32(
    hashSeed(`pending-${marketSlug}-${salt}-${new Date().toDateString()}`)
  );
  if (rand() < 0.3) return { pending: true };
  return { pending: false, result: generateFullResult(marketSlug, salt) };
}

// "Today's lucky number" style block: one 4-digit golden ank plus a
// short list of per-market final-ank values.
export type LuckyNumbers = {
  goldenAnk: number[]; // 4 digits
  finalAnks: { label: string; value: number }[];
};

export function generateLuckyNumbers(
  labels: string[],
  seed = "lucky"
): LuckyNumbers {
  const rand = mulberry32(hashSeed(`${seed}-${new Date().toDateString()}`));
  const goldenAnk = Array.from({ length: 4 }, () => digit(rand));
  const finalAnks = labels.map((label) => ({ label, value: digit(rand) }));
  return { goldenAnk, finalAnks };
}

// Time-slot result table used by the "starline" style widgets:
// a fixed cadence of results through the day, each an
// "xxx-y" (panna + final digit) string. minutesOfDay lets the UI
// decide whether a slot is in the past (declared) or future ("--").
export type StarlineSlot = { time: string; result: string; minutesOfDay: number };

function formatTime(totalMinutes: number): string {
  const h24 = Math.floor(totalMinutes / 60) % 24;
  const m = totalMinutes % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function generateStarlineSlots(
  seed: string,
  count = 12,
  startMinutes = 9 * 60 + 5,
  intervalMinutes = 60
): StarlineSlot[] {
  const rand = mulberry32(hashSeed(`starline-${seed}`));
  return Array.from({ length: count }, (_, i) => {
    const { str, sumDigit } = pannaDigits(rand);
    const minutesOfDay = startMinutes + i * intervalMinutes;
    return {
      time: formatTime(minutesOfDay),
      result: `${str}-${sumDigit}`,
      minutesOfDay,
    };
  });
}

// Per-weekday 4-digit "ank" list, e.g. "Mon. 5-0-2-7".
export type WeeklyLineRow = { day: string; anks: number[] };

const WEEK_DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function generateWeeklyLine(seed: string): WeeklyLineRow[] {
  const rand = mulberry32(hashSeed(`weekly-line-${seed}`));
  return WEEK_DAY_LABELS.map((day) => ({
    day,
    anks: Array.from({ length: 4 }, () => digit(rand)),
  }));
}

// Digit "family" chart: for each digit 0-9, a handful of 3-digit
// combinations that reduce to it (sum of digits mod 10).
export type FamilyRow = { digit: number; combos: string[] };

export function generateFamilyChart(seed: string, combosPerDigit = 4): FamilyRow[] {
  const rand = mulberry32(hashSeed(`family-${seed}`));
  const buckets: string[][] = Array.from({ length: 10 }, () => []);

  // Keep drawing panna combos until every digit bucket is full.
  let guard = 0;
  while (buckets.some((b) => b.length < combosPerDigit) && guard < 5000) {
    guard++;
    const { str, sumDigit } = pannaDigits(rand);
    if (buckets[sumDigit].length < combosPerDigit) {
      buckets[sumDigit].push(str);
    }
  }

  return buckets.map((combos, d) => ({ digit: d, combos }));
}

// A short "instant result" ticker: a handful of recent draws, each a
// single digit paired with a playing-card suit, newest first.
export type TickerEntry = { time: string; digit: number; suit: "♠" | "♥" | "♦" | "♣" };

const SUITS: TickerEntry["suit"][] = ["♠", "♥", "♦", "♣"];

export function generateTicker(seed: string, count = 6): TickerEntry[] {
  const rand = mulberry32(hashSeed(`ticker-${seed}-${new Date().toDateString()}`));
  const now = new Date();
  return Array.from({ length: count }, (_, i) => {
    const minutesAgo = i * 5;
    const t = new Date(now.getTime() - minutesAgo * 60000);
    const hh = String(t.getHours() % 12 === 0 ? 12 : t.getHours() % 12).padStart(2, "0");
    const mm = String(t.getMinutes()).padStart(2, "0");
    const suffix = t.getHours() >= 12 ? "PM" : "AM";
    return {
      time: `${hh}:${mm} ${suffix}`,
      digit: digit(rand),
      suit: SUITS[Math.floor(rand() * 4)],
    };
  });
}
