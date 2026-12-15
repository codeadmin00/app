"use client";

import { useEffect, useState } from "react";
import { generateStarlineSlots } from "@/lib/dummyData";

const COLORS = [
  "#e63946",
  "#ffd60a",
  "#06d6a0",
  "#118ab2",
  "#9b5de5",
  "#f15bb5",
  "#00bbf9",
  "#fb5607",
  "#3a86ff",
  "#ff006e",
];

export default function WheelResultSection({
  title,
  seed,
  startMinutes = 11 * 60,
  intervalMinutes = 15,
  count = 32,
}: {
  title: string;
  seed: string;
  startMinutes?: number;
  intervalMinutes?: number;
  count?: number;
}) {
  const slots = generateStarlineSlots(seed, count, startMinutes, intervalMinutes);

  const [nowMinutes, setNowMinutes] = useState<number | null>(null);
  useEffect(() => {
    const now = new Date();
    setNowMinutes(now.getHours() * 60 + now.getMinutes());
  }, []);

  const declared = slots.filter(
    (s) => nowMinutes === null || s.minutesOfDay <= nowMinutes
  );
  const centerValue =
    nowMinutes === null
      ? slots[0]?.result ?? "--"
      : declared.at(-1)?.result ?? "--";

  const segments = 10;
  const step = 360 / segments;
  const gradient = COLORS.map(
    (c, i) => `${c} ${i * step}deg ${(i + 1) * step}deg`
  ).join(", ");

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
    <div className="panel-card mx-3 mb-4 overflow-hidden sm:mx-auto sm:max-w-md">
      <div className="flex items-center justify-between bg-yellow-400 px-3 py-2">
        <span className="text-sm font-black text-brand-navy">{title}</span>
        <span className="rounded bg-black px-2 py-0.5 text-[11px] font-bold text-white">
          demo
        </span>
      </div>

      <div className="flex justify-center bg-[#ffcc99] py-4">
        <div
          className="relative flex h-52 w-52 items-center justify-center rounded-full"
          style={{ background: `conic-gradient(${gradient})` }}
        >
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#ffcc99] text-lg font-black text-brand-navy">
            {centerValue}
          </div>
          {Array.from({ length: segments }, (_, i) => {
            const angle = (i * step + step / 2 - 90) * (Math.PI / 180);
            const radius = 82;
            const x = 104 + radius * Math.cos(angle);
            const y = 104 + radius * Math.sin(angle);
            return (
              <span
                key={i}
                className="absolute text-lg font-black text-black"
                style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}
              >
                {i}
              </span>
            );
          })}
        </div>
      </div>

      <table className="w-full border-collapse bg-white text-center text-sm">
        <thead>
          <tr className="font-bold text-brand-navy">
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
