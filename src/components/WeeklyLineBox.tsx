import { generateWeeklyLine } from "@/lib/dummyData";

export default function WeeklyLineBox({
  title,
  seed,
}: {
  title: string;
  seed: string;
}) {
  const rows = generateWeeklyLine(seed);

  return (
    <div className="panel-card mx-3 mb-4 overflow-hidden sm:mx-auto sm:max-w-md">
      <div className="bg-brand-blue px-3 py-2 text-center text-sm font-black text-white">
        {title}
      </div>
      <div className="divide-y divide-brand-navy/20 bg-[#ffcc99] py-1 text-center">
        {rows.map((row) => (
          <p key={row.day} className="py-1 text-sm font-bold italic text-brand-navy">
            {row.day}. {row.anks.join("-")}
          </p>
        ))}
      </div>
      <p className="bg-[#ffcc99] px-3 py-2 text-[11px] text-brand-navy/70">
        Placeholder weekday number line for UI demonstration only.
      </p>
    </div>
  );
}
