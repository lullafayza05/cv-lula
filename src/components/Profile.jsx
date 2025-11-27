import React from 'react'


export default function Profile({ data }){
return (
<div className="card profile-left">
<div style={{textAlign:'center'}}>
<img src="/lula.jpg" className="profile-photo" />
</div>
<div style={{marginTop:12}}>
<h1 style={{margin:'6px 0'}}>{data.nama}</h1>
<div style={{color:'var(--muted)', fontWeight:600}}>{data.prodi} — {data.nim}</div>
<p style={{color:'var(--muted)', marginTop:12}}>{data.profil_singkat}</p>
<div style={{marginTop:10, fontSize:14}}>
<div><strong>Email:</strong> {data.email}</div>
<div><strong>Telp:</strong> {data.telepon}</div>
<div><strong>Alamat:</strong> {data.alamat}</div>
</div>
</div>
</div>
)
}