"use client";

import { useEffect, useState } from "react";
import { generateStarlineSlots } from "@/lib/dummyData";

export default function StarlineTable({
  title,
  seed,
  count = 12,
  startMinutes,
  intervalMinutes,
}: {
  title: string;
  seed: string;
  count?: number;
  startMinutes?: number;
  intervalMinutes?: number;
}) {
  const slots = generateStarlineSlots(seed, count, startMinutes, intervalMinutes);

  // null = "not mounted yet" -> show every slot as declared, matching
  // the server render exactly. After mount we know the real clock and
  // can grey out slots that haven't happened yet.
  const [nowMinutes, setNowMinutes] = useState<number | null>(null);
  useEffect(() => {
    const now = new Date();
    setNowMinutes(now.getHours() * 60 + now.getMinutes());
  }, []);

  const rows: [typeof slots[number], typeof slots[number] | undefined][] = [];
  for (let i = 0; i < slots.length; i += 2) {
    rows.push([slots[i], slots[i + 1]]);
  }

  const display = (slot: typeof slots[number] | undefined) => {
    if (!slot) return "";
    if (nowMinutes !== null && slot.minutesOfDay > nowMinutes) return "--";
    return slot.result;
  };

  return (
    <div className="panel-card mx-3 mb-4 overflow-hidden sm:mx-auto sm:max-w-2xl">
      <div className="bg-yellow-400 px-3 py-2 text-center text-sm font-black text-brand-navy">
        {title}
      </div>
      <table className="w-full border-collapse bg-[#ffcc99] text-center text-sm">
        <thead>
          <tr className="bg-white font-bold text-brand-navy">
            <th className="border border-brand-navy/30 px-2 py-1">Time</th>
            <th className="border border-brand-navy/30 px-2 py-1">Result</th>
            <th className="border border-brand-navy/30 px-2 py-1">Time</th>
            <th className="border border-brand-navy/30 px-2 py-1">Result</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b], i) => (
            <tr key={i} className="font-semibold text-brand-navy">
              <td className="border border-brand-navy/30 px-2 py-1">{a.time}</td>
              <td className="border border-brand-navy/30 px-2 py-1">{display(a)}</td>
              <td className="border border-brand-navy/30 px-2 py-1">{b?.time ?? ""}</td>
              <td className="border border-brand-navy/30 px-2 py-1">{display(b)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
