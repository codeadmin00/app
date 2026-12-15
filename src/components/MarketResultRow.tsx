import Link from "next/link";
import { generateFullResult, formatFullResult } from "@/lib/dummyData";
import type { Market } from "@/lib/markets";

export default function MarketResultRow({
  market,
  highlight = false,
}: {
  market: Market;
  highlight?: boolean;
}) {
  const result = generateFullResult(market.slug);

  return (
    <div
      className={
        "flex items-center justify-between gap-2 border-b border-brand-navy/20 px-2 py-3 last:border-b-0 " +
        (highlight ? "bg-yellow-300" : "")
      }
    >
      <Link
        href={`/jodi-chart-record/${market.slug}`}
        className="rounded-md bg-brand-purple px-2 py-1 text-[11px] font-bold text-white"
      >
        Jodi
      </Link>

      <div className="flex-1 text-center">
        <div className="text-sm font-black uppercase text-brand-navy">
          {market.name}
        </div>
        <div className="text-lg font-black text-[#880e4f]">
          {formatFullResult(result)}
        </div>
        <div className="text-[10px] font-semibold text-brand-navy/70">
          {market.openTime} &middot; {market.closeTime}
        </div>
      </div>

      <Link
        href={`/panel-chart-record/${market.slug}`}
        className="rounded-md bg-brand-purple px-2 py-1 text-[11px] font-bold text-white"
      >
        Panel
      </Link>
    </div>
  );
}
