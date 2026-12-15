import MarketResultRow from "./MarketResultRow";
import type { Market } from "@/lib/markets";

export default function MarketResultList({
  title,
  markets,
  highlightSlug,
}: {
  title: string;
  markets: Market[];
  highlightSlug?: string;
}) {
  return (
    <div className="panel-card mx-3 mb-4 overflow-hidden sm:mx-auto sm:max-w-2xl">
      <div className="bg-brand-pink px-3 py-2 text-sm font-bold text-white">
        {title}
      </div>
      <div>
        {markets.map((market) => (
          <MarketResultRow
            key={market.slug}
            market={market}
            highlight={market.slug === highlightSlug}
          />
        ))}
      </div>
    </div>
  );
}
