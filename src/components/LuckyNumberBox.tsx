import React from 'react';
import { generateLuckyNumbers } from "@/lib/dummyData";

export default function LuckyNumberBox({ labels }: { labels: string[] }) {
  const { goldenAnk, finalAnks } = generateLuckyNumbers(labels);

  return (
    <div className="f-pti">
      <h3 style={{ marginBottom: '2px' }}>Today Lucky Number</h3>
      <div className="dflex">
        <div className="j52g4" style={{ borderRight: '1px solid #ff0016', width: '40%' }}>
          <h4>Golden Ank</h4>
          <p>{goldenAnk.join("-")}</p>
        </div>
        <div className="j52g4" style={{ width: '60%' }}>
          <h4>Final Ank</h4>
          <div className="amthltg">
            <p>
              {finalAnks.map((f, idx) => (
                <React.Fragment key={idx}>
                  {f.label.toUpperCase()} - {f.value}<br />
                </React.Fragment>
              ))}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
