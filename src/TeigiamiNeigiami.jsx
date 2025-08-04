import React from 'react';
import './TeigiamiNeigiami.css';

const TeigiamiNeigiami = () => {
  const skaiciai = [25, -7, 0, 83, -42, 19, -1];

  return (
    <div className="lenteles-wrapper">
      <h2>📋 Skaičių analizė</h2>
      <table>
        <thead>
          <tr>
            <th>Skaičius</th>
            <th>Tipas</th>
          </tr>
        </thead>
        <tbody>
          {skaiciai.map((sk, i) => (
            <tr key={i}>
              <td className={
                sk > 0 ? 'teigiamas' :
                sk < 0 ? 'neigiamas' :
                'nulis'
              }>
                {sk}
              </td>
              <td>
                {sk > 0 ? 'Teigiamas' : sk < 0 ? 'Neigiamas' : 'Nulis'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TeigiamiNeigiami;