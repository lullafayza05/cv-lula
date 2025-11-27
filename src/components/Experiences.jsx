import React from 'react'


export default function Experiences({ data }){
return (
<div className="card section">
<h2>Experiences</h2>
<div>
{data.map((e, idx)=> (
<div key={idx} className="experience-item">
<div style={{fontWeight:700}}>{e.posisi} — <span style={{fontWeight:600,color:'var(--muted)'}}>{e.instansi}</span></div>
<div style={{color:'var(--muted)', fontSize:13}}>{e.durasi}</div>
<div style={{marginTop:6}}>{e.deskripsi}</div>
</div>
))}
</div>
</div>
)
}