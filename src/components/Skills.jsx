import React from 'react'


export default function Skills({ data }){
return (
<div className="card section">
<h2>Skills</h2>
<div className="skills-list">
{data.map((s,i)=> (
<div key={i} className="skill-pill">{s.nama} — {s.level}</div>
))}
</div>
</div>
)
}