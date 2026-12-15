import React from 'react';
import Image from 'next/image';

export default function StarlineSection() {
  return (
    <>
      <div className="my-table mr-sl">
        <h4>MAIN STARLINE</h4>
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Result</th>
              <th>Time</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>09:05 AM</td>
              <td>280-0</td>
              <td>03:05 PM</td>
              <td></td>
            </tr>
            <tr>
              <td>10:05 AM</td>
              <td>799-5</td>
              <td>04:05 PM</td>
              <td></td>
            </tr>
            <tr>
              <td>11:05 AM</td>
              <td>137-1</td>
              <td>05:05 PM</td>
              <td></td>
            </tr>
            <tr>
              <td>12:05 PM</td>
              <td>336-2</td>
              <td>06:05 PM</td>
              <td></td>
            </tr>
            <tr>
              <td>01:05 PM</td>
              <td>138-2</td>
              <td>07:05 PM</td>
              <td></td>
            </tr>
            <tr>
              <td>02:05 PM</td>
              <td></td>
              <td>08:05 PM</td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="my-table mumraj-sl">
        <h4>Mumbai Rajshree Star Line Result</h4>
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Result</th>
              <th>Time</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>09:45 AM</td>
              <td>779-3</td>
              <td>03:45 PM</td>
              <td></td>
            </tr>
            <tr>
              <td>10:45 AM</td>
              <td>158-4</td>
              <td>04:45 PM</td>
              <td></td>
            </tr>
            <tr>
              <td>11:45 AM</td>
              <td>339-5</td>
              <td>05:45 PM</td>
              <td></td>
            </tr>
            <tr>
              <td>12:45 PM</td>
              <td>134-8</td>
              <td>06:45 PM</td>
              <td></td>
            </tr>
            <tr>
              <td>01:45 PM</td>
              <td></td>
              <td>07:45 PM</td>
              <td></td>
            </tr>
            <tr>
              <td>02:45 PM</td>
              <td></td>
              <td>08:45 PM</td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="my-table mr-sl" style={{ border: '1px solid red', margin: '5px 0px' }}>
        <h4>
          MAIN BOMBAY 36 BAZAR
          <a href="/main-bombay-36-bazar-chart" style={{ padding: '3px 5px 2px', height: 'auto', width: 'auto', float: 'right', margin: '-1px 0px 0px 0', backgroundColor: '#000', borderRadius: '5px', fontSize: '14px', color: 'white', textShadow: 'none' }}>Chart</a>
        </h4>
        <div className="wheel-section">
          <div className="wheel-container">
            <div className="spin-center-text">245-1</div>
            <Image src="/spinner.png" className="wheel-image" alt="Spinning Wheel" width={200} height={200} />
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Result</th>
              <th>Time</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>11:00 AM</td><td>459-8</td><td>11:15 AM</td><td>146-1</td></tr>
            <tr><td>11:30 AM</td><td>569-0</td><td>11:45 AM</td><td>289-9</td></tr>
            <tr><td>12:00 PM</td><td>130-4</td><td>12:15 PM</td><td>125-8</td></tr>
            <tr><td>12:30 PM</td><td>456-5</td><td>12:45 PM</td><td>140-5</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
