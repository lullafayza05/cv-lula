import React from 'react'
import Profile from './components/Profile'
import Skills from './components/Skills'
import Experiences from './components/Experiences'
import data from './data/dataMahasiswa.json'

export default function App() {

  return (
    <div className="container">

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 20 }}>

        <Profile data={data} />

        <div>

          <div className="card section">
            <h2>Profil Singkat</h2>
            <p style={{ color: 'var(--muted)' }}>{data.profil_singkat}</p>
          </div>

          <Skills data={data.skills} />

          <Experiences data={data.experiences} />

        </div>

      </div>

    </div>
  )
}
