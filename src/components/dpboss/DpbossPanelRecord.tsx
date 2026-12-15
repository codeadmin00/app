import React from "react";

const RECORD_DATA = [
  {
    date: "02/01/2023\nto\n08/01/2023",
    days: [
      { top: "389", jodi: "00", bottom: "569", red: true },
      { top: "269", jodi: "70", bottom: "460", red: false },
      { top: "180", jodi: "07", bottom: "395", red: false },
      { top: "850", jodi: "75", bottom: "570", red: false },
      { top: "120", jodi: "29", bottom: "368", red: false },
      { top: "136", jodi: "80", bottom: "277", red: false },
      { top: "159", jodi: "56", bottom: "609", red: false },
    ],
  },
  {
    date: "09/01/2023\nto\n15/01/2023",
    days: [
      { top: "369", jodi: "87", bottom: "250", red: false },
      { top: "256", jodi: "51", bottom: "128", red: false },
      { top: "124", jodi: "28", bottom: "567", red: false },
      { top: "289", jodi: "91", bottom: "678", red: false },
      { top: "570", jodi: "44", bottom: "167", red: true },
      { top: "267", jodi: "73", bottom: "649", red: false },
      { top: "145", jodi: "04", bottom: "898", red: false },
    ],
  },
  {
    date: "16/01/2023\nto\n22/01/2023",
    days: [
      { top: "170", jodi: "84", bottom: "130", red: false },
      { top: "368", jodi: "71", bottom: "380", red: false },
      { top: "188", jodi: "57", bottom: "250", red: false },
      { top: "570", jodi: "21", bottom: "249", red: false },
      { top: "356", jodi: "86", bottom: "367", red: false },
      { top: "345", jodi: "26", bottom: "159", red: false },
      { top: "149", jodi: "14", bottom: "149", red: false },
    ],
  },
];

export default function DpbossPanelRecord({ title = "KALYAN MORNING MATKA PANEL RECORD 2023 - 2026" }) {
  return (
    <div className="w-full max-w-4xl mx-auto my-2 text-center font-sans font-bold text-sm md:text-base">
      <div className="bg-[#3b4b9b] text-white py-1 px-2 border-2 border-black tracking-wider uppercase">
        {title}
      </div>
      <div className="overflow-x-auto border-2 border-black border-t-0">
        <table className="w-full min-w-[600px] border-collapse bg-[#ffcc99]">
          <thead>
            <tr className="bg-[#ffcc00] border-b-2 border-black text-black">
              <th className="border-r border-black py-1 px-1 w-20">Date</th>
              <th className="border-r border-black py-1">Mon</th>
              <th className="border-r border-black py-1">Tue</th>
              <th className="border-r border-black py-1">Wed</th>
              <th className="border-r border-black py-1">Thu</th>
              <th className="border-r border-black py-1">Fri</th>
              <th className="border-r border-black py-1">Sat</th>
              <th className="py-1">Sun</th>
            </tr>
          </thead>
          <tbody>
            {RECORD_DATA.map((row, rIndex) => (
              <tr key={rIndex} className="border-b border-black last:border-b-0">
                <td className="border-r border-black p-1 text-xs whitespace-pre-line text-black">
                  {row.date}
                </td>
                {row.days.map((day, dIndex) => (
                  <td key={dIndex} className="border-r border-black p-1 last:border-r-0">
                    <div className="flex justify-center items-center gap-1">
                      <div className={`flex flex-col text-[10px] leading-tight ${day.red ? 'text-red-600' : 'text-black'}`}>
                        <span>{day.top[0]}</span>
                        <span>{day.top[1]}</span>
                        <span>{day.top[2]}</span>
                      </div>
                      <div className={`text-lg md:text-xl font-bold ${day.red ? 'text-red-600' : 'text-black'}`}>
                        {day.jodi}
                      </div>
                      <div className={`flex flex-col text-[10px] leading-tight ${day.red ? 'text-red-600' : 'text-black'}`}>
                        <span>{day.bottom[0]}</span>
                        <span>{day.bottom[1]}</span>
                        <span>{day.bottom[2]}</span>
                      </div>
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
