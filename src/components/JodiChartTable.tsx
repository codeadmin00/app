import type { WeekJodiRow } from "@/lib/dummyData";
import { isSpecialJodi } from "@/lib/dummyData";

const DAY_LABELS = ["Mo", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function JodiChartTable({
  title,
  weeks,
}: {
  title: string;
  weeks: WeekJodiRow[];
}) {
  return (
    <div style={{ border: "1px solid #3f51b5", margin: "0 auto", width: "100%", maxWidth: "800px" }}>
      <div style={{ background: "#3f51b5", textAlign: "center", padding: "5px" }}>
        <h1 style={{ fontSize: "22px", color: "#fff", textShadow: "0px 0px", margin: 0, fontWeight: "bold" }}>
          {title}
        </h1>
      </div>
      <div>
        <table style={{ width: "100%", textAlign: "center", borderCollapse: "collapse", border: "1px solid #000" }} cellPadding={2}>
          <thead style={{ background: "#ffc107", textShadow: "1px 1px 2px #9a7400ab" }}>
            <tr>
              {DAY_LABELS.map((d) => (
                <th key={d} style={{ border: "1px solid #000", padding: "5px 0", color: "#000", fontSize: "16px" }}>
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody style={{ background: "#ffcc99" }}>
            {weeks.map((week, i) => (
              <tr key={i}>
                {week.days.map((jodi, j) => {
                  const isSpecial = isSpecialJodi(jodi);
                  // Simulate pending values (**) for demonstration like in the screenshot
                  // Here, I will just display the jodi, if it is "**" we make it red.
                  const displayJodi = jodi || "**";
                  const isRed = isSpecial || displayJodi === "**";
                  
                  return (
                    <td
                      key={j}
                      style={{
                        border: "1px solid #000",
                        padding: "5px 0",
                        fontSize: "24px",
                        fontWeight: 700,
                        color: isRed ? "red" : "#000"
                      }}
                    >
                      {displayJodi}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
