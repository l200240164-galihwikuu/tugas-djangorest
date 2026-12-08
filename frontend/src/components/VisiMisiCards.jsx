'use client';

import { useState } from 'react';

export default function VisiMisiCards({ visi, misi }) {
  const [openVisi, setOpenVisi] = useState(false);
  const [openMisi, setOpenMisi] = useState(false);

  return (
    <div className="profile-values">
      <article
        className={`value-card ${openVisi ? 'open' : ''}`}
        onClick={() => setOpenVisi(!openVisi)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpenVisi(!openVisi);
          }
        }}
      >
        <div className="value-icon">
          <i className="bi bi-eye-fill"></i>
        </div>
        <div className="value-body">
          <h2>Visi</h2>
          {openVisi ? <p>{visi}</p> : <p className="value-caption">Landasan kami dalam mencapai cita-cita masa depan</p>}
        </div>
        <span className="card-tooltip">Klik untuk melihat visi</span>
      </article>

      <article
        className={`value-card ${openMisi ? 'open' : ''}`}
        onClick={() => setOpenMisi(!openMisi)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpenMisi(!openMisi);
          }
        }}
      >
        <div className="value-icon">
          <i className="bi bi-bullseye"></i>
        </div>
        <div className="value-body">
          <h2>Misi</h2>
          {openMisi ? <p>{misi}</p> : <p className="value-caption">Langkah konkret kami untuk mewujudkan visi bersama</p>}
        </div>
        <span className="card-tooltip">Klik untuk melihat misi</span>
      </article>
    </div>
  );
}
