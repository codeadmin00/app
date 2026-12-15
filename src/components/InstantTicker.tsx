import { generateTicker } from "@/lib/dummyData";

export default function InstantTicker({ label }: { label: string }) {
  const entries = generateTicker(label);
  const [latest, ...recent] = entries;

  return (
    <div className="panel-card mx-3 mb-4 overflow-hidden sm:mx-auto sm:max-w-2xl">
      <div className="flex items-center justify-between bg-yellow-300 px-3 py-2">
        <span className="text-sm font-black text-brand-navy">
          {label} <span className="text-brand-blue">(demo)</span>
        </span>
        <span className="flex items-center gap-1 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white">
          <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
          LIVE
        </span>
      </div>

      <div className="flex items-center justify-between px-3 py-2">
        <span className="text-[11px] font-semibold text-brand-navy/70">
          Latest result
        </span>
        <span className="text-xl font-black text-brand-navy">
          {latest.digit} {latest.suit}{" "}
          <span className="text-xs text-brand-navy/60">{latest.time}</span>
        </span>
      </div>

      <div className="flex divide-x divide-brand-navy/20 overflow-x-auto border-t border-brand-navy/20 text-center">
        {recent.map((entry, i) => (
          <div key={i} className="flex-1 px-2 py-2">
            <div className="text-[10px] font-semibold text-brand-navy/60">
              {entry.time}
            </div>
            <div className="text-base font-black text-brand-navy">
              {entry.digit} {entry.suit}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
