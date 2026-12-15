import Link from "next/link";

const CHART_TYPES = [
  { key: "panel", label: "Panel Chart", basePath: "/panel-chart-record" },
  { key: "jodi", label: "Jodi Chart", basePath: "/jodi-chart-record" },
] as const;

export default function ChartTypeNav({
  marketSlug,
  active,
}: {
  marketSlug: string;
  active: "panel" | "jodi";
}) {
  return (
    <nav className="mx-3 mb-2 flex justify-center gap-2 sm:mx-auto sm:max-w-3xl">
      {CHART_TYPES.map((type) => {
        const isActive = type.key === active;
        return (
          <Link
            key={type.key}
            href={`${type.basePath}/${marketSlug}`}
            className={
              isActive
                ? "rounded-full bg-brand-pink px-4 py-1 text-sm font-bold text-white"
                : "rounded-full border-2 border-brand-pink px-4 py-1 text-sm font-bold text-brand-pink hover:bg-brand-pink hover:text-white"
            }
          >
            {type.label}
          </Link>
        );
      })}
    </nav>
  );
}
