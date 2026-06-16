import React, {useState} from 'react'

function newParticipant(){
  return { id: Date.now().toString(), name: '', customAmount:'', customPercent:'' }
}

export default function ParticipantList({participants,addParticipant,updateParticipant,removeParticipant,splitMode}){
  const [localNew,setLocalNew] = useState(newParticipant())

  const add = ()=>{
    if(!localNew.name) return alert('Enter participant name')
    addParticipant(localNew)
    setLocalNew(newParticipant())
  }

  return (
    <div className="participants card">
      <div className="label">Participants</div>
      {participants.map(p=> (
        <div className="participant" key={p.id}>
          <input placeholder="Name" value={p.name} onChange={e=>updateParticipant(p.id,{name:e.target.value})} />
          {splitMode==='custom' && (
            <>
              <input placeholder="Amount" type="number" value={p.customAmount||''} onChange={e=>updateParticipant(p.id,{customAmount:e.target.value,customPercent:''})} />
              <input placeholder="Percent %" type="number" value={p.customPercent||''} onChange={e=>updateParticipant(p.id,{customPercent:e.target.value,customAmount:''})} />
            </>
          )}
          <button className="btn" onClick={()=>removeParticipant(p.id)}>Remove</button>
        </div>
      ))}

      <div style={{display:'flex',gap:8,marginTop:8}}>
        <input placeholder="New participant name" value={localNew.name} onChange={e=>setLocalNew({...localNew,name:e.target.value})} />
        <button className="btn primary" onClick={add}>Add</button>
      </div>
      <div style={{marginTop:8,color:'#6b7280',fontSize:13}}>Saved participants are stored locally.</div>
    </div>
  )
}
