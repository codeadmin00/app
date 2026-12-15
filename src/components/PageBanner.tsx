import React from 'react';
import Image from 'next/image';

export default function PageBanner({ title }: { title?: string }) {
  return (
    <>
      <div className="m-icon">
        <div style={{ padding: '10px 0', fontSize: '32px', color: '#ff00a2', fontStyle: 'italic', fontWeight: 'bold' }}>
          Dp<span style={{ color: 'black' }}>BOSS.TAX</span>
        </div>
      </div>
      
      <div style={{ marginBottom: '1px', display: 'flex', padding: '5px', alignItems: 'center', justifyContent: 'space-between', borderRadius: '10px', border: '2px solid #ff182c', boxShadow: '0 0 20px 0 rgb(0 0 0 / 40%)', backgroundColor: '#fccbb2' }}>
        <Image src="/dpboss-icon.png" alt="dpboss icon" width={90} height={68} style={{ display: 'inline-block', borderRadius: '5px' }} />
        <p style={{ color: 'black', display: 'inline-block', fontSize: '14px', margin: 0, paddingLeft: '5px' }}>
          !! Welcome to dpboss international !! Satta Matka Fast Result
        </p>
      </div>
      
      <div className="text2">
        <h1 style={{ fontSize: '16px', color: '#000', paddingBottom: '3px', margin: 0 }}>
          Satta Matka Dpboss.net Kalyan Matka Result
        </h1>
        <h2 style={{ color: '#000', fontSize: '13px', fontWeight: 600, lineHeight: '12px', textShadow: 'none', margin: 0 }}>
          Dpboss boston is the No. 1 Matka Sites welcomes you full-heartedly. Here below you can find the perfect guess by the top guesser along with the Fast Matka Result too. Aaj Ka Satta Kalyan Fix Single Jodi free update here you find top Matka Market of India Kalyan Main Milan Rajdhani* *kalyan Matka Tips *fast Matka Result *kalyan Main Rajdhani Matka Chart *Matka Guessing by DPBOSS By App Best Matka Site By DPBOSS 138
        </h2>
      </div>
    </>
  );
}
