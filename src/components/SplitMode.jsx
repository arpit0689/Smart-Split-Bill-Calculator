import React from 'react'

export default function SplitMode({splitMode,setSplitMode}){
  return (
    <div style={{marginTop:12}}>
      <div className="label">Split Mode</div>
      <div style={{display:'flex',gap:8}}>
        <button className={`btn ${splitMode==='equal'?'primary':''}`} onClick={()=>setSplitMode('equal')}>Equal Split</button>
        <button className={`btn ${splitMode==='custom'?'primary':''}`} onClick={()=>setSplitMode('custom')}>Custom Split</button>
      </div>
    </div>
  )
}
