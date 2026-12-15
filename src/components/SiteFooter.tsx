import Link from "next/link";
import { MARKETS } from "@/lib/markets";

export default function SiteFooter() {
  return (
    <footer className="panel-card mx-3 mt-6 mb-4 max-w-3xl px-4 py-4 text-left sm:mx-auto">
      <h2 className="panel-title mb-2 px-3 py-2 text-center text-base text-white">
        Markets
      </h2>
      <nav className="mb-3 flex flex-wrap justify-center gap-2 text-sm">
        {MARKETS.map((m) => (
          <Link
            key={m.slug}
            href={`/panel-chart-record/${m.slug}`}
            className="rounded-md border border-brand-purple bg-brand-purple/10 px-2 py-1 font-semibold text-brand-purple hover:bg-brand-purple hover:text-white"
          >
            {m.name}
          </Link>
        ))}
      </nav>
      <p className="text-center text-[11px] font-medium text-brand-navy/70">
        Demo project built for academic purposes only. All numbers are
        randomly generated placeholder data — nothing on this site is a real
        result and no betting or payment functionality exists here.
      </p>
    </footer>
  );
}
