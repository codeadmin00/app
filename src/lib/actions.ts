"use server";

import { fetchMarketBySlug, fetchTodayResults } from "./api";

export async function getLiveResultAction(marketSlug: string) {
  try {
    const market = await fetchMarketBySlug(marketSlug);
    if (!market || !market.id) return "***-**-***";

    const results = await fetchTodayResults();
    const todayRes = results.find((r: any) => r.marketId === market.id);

    if (todayRes) {
      return `${todayRes.patti || "***"}-${todayRes.jodi || "**"}-${todayRes.panel || "***"}`;
    }
    return "***-**-***";
  } catch (error) {
    console.error("Error in getLiveResultAction:", error);
    return "***-**-***";
  }
}
