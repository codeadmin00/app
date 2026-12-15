import { cache } from "react";
import { DayResult, WeekRow, WeekJodiRow, PannaJodi, FullResult } from "./dummyData";

// Hardcoded backend URL, should be loaded from env in production
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

export const fetchMarkets = cache(async function fetchMarkets() {
  try {
    const res = await fetch(`${API_BASE_URL}/markets?limit=100`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data = await res.json();
    return data.data || [];
  } catch (err) {
    console.error("Failed to fetch markets:", err instanceof Error ? err.message : String(err));
    return [];
  }
});

export const fetchMarketBySlug = cache(async function fetchMarketBySlug(slug: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/markets/${slug}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    return data.data || null;
  } catch (err) {
    console.error(`Failed to fetch market ${slug}:`, err instanceof Error ? err.message : String(err));
    return null;
  }
});

// Fetch results for a specific market
export const fetchMarketResults = cache(async function fetchMarketResults(marketId: string, limit = 1000) {
  try {
    const allResults = [];
    let page = 1;
    let hasMore = true;
    const fetchLimit = Math.min(limit, 1000);

    while (hasMore && allResults.length < limit) {
      const res = await fetch(`${API_BASE_URL}/results?marketId=${marketId}&limit=${fetchLimit}&page=${page}&sortDir=asc`, { cache: 'no-store' });
      if (!res.ok) break;

      const data = await res.json();
      if (!data.data || data.data.length === 0) {
        hasMore = false;
        break;
      }

      allResults.push(...data.data);
      if (data.data.length < fetchLimit) {
        hasMore = false;
      }
      page++;
    }

    return allResults;
  } catch (err) {
    console.error("Failed to fetch results:", err instanceof Error ? err.message : String(err));
    return [];
  }
});

// Fetch today's results for all markets
export const fetchTodayResults = cache(async function fetchTodayResults() {
  try {
    const res = await fetch(`${API_BASE_URL}/results/today`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data = await res.json();
    return data.data || [];
  } catch (err) {
    console.error("Failed to fetch today's results:", err instanceof Error ? err.message : String(err));
    return [];
  }
});

// Transform API results into the Weekly Panel Chart format
export async function getWeeklyPanelChartFromApi(marketSlug: string, weekCount = 156): Promise<WeekRow[]> {
  const market = await fetchMarketBySlug(marketSlug);
  if (!market || !market.id) return [];

  const results = await fetchMarketResults(market.id, weekCount * 7) || [];
  const resultsByDate = new Map<string, any>();
  for (const r of results) {
    if (r.resultDate) resultsByDate.set(r.resultDate.slice(0, 10), r);
  }

  // Group results by week starting Monday
  const endDate = new Date();
  const lastMonday = new Date(endDate);
  const day = lastMonday.getDay();
  const diffToMonday = (day + 6) % 7;
  lastMonday.setDate(lastMonday.getDate() - diffToMonday);
  lastMonday.setHours(0,0,0,0);

  const weeks: WeekRow[] = [];

  for (let w = weekCount - 1; w >= 0; w--) {
    const weekStart = new Date(lastMonday);
    weekStart.setDate(weekStart.getDate() - w * 7);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);
    
    const rangeLabel = `${formatDate(weekStart)} to ${formatDate(weekEnd)}`;
    
    const days: DayResult[] = [];
    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(weekStart);
      currentDate.setDate(currentDate.getDate() + i);
      const year = currentDate.getFullYear();
      const month = String(currentDate.getMonth() + 1).padStart(2, '0');
      const date = String(currentDate.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${date}`;
      
      const resultForDay = resultsByDate.get(dateStr);
      
      if (resultForDay) {
        days.push({
          openPanna: resultForDay.patti || "***",
          jodi: resultForDay.jodi || "**",
          closePanna: resultForDay.panel || "***",
          pending: resultForDay.status === 'DRAFT'
        });
      } else {
        days.push({
          openPanna: "***",
          jodi: "**",
          closePanna: "***",
          pending: true
        });
      }
    }
    
    weeks.push({
      rangeLabel,
      days
    });
  }

  return weeks;
}

// Transform API results into the Weekly Jodi Chart format
export async function getWeeklyJodiChartFromApi(marketSlug: string, weekCount = 156): Promise<WeekJodiRow[]> {
  const market = await fetchMarketBySlug(marketSlug);
  if (!market || !market.id) return [];

  const results = await fetchMarketResults(market.id, weekCount * 7) || [];
  const resultsByDate = new Map<string, any>();
  for (const r of results) {
    if (r.resultDate) resultsByDate.set(r.resultDate.slice(0, 10), r);
  }

  const endDate = new Date();
  const lastMonday = new Date(endDate);
  const day = lastMonday.getDay();
  const diffToMonday = (day + 6) % 7;
  lastMonday.setDate(lastMonday.getDate() - diffToMonday);
  lastMonday.setHours(0,0,0,0);

  const weeks: WeekJodiRow[] = [];

  // Jodi chart is typically oldest first or newest first depending on UI, we will match the dummy structure
  for (let w = weekCount - 1; w >= 0; w--) {
    const weekStart = new Date(lastMonday);
    weekStart.setDate(weekStart.getDate() - w * 7);
    
    const days: string[] = [];
    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(weekStart);
      currentDate.setDate(currentDate.getDate() + i);
      const year = currentDate.getFullYear();
      const month = String(currentDate.getMonth() + 1).padStart(2, '0');
      const date = String(currentDate.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${date}`;
      
      const resultForDay = resultsByDate.get(dateStr);
      
      if (resultForDay && resultForDay.jodi) {
        days.push(resultForDay.jodi);
      } else {
        days.push("**");
      }
    }
    
    weeks.push({ days });
  }

  return weeks;
}

function formatDate(d: Date): string {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}
