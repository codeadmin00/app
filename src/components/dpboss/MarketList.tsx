import React from 'react';
import Link from 'next/link';
import { fetchMarkets, fetchTodayResults } from '@/lib/api';

export default async function MarketList() {
  const [allMarkets, todayResults] = await Promise.all([
    fetchMarkets(),
    fetchTodayResults(),
  ]);

  // Combine them
  const displayMarkets = allMarkets.map((market: any, index: number) => {
    // Find today's result for this market
    const result = todayResults.find((r: any) => r.marketId === market.id);
    let resultString = "***-**-***";
    if (result) {
      resultString = `${result.patti || "***"}-${result.jodi || "**"}-${result.panel || "***"}`;
    }

    return {
      name: market.name,
      slug: market.slug,
      result: resultString,
      time: `${market.openTime} \u00A0\u00A0 ${market.closeTime}`,
      isYellow: index === 0, // Making the first one yellow as a highlight
    };
  });

  return (
    <>
      {displayMarkets.map((market: any, idx: number) => (
        <div key={idx} className={market.isYellow ? 'bg-ylw' : ''} style={{ position: 'relative', ...(!market.isYellow ? { borderBottom: '1px solid #ff0000', paddingBottom: '5px' } : {}) }}>
          <h4>{market.name}</h4>
          <span>{market.result}</span>
          <p>{market.time}</p>
          <Link href={`/jodi-chart-record/${market.slug}`} className="vl-clk gm-clk">
            Jodi
          </Link>
          <Link href={`/panel-chart-record/${market.slug}`} className="vl-clk-2 gm-clk">
            Panel
          </Link>
        </div>
      ))}
    </>
  );
}
