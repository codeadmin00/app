import type { DayResult, WeekRow } from "@/lib/dummyData";
import { isSpecialJodi } from "@/lib/dummyData";

function DayCells({ day, isFirst }: { day: DayResult, isFirst: boolean }) {
  const red = day.pending || isSpecialJodi(day.jodi);
  const openPannaArr = day.openPanna ? day.openPanna.split("") : ["*", "*", "*"];
  const closePannaArr = day.closePanna ? day.closePanna.split("") : ["*", "*", "*"];
  const color = red ? "red" : "inherit";
  
  return (
    <>
      <td style={{ color, verticalAlign: "middle", fontSize: "10px", padding: "1px 3px", borderRight: "none", borderLeft: isFirst ? "none" : "1px solid #03a9f4a8" }}>
        {openPannaArr[0]}<br/>{openPannaArr[1]}<br/>{openPannaArr[2]}
      </td>
      <td style={{ color, verticalAlign: "middle", fontSize: "14px", fontWeight: "bold", padding: "1px", borderLeft: "none", borderRight: "none" }}>{day.jodi || "**"}</td>
      <td style={{ color, verticalAlign: "middle", fontSize: "10px", padding: "1px 3px", borderLeft: "none" }}>
        {closePannaArr[0]}<br/>{closePannaArr[1]}<br/>{closePannaArr[2]}
      </td>
    </>
  );
}

export default function PanelChartTable({
  title,
  weeks,
}: {
  title: string;
  weeks: WeekRow[];
}) {
  return (
    <div style={{ margin: "5px 0", border: "1px solid #3f51b5", borderRadius: "4px", overflow: "hidden" }}>
      <div style={{ background: "#3f51b5", color: "#fff", padding: "5px", textAlign: "center", fontWeight: "bold", fontSize: "18px", textShadow: "0px 0px" }}>
        {title}
      </div>
      <div style={{ background: "#fc9", overflowX: "auto" }}>
        <table style={{ width: "100%", textAlign: "center", borderCollapse: "collapse", border: "1px solid #03a9f4a8", minWidth: "400px" }} cellPadding={2}>
          <thead style={{ background: "#ffc107", textShadow: "1px 1px 2px #9a7400ab" }}>
            <tr>
              <th style={{ border: "1px solid #03a9f4a8", padding: "4px 2px", fontSize: "12px", color: "#000" }}>Date</th>
              <th colSpan={3} style={{ border: "1px solid #03a9f4a8", padding: "4px 2px", fontSize: "12px", color: "#000" }}>Mon</th>
              <th colSpan={3} style={{ border: "1px solid #03a9f4a8", padding: "4px 2px", fontSize: "12px", color: "#000" }}>Tue</th>
              <th colSpan={3} style={{ border: "1px solid #03a9f4a8", padding: "4px 2px", fontSize: "12px", color: "#000" }}>Wed</th>
              <th colSpan={3} style={{ border: "1px solid #03a9f4a8", padding: "4px 2px", fontSize: "12px", color: "#000" }}>Thu</th>
              <th colSpan={3} style={{ border: "1px solid #03a9f4a8", padding: "4px 2px", fontSize: "12px", color: "#000" }}>Fri</th>
              <th colSpan={3} style={{ border: "1px solid #03a9f4a8", padding: "4px 2px", fontSize: "12px", color: "#000" }}>Sat</th>
              <th colSpan={3} style={{ border: "1px solid #03a9f4a8", padding: "4px 2px", fontSize: "12px", color: "#000" }}>Sun</th>
            </tr>
          </thead>
          <tbody>
            {weeks.map((week, rIndex) => (
              <tr key={rIndex} style={{ borderBottom: "1px solid #03a9f4a8" }}>
                <td style={{ border: "1px solid #03a9f4a8", fontSize: "10px", padding: "4px 1px", fontWeight: "bold" }}>
                  {week.rangeLabel.split(" to ")[0]}<br/>to<br/>{week.rangeLabel.split(" to ")[1]}
                </td>
                {week.days.map((day, dIndex) => (
                  <DayCells key={dIndex} day={day} isFirst={dIndex === 0} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
