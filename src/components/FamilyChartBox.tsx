import { generateFamilyChart } from "@/lib/dummyData";

export default function FamilyChartBox({
  title,
  seed,
}: {
  title: string;
  seed: string;
}) {
  const rows = generateFamilyChart(seed);

  return (
    <div className="panel-card mx-3 mb-4 overflow-hidden sm:mx-auto sm:max-w-2xl">
      <div className="bg-brand-blue px-3 py-2 text-center text-sm font-black text-white">
        {title}
      </div>
      <div className="bg-[#ffcc99] py-2 text-center">
        {rows.map((row) => (
          <p key={row.digit} className="py-0.5 text-sm font-bold italic text-brand-navy">
            {row.digit}=&gt;{row.combos.join("-")}
          </p>
        ))}
      </div>
      <p className="bg-[#ffcc99] px-3 py-2 text-[11px] text-brand-navy/70">
        Placeholder digit-family combinations for UI demonstration only.
      </p>
    </div>
  );
}
