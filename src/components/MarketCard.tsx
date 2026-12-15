import Link from "next/link";
import { generateLiveResult } from "@/lib/dummyData";
import type { Market } from "@/lib/markets";

export default function MarketCard({ market }: { market: Market }) {
  const result = generateLiveResult(market.slug);

  return (
    <div className="panel-card flex flex-col items-center gap-1 px-3 py-3">
      <span className="text-sm font-bold uppercase text-brand-navy">
        {market.name}
      </span>
      <span className="text-2xl font-black text-[#880e4f]">
        {result.panna}-{result.jodi[0]}
      </span>
      <span className="text-[11px] text-brand-navy/70">
        Open {market.openTime} &middot; Close {market.closeTime}
      </span>
      <div className="mt-1 flex gap-1">
        <Link
          href={`/panel-chart-record/${market.slug}`}
          className="rounded-full bg-brand-blue px-2 py-1 text-[11px] font-semibold text-white transition hover:opacity-90"
        >
          Panel Chart
        </Link>
        <Link
          href={`/jodi-chart-record/${market.slug}`}
          className="rounded-full bg-brand-pink px-2 py-1 text-[11px] font-semibold text-white transition hover:opacity-90"
        >
          Jodi Chart
        </Link>
      </div>
    </div>
  );
}
