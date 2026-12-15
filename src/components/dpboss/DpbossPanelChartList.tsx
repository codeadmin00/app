import React from "react";
import { fetchMarkets } from "@/lib/api";

export default async function DpbossPanelChartList({ title = "MATKA PANEL CHART" }) {
  const markets = await fetchMarkets();

  return (
    <div className="sta-div sta-1">
      <h6>{title}</h6>
      {markets.map((market: any, index: number) => (
        <a key={index} href={`/panel-chart-record/${market.slug}`}>
          {market.name} Panel Chart
        </a>
      ))}
    </div>
  );
}
