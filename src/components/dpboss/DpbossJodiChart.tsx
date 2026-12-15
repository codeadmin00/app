import React from "react";

const KALYAN_DATA = [
  { day: "सोम", jodi: "35", top1: "689", bot1: "35", top2: "366", bot2: "53", jodi2: "78", top3: "223", bot3: "78", top4: "666", bot4: "87" },
  { day: "मंगल", jodi: "27", top1: "156", bot1: "27", top2: "467", bot2: "72", jodi2: "89", top3: "477", bot3: "89", top4: "333", bot4: "98" },
  { day: "बुध", jodi: "37", top1: "779", bot1: "37", top2: "359", bot2: "73", jodi2: "89", top3: "134", bot3: "89", top4: "478", bot4: "98" },
  { day: "गुरु", jodi: "35", top1: "779", bot1: "35", top2: "168", bot2: "53", jodi2: "79", top3: "133", bot3: "79", top4: "388", bot4: "97" },
  { day: "शुक्र", jodi: "56", top1: "122", bot1: "56", top2: "277", bot2: "65", jodi2: "78", top3: "269", bot3: "78", top4: "189", bot4: "87" },
  { day: "शनि", jodi: "25", top1: "138", bot1: "25", top2: "122", bot2: "52", jodi2: "79", top3: "467", bot3: "79", top4: "234", bot4: "97" },
];

const KALYAN_NIGHT_DATA = [
  { day: "सोम", jodi: "36", top1: "445", bot1: "36", top2: "169", bot2: "63", jodi2: "89", top3: "990", bot3: "89", top4: "360", bot4: "98" },
  { day: "मंगल", jodi: "34", top1: "148", bot1: "34", top2: "158", bot2: "43", jodi2: "56", top3: "690", bot3: "56", top4: "556", bot4: "65" },
  { day: "बुध", jodi: "05", top1: "127", bot1: "05", top2: "339", bot2: "50", jodi2: "89", top3: "189", bot3: "89", top4: "568", bot4: "98" },
  { day: "गुरु", jodi: "25", top1: "246", bot1: "25", top2: "168", bot2: "52", jodi2: "67", top3: "222", bot3: "67", top4: "557", bot4: "76" },
  { day: "शुक्र", jodi: "16", top1: "560", bot1: "16", top2: "259", bot2: "61", jodi2: "89", top3: "260", bot3: "89", top4: "568", bot4: "98" },
];

export default function DpbossJodiChart() {
  return (
    <>
      <table width="100%" cellSpacing="0" cellPadding="0" className="l-obj-giv">
        <tbody>
          <tr>
            <td colSpan={9} className="v5a25">KALYAN / कल्याण</td>
          </tr>
          {KALYAN_DATA.map((row, idx) => (
            <React.Fragment key={idx}>
              <tr>
                <td rowSpan={2} className="v5a25-v4a5">{row.day}</td>
                <td rowSpan={2} className="v5a25-v85b">{row.jodi[0]}</td>
                <td>{row.top1}</td>
                <td rowSpan={2} className="v5a25-v85b">{row.jodi[1]}</td>
                <td>{row.top2}</td>
                <td rowSpan={2} className="v5a25-v85b">{row.jodi2[0]}</td>
                <td>{row.top3}</td>
                <td rowSpan={2} className="v5a25-v85b">{row.jodi2[1]}</td>
                <td>{row.top4}</td>
              </tr>
              <tr>
                <td>{row.bot1}</td>
                <td>{row.bot2}</td>
                <td>{row.bot3}</td>
                <td>{row.bot4}</td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>
      <table width="100%" cellSpacing="0" cellPadding="0" className="l-obj-giv">
        <tbody>
          <tr>
            <td colSpan={9} className="v5a25" style={{ color: "blue" }}>KALYAN NIGHT / MAIN BAZAR</td>
          </tr>
          {KALYAN_NIGHT_DATA.map((row, idx) => (
            <React.Fragment key={idx}>
              <tr>
                <td rowSpan={2} className="v5a25-v4a5">{row.day}</td>
                <td rowSpan={2} className="v5a25-v85b">{row.jodi[0]}</td>
                <td>{row.top1}</td>
                <td rowSpan={2} className="v5a25-v85b">{row.jodi[1]}</td>
                <td>{row.top2}</td>
                <td rowSpan={2} className="v5a25-v85b">{row.jodi2[0]}</td>
                <td>{row.top3}</td>
                <td rowSpan={2} className="v5a25-v85b">{row.jodi2[1]}</td>
                <td>{row.top4}</td>
              </tr>
              <tr>
                <td>{row.bot1}</td>
                <td>{row.bot2}</td>
                <td>{row.bot3}</td>
                <td>{row.bot4}</td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </>
  );
}
