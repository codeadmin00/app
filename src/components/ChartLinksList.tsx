import Link from "next/link";
import type { Market } from "@/lib/markets";

export default function ChartLinksList({
  title,
  markets,
  chartType,
  suffix,
}: {
  title: string;
  markets: Market[];
  chartType: "panel" | "jodi";
  suffix: string;
}) {
  const basePath =
    chartType === "panel" ? "/panel-chart-record" : "/jodi-chart-record";

  return (
    <div className="panel-card mx-3 mb-4 overflow-hidden sm:mx-auto sm:max-w-2xl">
      <div className="bg-brand-pink px-3 py-2 text-center text-sm font-black text-white">
        {title}
      </div>
      <div className="divide-y divide-brand-navy/20">
        {markets.map((market) => (
          <Link
            key={market.slug}
            href={`${basePath}/${market.slug}`}
            className="block px-3 py-2 text-center text-sm font-bold italic text-brand-blue hover:bg-brand-blue/10"
          >
            {market.name} {suffix}
          </Link>
        ))}
      </div>
    </div>
  );
}
